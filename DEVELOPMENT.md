# Development Setup

## Quick Start

1. **Install dependencies**
   ```powershell
   npm install
   ```

2. **Configure Contentful**
   - Follow CONTENTFUL_SETUP.md guide
   - Copy .env.example to .env.local
   - Add your Contentful credentials

3. **Run development server**
   ```powershell
   npm run dev
   ```

4. **Access the site**
   - English: http://localhost:3000/en
   - Spanish: http://localhost:3000/es
   - French: http://localhost:3000/fr

## Building for Production

```powershell
npm run build
npm run start
```

## Docker Deployment

### First Time Setup
1. Create .env.local with your Contentful credentials
2. Build and run:
   ```powershell
   docker-compose up --build
   ```

### Subsequent Runs
```powershell
# Start
docker-compose up -d

# Stop
docker-compose down

# View logs
docker-compose logs -f

# Rebuild after code changes
docker-compose up --build -d
```

## Environment Variables

Create `.env.local` file:
```env
CMS_PROVIDER='contentful'
CONTENTFUL_SPACE_ID='your_space_id_here'
CONTENTFUL_ACCESS_TOKEN='your_access_token_here'
CONTENTFUL_PREVIEW_ACCESS_TOKEN='your_preview_token_here'
CONTENTFUL_PREVIEW_SECRET='any_random_string'
NEXT_PUBLIC_BASE_URL='http://localhost:3000'
```

## Troubleshooting

### No recipes displayed?
- Verify Contentful credentials in .env.local
- Check if you have recipes with isFeatured=true
- Check console for error messages

### Build fails?
- Delete .next folder and node_modules
- Run npm install again
- Try npm run build

### Docker container unhealthy?
- Check logs: docker-compose logs app
- Verify .env.local has correct values
- Ensure port 3000 is not in use

### Language switching not working?
- Clear browser cache
- Check if content has translations in Contentful
- Verify next-i18next.config.js has all locales

## Development Tips

1. **Hot Reload**: Changes to components auto-reload
2. **API Changes**: Restart dev server after .env.local changes
3. **Content Updates**: Pages revalidate every 60 seconds
4. **New Routes**: Restart dev server for new pages

## Git Commits

Make small, focused commits as you build:
```powershell
git add .
git commit -m "Initial project setup with Next.js and i18n"

git add .
git commit -m "Add Contentful CMS integration"

git add .
git commit -m "Create recipe listing and detail pages"

# etc...
```
