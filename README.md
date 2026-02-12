# Recipe Blog - Next.js Internationalized Recipe Blog with Headless CMS

A modern, performant, and multilingual recipe blog built with Next.js, featuring internationalization (i18n), static site generation (SSG), and integration with Contentful headless CMS.

## 🚀 Features

- **Multi-language Support**: English, Spanish, and French with seamless language switching
- **Static Site Generation (SSG)**: Pre-rendered pages for optimal performance
- **Headless CMS Integration**: Content managed through Contentful
- **Search & Filter**: Client-side recipe search and category filtering
- **SEO Optimized**: Automatic sitemap generation and meta tags
- **Social Sharing**: Built-in social media sharing buttons
- **Print-Friendly**: Optimized print layouts for recipes
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Video Support**: Embedded video tutorials for recipes
- **Newsletter Subscription**: Frontend newsletter form with validation
- **Docker Support**: Fully containerized application

## 📋 Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose (for containerized deployment)
- Contentful account with configured content models

## 🏗️ Contentful Setup

### Required Content Models

#### Recipe Content Model
- **Title** (Localized Text) - Short text
- **Slug** (Text) - Short text, unique
- **Description** (Localized Rich Text) - Rich text
- **Ingredients** (Localized Rich Text) - Rich text
- **Instructions** (Localized Rich Text) - Rich text
- **Featured Image** (Media) - Single media
- **Video URL** (Text) - Short text
- **Cuisine** (Reference) - Reference to Category
- **Difficulty** (Text) - Short text (Easy, Medium, Hard)
- **Cooking Time** (Number) - Integer
- **Tags** (References) - Multiple references to Tag
- **Is Featured** (Boolean) - Boolean
- **Comments** (Rich Text) - Rich text (optional)

#### Category Content Model
- **Name** (Localized Text) - Short text
- **Slug** (Text) - Short text, unique
- **Description** (Localized Text) - Long text

#### Tag Content Model
- **Name** (Localized Text) - Short text
- **Slug** (Text) - Short text, unique

## 🔧 Installation

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recipe-blog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Copy `.env.example` to `.env.local` and fill in your Contentful credentials:
   ```bash
   cp .env.example .env.local
   ```

   Update `.env.local` with your values:
   ```env
   CMS_PROVIDER='contentful'
   CONTENTFUL_SPACE_ID='your_space_id'
   CONTENTFUL_ACCESS_TOKEN='your_delivery_api_token'
   CONTENTFUL_PREVIEW_ACCESS_TOKEN='your_preview_api_token'
   CONTENTFUL_PREVIEW_SECRET='your_preview_secret'
   NEXT_PUBLIC_BASE_URL='http://localhost:3000'
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Docker Deployment

1. **Ensure `.env.local` is configured** with your Contentful credentials

2. **Build and start the container**
   ```bash
   docker-compose up --build -d
   ```

3. **Verify the application is running**
   ```bash
   # Check container status
   docker-compose ps

   # Check health
   curl http://localhost:3000/api/health
   ```

4. **Access the application**
   
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Stop the container**
   ```bash
   docker-compose down
   ```

## 📁 Project Structure

```
recipe-blog/
├── components/          # Reusable React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Layout.tsx
│   ├── LanguageSwitcher.tsx
│   ├── RecipeCard.tsx
│   ├── Newsletter.tsx
│   └── SocialShare.tsx
├── lib/                 # Utility functions and services
│   ├── contentful.ts    # Contentful API integration
│   └── types.ts         # TypeScript type definitions
├── pages/               # Next.js pages
│   ├── api/             # API routes
│   │   └── health.ts    # Health check endpoint
│   ├── recipes/         # Recipe pages
│   │   ├── index.tsx    # Recipe listing
│   │   └── [slug].tsx   # Recipe detail page
│   ├── _app.tsx         # Custom App component
│   ├── _document.tsx    # Custom Document component
│   └── index.tsx        # Homepage
├── public/              # Static files
│   └── locales/         # Translation files
│       ├── en/
│       ├── es/
│       └── fr/
├── scripts/             # Build scripts
│   └── generate-sitemap.js
├── styles/              # Global styles
│   └── globals.css
├── .env.example         # Environment variables template
├── docker-compose.yml   # Docker Compose configuration
├── Dockerfile           # Docker image configuration
├── next.config.js       # Next.js configuration
├── next-i18next.config.js  # i18n configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── package.json         # Project dependencies
```

## 🌐 Internationalization

The application supports three languages:
- English (en) - Default
- Spanish (es)
- French (fr)

Language-specific URLs:
- English: `http://localhost:3000/en/`
- Spanish: `http://localhost:3000/es/`
- French: `http://localhost:3000/fr/`

