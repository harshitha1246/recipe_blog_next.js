import { TransformedRecipe, Category } from './types';

// Helper to get localized mock recipes
export function getLocalizedMockRecipes(locale: string = 'en'): TransformedRecipe[] {
  const recipesData = {
    en: [
      {
        id: 'mock-1',
        title: 'Classic Spaghetti Carbonara',
        slug: 'classic-spaghetti-carbonara',
        description: '<p>An authentic Italian pasta dish made with eggs, cheese, pancetta, and black pepper. Simple, delicious, and ready in 20 minutes.</p>',
        ingredients: '<ul><li>400g spaghetti</li><li>200g pancetta or guanciale, diced</li><li>4 large eggs</li><li>100g Pecorino Romano cheese, grated</li><li>Black pepper to taste</li><li>Salt for pasta water</li></ul>',
        instructions: '<ol><li>Bring a large pot of salted water to boil and cook spaghetti until al dente.</li><li>While pasta cooks, fry pancetta in a large skillet until crispy.</li><li>In a bowl, beat eggs with grated cheese and black pepper.</li><li>Drain pasta, reserving 1 cup pasta water.</li><li>Toss hot pasta with pancetta and fat, then add egg mixture off heat, stirring quickly.</li><li>Add pasta water as needed for creaminess. Serve immediately.</li></ol>',
        cuisine: 'Italian',
        difficulty: 'Medium' as const,
        cookingTime: 20,
        isFeatured: true,
      },
      {
        id: 'mock-2',
        title: 'Thai Green Curry',
        slug: 'thai-green-curry',
        description: '<p>A vibrant and aromatic Thai curry with coconut milk, green chilies, and fresh herbs. Perfect for weeknight dinners.</p>',
        ingredients: '<ul><li>3 tbsp green curry paste</li><li>400ml coconut milk</li><li>300g chicken, sliced</li><li>100g green beans</li><li>100g bell peppers</li><li>Basil leaves</li><li>Lime juice</li><li>Fish sauce to taste</li></ul>',
        instructions: '<ol><li>Heat oil in a wok and fry curry paste until fragrant, about 2 minutes.</li><li>Pour in half the coconut milk and stir well.</li><li>Add chicken and cook until mostly done.</li><li>Add vegetables and remaining coconut milk, simmer until cooked.</li><li>Season with fish sauce and lime juice. Top with fresh basil.</li></ol>',
        cuisine: 'Thai',
        difficulty: 'Easy' as const,
        cookingTime: 25,
        isFeatured: true,
      },
      {
        id: 'mock-3',
        title: 'Spanish Paella',
        slug: 'spanish-paella',
        description: '<p>A stunning one-pan Spanish dish with saffron rice, seafood, and chorizo. Perfect for entertaining.</p>',
        ingredients: '<ul><li>300g short-grain rice</li><li>1g saffron threads</li><li>200g chorizo, sliced</li><li>200g shrimp</li><li>100g mussels</li><li>1 red pepper</li><li>1 onion</li><li>4 cloves garlic</li><li>800ml stock</li><li>Paprika and salt to taste</li></ul>',
        instructions: '<ol><li>Toast saffron in dry pan, then soak in warm stock.</li><li>Sauté chorizo and set aside. Cook vegetables in same pan.</li><li>Add rice and stir for 2 minutes.</li><li>Pour heated stock with saffron and bring to boil.</li><li>Simmer without stirring for 15-20 minutes.</li><li>Distribute seafood on top, cover, cook until done.</li></ol>',
        cuisine: 'Spanish',
        difficulty: 'Hard' as const,
        cookingTime: 45,
        isFeatured: true,
      },
      {
        id: 'mock-4',
        title: 'Chocolate Lava Cake',
        slug: 'chocolate-lava-cake',
        description: '<p>Decadent chocolate cake with a melting chocolate center. A restaurant-quality dessert ready in 15 minutes.</p>',
        ingredients: '<ul><li>100g dark chocolate</li><li>100g butter</li><li>2 large eggs</li><li>2 tbsp sugar</li><li>2 tbsp flour</li><li>Pinch of salt</li><li>Butter and cocoa for ramekins</li></ul>',
        instructions: '<ol><li>Preheat oven to 200°C and prepare ramekins with butter and cocoa.</li><li>Melt chocolate and butter together.</li><li>Beat eggs with sugar until pale, fold in chocolate mixture.</li><li>Gently fold in flour and salt.</li><li>Divide among ramekins and bake for 12-14 minutes.</li><li>Invert onto plates and serve immediately.</li></ol>',
        cuisine: 'Dessert',
        difficulty: 'Medium' as const,
        cookingTime: 15,
        isFeatured: false,
      },
    ],
    es: [
      {
        id: 'mock-1',
        title: 'Espaguetis Carbonara Clásicos',
        slug: 'classic-spaghetti-carbonara',
        description: '<p>Un auténtico plato de pasta italiano hecho con huevos, queso, panceta y pimienta negra. Simple, delicioso y listo en 20 minutos.</p>',
        ingredients: '<ul><li>400g de espaguetis</li><li>200g de panceta o guanciale</li><li>4 huevos grandes</li><li>100g de queso Pecorino Romano rallado</li><li>Pimienta negra</li><li>Sal para el agua</li></ul>',
        instructions: '<ol><li>Hervir agua salada y cocinar espaguetis al dente.</li><li>Freír panceta hasta que esté crujiente.</li><li>Batir huevos con queso y pimienta.</li><li>Escurrir pasta, reservar agua.</li><li>Mezclar pasta con panceta y huevo fuera del fuego.</li><li>Servir inmediatamente.</li></ol>',
        cuisine: 'Italiana',
        difficulty: 'Medium' as const,
        cookingTime: 20,
        isFeatured: true,
      },
      {
        id: 'mock-2',
        title: 'Curry Verde Tailandés',
        slug: 'thai-green-curry',
        description: '<p>Un curry tailandés vibrante con leche de coco, chiles verdes y hierbas frescas. Perfecto para cenas rápidas.</p>',
        ingredients: '<ul><li>3 cdas pasta curry verde</li><li>400ml leche de coco</li><li>300g pollo</li><li>100g judías verdes</li><li>100g pimientos</li><li>Albahaca</li><li>Lima</li><li>Salsa de pescado</li></ul>',
        instructions: '<ol><li>Freír pasta de curry.</li><li>Añadir leche de coco.</li><li>Cocinar pollo.</li><li>Agregar verduras.</li><li>Sazonar y decorar.</li></ol>',
        cuisine: 'Tailandesa',
        difficulty: 'Easy' as const,
        cookingTime: 25,
        isFeatured: true,
      },
      {
        id: 'mock-3',
        title: 'Paella Española',
        slug: 'spanish-paella',
        description: '<p>Un impresionante plato español con arroz con azafrán, mariscos y chorizo. Perfecto para fiestas.</p>',
        ingredients: '<ul><li>300g arroz</li><li>1g azafrán</li><li>200g chorizo</li><li>200g camarones</li><li>100g mejillones</li><li>1 pimiento</li><li>1 cebolla</li><li>4 ajos</li><li>800ml caldo</li><li>Pimentón</li></ul>',
        instructions: '<ol><li>Tostar azafrán.</li><li>Saltear chorizo.</li><li>Añadir arroz.</li><li>Verter caldo.</li><li>Cocinar sin revolver.</li><li>Añadir mariscos.</li></ol>',
        cuisine: 'Española',
        difficulty: 'Hard' as const,
        cookingTime: 45,
        isFeatured: true,
      },
      {
        id: 'mock-4',
        title: 'Pastel de Lava de Chocolate',
        slug: 'chocolate-lava-cake',
        description: '<p>Pastel de chocolate con centro fundido. Un postre de calidad listo en 15 minutos.</p>',
        ingredients: '<ul><li>100g chocolate</li><li>100g mantequilla</li><li>2 huevos</li><li>2 cdas azúcar</li><li>2 cdas harina</li><li>Sal</li><li>Cacao</li></ul>',
        instructions: '<ol><li>Precalentar horno 200°C.</li><li>Derretir chocolate.</li><li>Batir huevos.</li><li>Mezclar todo.</li><li>Hornear 12-14 minutos.</li><li>Servir caliente.</li></ol>',
        cuisine: 'Postre',
        difficulty: 'Medium' as const,
        cookingTime: 15,
        isFeatured: false,
      },
    ],
    fr: [
      {
        id: 'mock-1',
        title: 'Spaghetti Carbonara Classique',
        slug: 'classic-spaghetti-carbonara',
        description: '<p>Un authentique plat de pâtes italien avec œufs, fromage, pancetta et poivre noir. Simple, délicieux, prêt en 20 minutes.</p>',
        ingredients: '<ul><li>400g spaghetti</li><li>200g pancetta</li><li>4 œufs</li><li>100g Pecorino Romano</li><li>Poivre noir</li><li>Sel</li></ul>',
        instructions: '<ol><li>Faire bouillir les pâtes.</li><li>Faire frire la pancetta.</li><li>Battre les œufs avec le fromage.</li><li>Égoutter les pâtes.</li><li>Mélanger hors du feu.</li><li>Servir immédiatement.</li></ol>',
        cuisine: 'Italienne',
        difficulty: 'Medium' as const,
        cookingTime: 20,
        isFeatured: true,
      },
      {
        id: 'mock-2',
        title: 'Curry Vert Thaïlandais',
        slug: 'thai-green-curry',
        description: '<p>Un curry thaïlandais vibrant avec lait de coco, piments verts et herbes fraîches. Parfait pour les dîners rapides.</p>',
        ingredients: '<ul><li>3 c. à soupe pâte curry</li><li>400ml lait de coco</li><li>300g poulet</li><li>100g haricots</li><li>100g poivrons</li><li>Basilic</li><li>Citron</li><li>Sauce poisson</li></ul>',
        instructions: '<ol><li>Faire revenir la pâte.</li><li>Ajouter lait de coco.</li><li>Cuire le poulet.</li><li>Ajouter les légumes.</li><li>Assaisonner et garnir.</li></ol>',
        cuisine: 'Thaïlandaise',
        difficulty: 'Easy' as const,
        cookingTime: 25,
        isFeatured: true,
      },
      {
        id: 'mock-3',
        title: 'Paella Espagnole',
        slug: 'spanish-paella',
        description: '<p>Un plat espagnol spectaculaire avec riz au safran, fruits de mer et chorizo. Parfait pour recevoir.</p>',
        ingredients: '<ul><li>300g riz</li><li>1g safran</li><li>200g chorizo</li><li>200g crevettes</li><li>100g moules</li><li>1 poivron</li><li>1 oignon</li><li>4 ails</li><li>800ml bouillon</li><li>Paprika</li></ul>',
        instructions: '<ol><li>Torréfier safran.</li><li>Faire revenir chorizo.</li><li>Ajouter riz.</li><li>Verser bouillon.</li><li>Mijoter sans remuer.</li><li>Ajouter fruits de mer.</li></ol>',
        cuisine: 'Espagnole',
        difficulty: 'Hard' as const,
        cookingTime: 45,
        isFeatured: true,
      },
      {
        id: 'mock-4',
        title: 'Gâteau Coulant au Chocolat',
        slug: 'chocolate-lava-cake',
        description: '<p>Gâteau au chocolat avec cœur fondant. Un dessert de qualité prêt en 15 minutes.</p>',
        ingredients: '<ul><li>100g chocolat</li><li>100g beurre</li><li>2 œufs</li><li>2 c. à soupe sucre</li><li>2 c. à soupe farine</li><li>Sel</li><li>Cacao</li></ul>',
        instructions: '<ol><li>Préchauffer four 200°C.</li><li>Fondre chocolat.</li><li>Battre œufs.</li><li>Mélanger tout.</li><li>Cuire 12-14 minutes.</li><li>Servir chaud.</li></ol>',
        cuisine: 'Dessert',
        difficulty: 'Medium' as const,
        cookingTime: 15,
        isFeatured: false,
      },
    ],
  };

  const selectedRecipes = recipesData[locale as keyof typeof recipesData] || recipesData.en;

  const mediaBySlug: Record<string, { imageUrl: string; videoUrl: string }> = {
    'classic-spaghetti-carbonara': {
      imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&h=600&fit=crop',
      videoUrl: 'https://www.youtube.com/embed/3AAdKl1UYZs',
    },
    'thai-green-curry': {
      imageUrl: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&h=600&fit=crop',
      videoUrl: 'https://www.youtube.com/embed/IT8ifOUO6Q8',
    },
    'spanish-paella': {
      imageUrl: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=800&h=600&fit=crop',
      videoUrl: 'https://www.youtube.com/embed/H0GYpjPco84',
    },
    'chocolate-lava-cake': {
      imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&h=600&fit=crop',
      videoUrl: 'https://www.youtube.com/embed/u4zRl_6ZOog',
    },
  };

  return selectedRecipes.map((recipe, index) => {
    const media = mediaBySlug[recipe.slug];

    return {
      ...recipe,
      featuredImage: {
        url: media?.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop',
        alt: recipe.title,
      },
      videoUrl: media?.videoUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      cuisineSlug: recipe.cuisine.toLowerCase(),
      tags: [
        { name: index % 2 === 0 ? 'Quick' : 'Spicy', slug: index % 2 === 0 ? 'quick' : 'spicy' },
      ],
      comments: null,
    };
  });
}

