import { GetStaticProps, GetStaticPaths } from 'next';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { NextSeo, ArticleJsonLd } from 'next-seo';
import dynamic from 'next/dynamic';
import Layout from '@/components/Layout';
import SocialShare from '@/components/SocialShare';
import { getRecipeBySlug, getAllRecipeSlugs } from '@/lib/contentful';
import { TransformedRecipe } from '@/lib/types';

const ReactPlayer = dynamic(() => import('react-player/lazy'), { ssr: false });

interface RecipeDetailProps {
  recipe: TransformedRecipe;
}

export default function RecipeDetail({ recipe }: RecipeDetailProps) {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { locale } = router;

  if (!recipe) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold">{t('no_recipes_found')}</h1>
        </div>
      </Layout>
    );
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const currentUrl = `${baseUrl}/${locale}/recipes/${recipe.slug}`;

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <>
      <NextSeo
        title={`${recipe.title} | ${t('site_title')}`}
        description={recipe.description.replace(/<[^>]*>/g, '').substring(0, 160)}
        openGraph={{
          type: 'article',
          url: currentUrl,
          title: recipe.title,
          description: recipe.description.replace(/<[^>]*>/g, '').substring(0, 160),
          images: [
            {
              url: recipe.featuredImage.url,
              width: 800,
              height: 600,
              alt: recipe.featuredImage.alt,
            },
          ],
          siteName: t('site_title'),
        }}
      />
      <ArticleJsonLd
        type="Recipe"
        url={currentUrl}
        title={recipe.title}
        images={[recipe.featuredImage.url]}
        datePublished={new Date().toISOString()}
        authorName={t('site_title')}
        description={recipe.description.replace(/<[^>]*>/g, '').substring(0, 160)}
      />
      <Layout title={recipe.title}>
        <article className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Header */}
          <header className="mb-8">
            <h1 data-testid="recipe-title" className="text-4xl md:text-5xl font-bold mb-4 font-serif">
              {recipe.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
              <span className="flex items-center gap-1">
                ⏱️ {recipe.cookingTime} {t('minutes')}
              </span>
              <span className="flex items-center gap-1">
                📊 {t(recipe.difficulty.toLowerCase())}
              </span>
              {recipe.cuisine && (
                <span className="flex items-center gap-1">
                  🍽️ {recipe.cuisine}
                </span>
              )}
            </div>

            {/* Tags */}
            {recipe.tags && recipe.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {recipe.tags.map((tag) => (
                  <span
                    key={tag.slug}
                    className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm"
                  >
                    #{tag.name}
                  </span>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-4 items-center mb-6 no-print">
              <SocialShare url={currentUrl} title={recipe.title} />
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-smooth"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                {t('print_recipe')}
              </button>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative w-full h-96 mb-8 rounded-xl overflow-hidden">
            <Image
              src={recipe.featuredImage.url}
              alt={recipe.featuredImage.alt}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>

          {/* Description */}
          {recipe.description && (
            <div
              className="prose prose-lg max-w-none mb-8"
              dangerouslySetInnerHTML={{ __html: recipe.description }}
            />
          )}

          {/* Video */}
          {recipe.videoUrl && (
            <div className="mb-8 no-print">
              <h2 className="text-2xl font-bold mb-4 font-serif">{t('video')}</h2>
              <div className="aspect-video rounded-xl overflow-hidden bg-gray-200">
                <ReactPlayer
                  url={recipe.videoUrl}
                  width="100%"
                  height="100%"
                  controls
                />
              </div>
            </div>
          )}

          {/* Ingredients */}
          <section className="mb-8">
            <h2 data-testid="ingredients-heading" className="text-3xl font-bold mb-4 font-serif">
              {t('ingredients')}
            </h2>
            <div
              data-testid="recipe-ingredients"
              className="bg-gray-50 p-6 rounded-xl prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: recipe.ingredients }}
            />
          </section>

          {/* Instructions */}
          <section className="mb-8 print-break">
            <h2 className="text-3xl font-bold mb-4 font-serif">{t('instructions')}</h2>
            <div
              data-testid="recipe-instructions"
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: recipe.instructions }}
            />
          </section>

          {/* Comments */}
          {recipe.comments && (
            <section className="mb-8 no-print">
              <h2 className="text-3xl font-bold mb-4 font-serif">{t('comments')}</h2>
              <div data-testid="comments-list" className="bg-gray-50 p-6 rounded-xl">
                {recipe.comments && recipe.comments.length > 0 ? (
                  <div
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: recipe.comments }}
                  />
                ) : (
                  <p className="text-gray-600">{t('no_comments')}</p>
                )}
              </div>
            </section>
          )}
        </article>
      </Layout>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
  const slugs = await getAllRecipeSlugs();

  const paths = slugs.flatMap((slug) =>
    (locales || ['en']).map((locale) => ({
      params: { slug },
      locale,
    }))
  );

  return {
    paths,
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps = async ({ params, locale }) => {
  if (!params?.slug) {
    return { notFound: true };
  }

  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const recipe = await getRecipeBySlug(slug, locale || 'en');

  if (!recipe) {
    return { notFound: true };
  }

  return {
    props: {
      ...(await serverSideTranslations(locale || 'en', ['common'])),
      recipe,
    },
    revalidate: 60,
  };
};
