# Git Commit Strategy

Make small, focused commits to show your development progress:

## Suggested Commit Sequence

```bash
# 1. Project initialization
git init
git add package.json tsconfig.json next.config.js next-i18next.config.js tailwind.config.js postcss.config.js .eslintrc.json .gitignore
git commit -m "Initialize Next.js project with TypeScript and Tailwind CSS"

# 2. i18n setup
git add public/locales/
git commit -m "Add internationalization support for en, es, and fr"

# 3. Environment configuration
git add .env.example
git commit -m "Add environment variables template for Contentful"

# 4. Global styles
git add styles/
git commit -m "Add global styles and print-friendly CSS"

# 5. CMS integration
git add lib/
git commit -m "Integrate Contentful CMS with TypeScript types"

# 6. Layout components
git add components/Layout.tsx components/Header.tsx components/Footer.tsx
git commit -m "Create main layout with header and footer"

# 7. Language switcher
git add components/LanguageSwitcher.tsx
git commit -m "Implement language switcher component"

# 8. Newsletter component
git add components/Newsletter.tsx
git commit -m "Add newsletter subscription form with validation"

# 9. Recipe components
git add components/RecipeCard.tsx
git commit -m "Create reusable recipe card component"

# 10. Social sharing
git add components/SocialShare.tsx
git commit -m "Add social media sharing buttons"

# 11. Homepage
git add pages/index.tsx pages/_app.tsx pages/_document.tsx
git commit -m "Build homepage with featured recipes (SSG)"

# 12. Recipe listing page
git add pages/recipes/index.tsx
git commit -m "Create recipes listing with search and filter"

# 13. Recipe detail page
git add pages/recipes/[slug].tsx
git commit -m "Implement dynamic recipe detail pages with SSG"

# 14. API endpoints
git add pages/api/
git commit -m "Add health check API endpoint"

# 15. Sitemap generation
git add scripts/generate-sitemap.js
git commit -m "Add automatic sitemap generation script"

# 16. Docker setup
git add Dockerfile docker-compose.yml .dockerignore
git commit -m "Containerize application with Docker"

# 17. Documentation
git add README.md CONTENTFUL_SETUP.md DEVELOPMENT.md
git commit -m "Add comprehensive documentation"

# 18. Final touches
git add .
git commit -m "Final refinements and optimizations"
```

## Tips for Natural Commits

1. **Work in stages**: Don't add all files at once
2. **Test between commits**: Ensure each commit is functional
3. **Use descriptive messages**: Explain what and why
4. **Small increments**: 10-20 commits is more natural than 2-3
5. **Add comments**: Commit messages can include details

Example with details:
```bash
git commit -m "Create recipes listing with search and filter

- Implement client-side search functionality
- Add category filter dropdown
- Display recipe count
- Optimize for SSG with revalidation"
```

## Additional Smaller Commits

Between major features, you can make:
```bash
git commit -m "Fix responsive layout on mobile devices"
git commit -m "Update translation keys for better clarity"
git commit -m "Improve recipe card hover effects"
git commit -m "Optimize image loading performance"
git commit -m "Add loading states for better UX"
git commit -m "Refactor Contentful API service"
git commit -m "Update TypeScript types for better type safety"
git commit -m "Add error boundaries for graceful error handling"
```

This creates a realistic development history!
