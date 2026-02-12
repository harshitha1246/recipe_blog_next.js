# CONTENTFUL SETUP GUIDE (Free Tier)

## Step 1: Create Contentful Account
1. Go to https://www.contentful.com/sign-up/
2. Sign up for a free account (Community tier)
3. Create a new space

## Step 2: Create Content Models

### Recipe Content Type
1. Go to Content Model → Add Content Type
2. Name: "Recipe", API Identifier: "recipe"
3. Add fields:

**Field Settings:**
- Title: Short text, Required, Localized ✓
- Slug: Short text, Required, Unique ✓
- Description: Rich text, Localized ✓
- Ingredients: Rich text, Localized ✓
- Instructions: Rich text, Localized ✓
- Featured Image: Media (Single file), Required
- Video URL: Short text (optional)
- Cuisine: Reference (Single), Link to "Category"
- Difficulty: Short text, Required, Validation: Easy|Medium|Hard
- Cooking Time: Integer, Required
- Tags: References (Multiple), Link to "Tag"
- Is Featured: Boolean
- Comments: Rich text (optional)

### Category Content Type
1. Name: "Category", API Identifier: "category"
2. Add fields:
   - Name: Short text, Required, Localized ✓
   - Slug: Short text, Required, Unique ✓
   - Description: Long text, Localized ✓

### Tag Content Type
1. Name: "Tag", API Identifier: "tag"
2. Add fields:
   - Name: Short text, Required, Localized ✓
   - Slug: Short text, Required, Unique ✓

## Step 3: Enable Localization
1. Go to Settings → Locales
2. Add locales: English (en-US), Spanish (es), French (fr)
3. Set English as default

## Step 4: Get API Keys
1. Go to Settings → API keys
2. Click "Add API key"
3. Name it "Recipe Blog Development"
4. Copy these values to your .env.local:
   - Space ID
   - Content Delivery API - access token
   - Content Preview API - access token (optional)

## Step 5: Create Sample Content

### Sample Categories:
- Italian (slug: italian)
- Mexican (slug: mexican)
- French (slug: french)
- Asian (slug: asian)
- American (slug: american)

### Sample Tags:
- Vegetarian (slug: vegetarian)
- Quick (slug: quick)
- Healthy (slug: healthy)
- Dessert (slug: dessert)

### Sample Recipe:
Title: Classic Margherita Pizza
Slug: classic-margherita-pizza
Description: A simple yet delicious Italian pizza with fresh mozzarella, tomatoes, and basil.
Ingredients:
- 1 pizza dough
- 1 cup tomato sauce
- 200g fresh mozzarella
- Fresh basil leaves
- Olive oil
- Salt

Instructions:
1. Preheat oven to 450°F (230°C)
2. Roll out pizza dough
3. Spread tomato sauce
4. Add mozzarella cheese
5. Bake for 12-15 minutes
6. Top with fresh basil and olive oil

Difficulty: Easy
Cooking Time: 30
Cuisine: Italian
Is Featured: ✓

**Translate content to Spanish and French!**

## Step 6: Configure Environment
Update your .env.local file with your Contentful credentials.

## Free Tier Limits
- 5 locales (we use 3)
- 48 content types (we use 3)
- 25 content types with localization (we use 3)
- 25,000 records
- 500,000 API calls/month

## Tips
- Start with 5-10 recipes
- Use the same images across locales to save space
- Create content in English first, then translate
- Use Contentful's bulk actions for efficiency
