import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import LanguageSwitcher from './LanguageSwitcher';

const Header = () => {
  const router = useRouter();
  const { t } = useTranslation('common');

  const isActive = (pathname: string) => {
    return router.pathname === pathname;
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 no-print">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl">🍳</div>
            <span className="text-2xl font-bold text-primary-600 font-serif">
              {t('site_title')}
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`text-lg font-medium transition-smooth ${
                isActive('/')
                  ? 'text-primary-600'
                  : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              {t('home')}
            </Link>
            <Link
              href="/recipes"
              className={`text-lg font-medium transition-smooth ${
                isActive('/recipes')
                  ? 'text-primary-600'
                  : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              {t('recipes')}
            </Link>
          </nav>

          {/* Language Switcher */}
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
};

export default Header;
