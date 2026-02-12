import { createClient, Entry } from 'contentful';
import { TransformedRecipe, Category } from './types';
import { documentToHtmlString } from '@contentful/rich-text-html-renderer';
import { getLocalizedMockRecipes, getLocalizedMockCategories } from './mockData';

const spaceId = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;

const client = spaceId && accessToken
  ? createClient({
      space: spaceId,
      accessToken,
    })
  : null;

function hasClient(): boolean {
  if (!client) {
    console.warn('Contentful client not configured. Please set CONTENTFUL_SPACE_ID and CONTENTFUL_ACCESS_TOKEN.');
    return false;
  }
  return true;
}

// Helper to safely render rich text
function renderRichText(richText: any): string {
  if (!richText) return '';
  try {
    if (typeof richText === 'string') return richText;
    if (richText.nodeType === 'document') {
      return documentToHtmlString(richText);
    }
    return JSON.stringify(richText);
  } catch (error) {
    console.error('Error rendering rich text:', error);
    return '';
  }
}

// Transform Contentful recipe to our format
function transformRecipe(recipe: Entry<any>): TransformedRecipe {
  const fields = recipe.fields;
  
  return {
    id: recipe.sys.id,
    title: fields.title || 'Untitled Recipe',
    slug: fields.slug || '',
    description: renderRichText(fields.description),
    ingredients: renderRichText(fields.ingredients),
    instructions: renderRichText(fields.instructions),
    featuredImage: {
      url: fields.featuredImage?.fields?.file?.url 
        ? `https:${fields.featuredImage.fields.file.url}`
        : 'https://via.placeholder.com/800x600?text=Recipe+Image',
      alt: fields.featuredImage?.fields?.title || fields.title || 'Recipe image',
    },
    videoUrl: fields.videoUrl,
    cuisine: fields.cuisine?.fields?.name,
    cuisineSlug: fields.cuisine?.fields?.slug,
    difficulty: fields.difficulty || 'Medium',
    cookingTime: fields.cookingTime || 30,
    tags: fields.tags?.map((tag: any) => ({
      name: tag.fields.name,
      slug: tag.fields.slug,
    })) || [],
    isFeatured: fields.isFeatured || false,
    comments: fields.comments,
  };
}

export async function getFeaturedRecipes(locale: string = 'en'): Promise<TransformedRecipe[]> {
  const localizedMockRecipes = getLocalizedMockRecipes(locale);
  try {
    if (!hasClient()) return localizedMockRecipes.filter(r => r.isFeatured);
    const response = await client.getEntries({
      content_type: 'recipe',
      'fields.isFeatured': true,
      limit: 6,
      order: ['-sys.createdAt'],
    });

    return response.items.length > 0 ? response.items.map(transformRecipe) : localizedMockRecipes.filter(r => r.isFeatured);
  } catch (error) {
    console.warn('Contentful fetch failed, using mock data');
    return localizedMockRecipes.filter(r => r.isFeatured);
  }
}

export async function getAllRecipes(locale: string = 'en'): Promise<TransformedRecipe[]> {
  const localizedMockRecipes = getLocalizedMockRecipes(locale);
  try {
    if (!hasClient()) return localizedMockRecipes;
    const response = await client.getEntries({
      content_type: 'recipe',
      limit: 100,
      order: ['-sys.createdAt'],
    });

    return response.items.length > 0 ? response.items.map(transformRecipe) : localizedMockRecipes;
  } catch (error) {
    console.warn('Contentful fetch failed, using mock data');
    return localizedMockRecipes;
  }
}

export async function getRecipeBySlug(slug: string, locale: string = 'en'): Promise<TransformedRecipe | null> {
  const localizedMockRecipes = getLocalizedMockRecipes(locale);
  try {
    if (hasClient()) {
      const response = await client.getEntries({
        content_type: 'recipe',
        'fields.slug': slug,
        limit: 1,
      });

      if (response.items.length > 0) {
        return transformRecipe(response.items[0]);
      }
    }
    
    // Fallback to mock data
    return localizedMockRecipes.find(r => r.slug === slug) || null;
  } catch (error) {
    console.warn('Contentful fetch failed, using mock data');
    return localizedMockRecipes.find(r => r.slug === slug) || null;
  }
}

export async function getAllRecipeSlugs(): Promise<string[]> {
  const localizedMockRecipes = getLocalizedMockRecipes('en');
  try {
    if (hasClient()) {
      const response = await client.getEntries({
        content_type: 'recipe',
        select: ['fields.slug'],
        limit: 1000,
      });

      const slugs = response.items
        .map((item: any) => item.fields.slug)
        .filter((slug: string) => slug);
      
      if (slugs.length > 0) return slugs;
    }

    // Fallback to mock slugs
    return localizedMockRecipes.map(r => r.slug);
  } catch (error) {
    console.error('Error fetching recipe slugs:', error);
    return localizedMockRecipes.map(r => r.slug);
  }
}

export async function getCategories(locale: string = 'en'): Promise<Category[]> {
  const localizedMockCategories = getLocalizedMockCategories(locale);
  try {
    if (hasClient()) {
      const response = await client.getEntries({
        content_type: 'category',
        order: ['fields.name'],
      });

      if (response.items.length > 0) {
        return response.items.map((item: any) => ({
          sys: { id: item.sys.id },
          fields: {
            name: item.fields.name,
            slug: item.fields.slug,
            description: item.fields.description,
          },
        }));
      }
    }

    // Fallback to mock categories
    return localizedMockCategories;
  } catch (error) {
    console.warn('Contentful fetch failed, using mock data');
    return localizedMockCategories;
  }
}
