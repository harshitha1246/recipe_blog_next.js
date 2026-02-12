import { useState, useMemo } from 'react';
import { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { NextSeo } from 'next-seo';
import Layout from '@/components/Layout';
import RecipeCard from '@/components/RecipeCard';
import { getAllRecipes, getCategories } from '@/lib/contentful';
import { TransformedRecipe, Category } from '@/lib/types';

interface RecipesProps {
  recipes: TransformedRecipe[];
  categories: Category[];
}

export default function Recipes({ recipes, categories }: RecipesProps) {
  const { t } = useTranslation('common');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Filter recipes based on search and category
  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesSearch =
        recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        !selectedCategory || recipe.cuisineSlug === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [recipes, searchQuery, selectedCategory]);

  return (
    <>
      <NextSeo
        title={`${t('recipes')} | ${t('site_title')}`}
        description={`${t('all_recipes')} - ${t('site_description')}`}
      />
      <Layout title={t('recipes')}>
        {/* Page Header */}
        <section className="bg-gray-100 py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4 font-serif">{t('all_recipes')}</h1>

            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4 mt-8">
              {/* Search */}
              <div className="flex-grow">
                <input
                  type="text"
                  data-testid="search-input"
                  placeholder={t('search_placeholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-primary-500 transition-smooth"
                />
              </div>

              {/* Category Filter */}
              <div className="md:w-64">
                <select
                  data-testid="category-filter"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-primary-500 transition-smooth"
                >
                  <option value="">{t('all_categories')}</option>
                  {categories.map((category) => (
                    <option key={category.sys.id} value={category.fields.slug}>
                      {category.fields.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className="mt-4 text-gray-600">
              {filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'} found
            </div>
          </div>
        </section>

        {/* Recipe Grid */}
        <section className="container mx-auto px-4 py-12">
          {filteredRecipes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">{t('no_recipes_found')}</p>
            </div>
          )}
        </section>
      </Layout>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  const [recipes, categories] = await Promise.all([
    getAllRecipes(locale || 'en'),
    getCategories(locale || 'en'),
  ]);

  return {
    props: {
      ...(await serverSideTranslations(locale || 'en', ['common'])),
      recipes,
      categories,
    },
    revalidate: 60,
  };
};
