import Link from 'next/link';
import { useRouter } from 'next/router';

const LanguageSwitcher = () => {
  const router = useRouter();
  const { locales, locale: currentLocale, asPath } = router;

  return (
    <div className="flex items-center space-x-2" data-testid="language-switcher">
      {locales?.map((locale) => (
        <Link
          key={locale}
          href={asPath}
          locale={locale}
          className={`px-3 py-1 text-sm font-medium rounded transition-smooth ${
            currentLocale === locale
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
