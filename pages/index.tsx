import { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { NextSeo } from 'next-seo';
import Layout from '@/components/Layout';
import RecipeCard from '@/components/RecipeCard';
import { getFeaturedRecipes } from '@/lib/contentful';
import { TransformedRecipe } from '@/lib/types';

interface HomeProps {
  featuredRecipes: TransformedRecipe[];
}

export default function Home({ featuredRecipes }: HomeProps) {
  const { t } = useTranslation('common');

  return (
    <>
      <NextSeo
        title={t('site_title')}
        description={t('site_description')}
        openGraph={{
          type: 'website',
          locale: 'en_US',
          url: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
          siteName: t('site_title'),
        }}
      />
      <Layout>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif">
              {t('site_title')}
            </h1>
            <p className="text-xl md:text-2xl opacity-90">
              {t('site_description')}
            </p>
          </div>
        </section>

        {/* Featured Recipes */}
        <section className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold font-serif">
              {t('featured_recipes')}
            </h2>
          </div>

          {featuredRecipes.length > 0 ? (
            <div
              data-testid="featured-recipes"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {featuredRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">{t('no_recipes_found')}</p>
              <p className="text-gray-500 mt-2">
                Please ensure your Contentful space has recipes with the "isFeatured" field set to true.
              </p>
            </div>
          )}
        </section>
      </Layout>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  const featuredRecipes = await getFeaturedRecipes(locale || 'en');

  return {
    props: {
      ...(await serverSideTranslations(locale || 'en', ['common'])),
      featuredRecipes,
    },
    revalidate: 60, // Revalidate every 60 seconds
  };
};
