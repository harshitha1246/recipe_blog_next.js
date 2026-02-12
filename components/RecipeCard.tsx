import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { TransformedRecipe } from '../lib/types';

interface RecipeCardProps {
  recipe: TransformedRecipe;
}

const RecipeCard = ({ recipe }: RecipeCardProps) => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { locale } = router;

  return (
    <div
      data-testid="recipe-card"
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-smooth group"
    >
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={recipe.featuredImage.url}
          alt={recipe.featuredImage.alt}
          fill
          className="object-cover group-hover:scale-105 transition-smooth"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {recipe.isFeatured && (
          <div className="absolute top-2 right-2 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-bold">
            ⭐ Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-xl font-bold mb-2 font-serif line-clamp-2 group-hover:text-primary-600 transition-smooth">
          {recipe.title}
        </h3>

        {/* Meta Info */}
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <span className="flex items-center gap-1">
            ⏱️ {recipe.cookingTime} {t('minutes')}
          </span>
          <span className="flex items-center gap-1">
            📊 {t(recipe.difficulty.toLowerCase())}
          </span>
        </div>

        {/* Description */}
        <div
          className="text-gray-600 text-sm mb-4 line-clamp-2"
          dangerouslySetInnerHTML={{ __html: recipe.description }}
        />

        {/* Tags */}
        {recipe.tags && recipe.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {recipe.tags.slice(0, 3).map((tag) => (
              <span
                key={tag.slug}
                className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}

        {/* View Button */}
        <Link
          href={`/recipes/${recipe.slug}`}
          locale={locale}
          className="block w-full text-center bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 rounded-lg transition-smooth"
        >
          {t('view_recipe')}
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;