Translation files are located in `public/locales/{lang}/common.json`.

## 🧪 Testing

### Manual Testing Checklist

- [ ] Homepage displays featured recipes
- [ ] Language switcher changes locale
- [ ] Recipe detail pages load correctly
- [ ] Search functionality filters recipes
- [ ] Category filter works
- [ ] Newsletter form validates email
- [ ] Social sharing buttons have correct URLs
- [ ] Print layout hides non-essential elements
- [ ] Sitemap.xml is generated and accessible
- [ ] Health check endpoint responds at `/api/health`
- [ ] Docker container starts and becomes healthy

### Testing Data Attributes

The application includes `data-testid` attributes for automated testing:
- `featured-recipes` - Featured recipes container
- `recipe-card` - Individual recipe cards
- `recipe-title` - Recipe title on detail page
- `recipe-ingredients` - Ingredients section
- `recipe-instructions` - Instructions section
- `language-switcher` - Language switching component
- `search-input` - Search input field
- `category-filter` - Category filter dropdown
- `newsletter-form` - Newsletter subscription form
- `newsletter-email` - Email input
- `newsletter-submit` - Submit button
- `newsletter-success` - Success message
- `newsletter-error` - Error message
- `social-share-twitter` - Twitter share button
- `comments-list` - Comments section

## 🔨 Build Commands

```bash
# Development
npm run dev          # Start development server

# Production Build
npm run build        # Build for production
npm run start        # Start production server

# Linting
npm run lint         # Run ESLint
```

## 📊 Performance Features

- **Static Site Generation**: Pages are pre-rendered at build time
- **Image Optimization**: Next.js Image component with automatic optimization
- **Incremental Static Regeneration**: Pages revalidate every 60 seconds
- **Code Splitting**: Automatic code splitting for optimal bundle sizes
- **Lazy Loading**: React Player loaded dynamically

## 🎨 Styling

- **Tailwind CSS**: Utility-first CSS framework
- **Custom Theme**: Extended color palette and typography
- **Responsive Design**: Mobile-first approach
- **Print Styles**: Media queries for print-friendly layouts

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `CMS_PROVIDER` | CMS provider name | Yes |
| `CONTENTFUL_SPACE_ID` | Contentful space ID | Yes |
| `CONTENTFUL_ACCESS_TOKEN` | Contentful delivery API token | Yes |
| `CONTENTFUL_PREVIEW_ACCESS_TOKEN` | Contentful preview API token | No |
| `CONTENTFUL_PREVIEW_SECRET` | Preview mode secret | No |
| `NEXT_PUBLIC_BASE_URL` | Base URL for the application | Yes |

## 📖 API Endpoints

### Health Check
```
GET /api/health
```
Returns the application health status.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-02-12T10:00:00.000Z",
  "uptime": 12345.67
}
```

## 🗺️ Sitemap

The sitemap is automatically generated during the build process and includes:
- Homepage (all locales)
- Recipe listing page (all locales)
- All recipe detail pages (all locales)

Access at: `http://localhost:3000/sitemap.xml`

## 🐳 Docker

### Health Check
The Docker container includes a health check that verifies the application is responding:
- Interval: 30 seconds
- Timeout: 10 seconds
- Retries: 3
- Start period: 30 seconds

### Logs
```bash
# View logs
docker-compose logs -f app

# View specific number of lines
docker-compose logs --tail=100 app
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Contentful for the headless CMS
- Tailwind CSS for the utility-first CSS framework
- All open-source contributors

## 📧 Support

For support, please open an issue in the repository.

---

Built with ❤️ using Next.js and Contentful
