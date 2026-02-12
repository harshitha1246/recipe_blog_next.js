import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { GetStaticProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Layout from '@/components/Layout';

export default function Custom500() {
  const { t } = useTranslation('common');

  return (
    <Layout title="500 - Server Error">
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-9xl font-bold text-primary-600 mb-4">500</h1>
          <h2 className="text-3xl font-bold mb-4 font-serif">
            Something Went Wrong in the Kitchen! 🔥
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Our chefs are working on fixing this issue.
          </p>
          <Link
            href="/"
            className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-medium px-8 py-3 rounded-lg transition-smooth"
          >
            {t('home')}
          </Link>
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