export function getLocalizedMockCategories(locale: string = 'en'): Category[] {
  const categoriesData = {
    en: [
      { name: 'Italian', slug: 'italian' },
      { name: 'Thai', slug: 'thai' },
      { name: 'Spanish', slug: 'spanish' },
      { name: 'Dessert', slug: 'dessert' },
    ],
    es: [
      { name: 'Italiana', slug: 'italian' },
      { name: 'Tailandesa', slug: 'thai' },
      { name: 'Española', slug: 'spanish' },
      { name: 'Postre', slug: 'dessert' },
    ],
    fr: [
      { name: 'Italienne', slug: 'italian' },
      { name: 'Thaïlandaise', slug: 'thai' },
      { name: 'Espagnole', slug: 'spanish' },
      { name: 'Dessert', slug: 'dessert' },
    ],
  };

  const selected = categoriesData[locale as keyof typeof categoriesData] || categoriesData.en;

  return selected.map((cat, index) => ({
    sys: { id: `cat-${index + 1}` },
    fields: {
      name: cat.name,
      slug: cat.slug,
      description: `${cat.name} recipes`,
    },
  }));
}

// Legacy exports for backward compatibility
export const mockRecipes = getLocalizedMockRecipes('en');
export const mockCategories = getLocalizedMockCategories('en');
