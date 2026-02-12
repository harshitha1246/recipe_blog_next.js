import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { GetStaticProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Layout from '@/components/Layout';

export default function Custom404() {
  const { t } = useTranslation('common');

  return (
    <Layout title="404 - Page Not Found">
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-9xl font-bold text-primary-600 mb-4">404</h1>
          <h2 className="text-3xl font-bold mb-4 font-serif">
            Oops! Recipe Not Found
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            The recipe you're looking for seems to have been eaten! 🍽️
          </p>
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-medium px-8 py-3 rounded-lg transition-smooth"
            >
              {t('home')}
            </Link>
            <br />
            <Link
              href="/recipes"
              className="inline-block bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-8 py-3 rounded-lg transition-smooth"
            >
              {t('recipes')}
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale || 'en', ['common'])),
    },
  };
};
