export interface Recipe {
  sys: {
    id: string;
  };
  fields: {
    title: string;
    slug: string;
    description: any;
    ingredients: any;
    instructions: any;
    featuredImage: {
      fields: {
        file: {
          url: string;
        };
        title: string;
      };
    };
    videoUrl?: string;
    cuisine?: {
      fields: {
        name: string;
        slug: string;
      };
    };
    difficulty: 'Easy' | 'Medium' | 'Hard';
    cookingTime: number;
    tags?: Array<{
      fields: {
        name: string;
        slug: string;
      };
    }>;
    isFeatured: boolean;
    comments?: any;
  };
}

export interface Category {
  sys: {
    id: string;
  };
  fields: {
    name: string;
    slug: string;
    description?: string;
  };
}

export interface Tag {
  sys: {
    id: string;
  };
  fields: {
    name: string;
    slug: string;
  };
}

export interface Author {
  sys: {
    id: string;
  };
  fields: {
    name: string;
    bio?: string;
    avatar?: {
      fields: {
        file: {
          url: string;
        };
      };
    };
  };
}

export interface TransformedRecipe {
  id: string;
  title: string;
  slug: string;
  description: string;
  ingredients: string;
  instructions: string;
  featuredImage: {
    url: string;
    alt: string;
  };
  videoUrl?: string;
  cuisine?: string;
  cuisineSlug?: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  cookingTime: number;
  tags?: Array<{ name: string; slug: string }>;
  isFeatured: boolean;
  comments?: any;
}
