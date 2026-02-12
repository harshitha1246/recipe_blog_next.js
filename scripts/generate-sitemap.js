const fs = require('fs');
const path = require('path');
const { createClient } = require('contentful');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID || '',
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN || '',
});

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
const LOCALES = ['en', 'es', 'fr'];

async function generateSitemap() {
  try {
    console.log('Fetching recipe slugs from Contentful...');
    
    // Fetch all recipe slugs
    const response = await client.getEntries({
      content_type: 'recipe',
      select: ['fields.slug'],
      limit: 1000,
    });

    const slugs = response.items
      .map((item) => item.fields.slug)
      .filter((slug) => slug);

    console.log(`Found ${slugs.length} recipes`);

    // Generate sitemap XML
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${generateUrlEntries('', LOCALES)}
${generateUrlEntries('recipes', LOCALES)}
${slugs.map((slug) => generateRecipeUrlEntry(slug, LOCALES)).join('')}
</urlset>`;

    // Write sitemap to public directory
    const publicDir = path.join(process.cwd(), 'public');
    const sitemapPath = path.join(publicDir, 'sitemap.xml');

    fs.writeFileSync(sitemapPath, sitemap);
    console.log(`✅ Sitemap generated successfully at ${sitemapPath}`);
    console.log(`   Total URLs: ${(slugs.length * LOCALES.length) + (2 * LOCALES.length)}`);
  } catch (error) {
    console.error('❌ Error generating sitemap:', error);
    
    // Create a basic sitemap even if CMS fetch fails
    const basicSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${generateUrlEntries('', LOCALES)}
${generateUrlEntries('recipes', LOCALES)}
</urlset>`;

    const publicDir = path.join(process.cwd(), 'public');
    const sitemapPath = path.join(publicDir, 'sitemap.xml');
    fs.writeFileSync(sitemapPath, basicSitemap);
    console.log('⚠️  Generated basic sitemap without recipe URLs');
  }
}

function generateUrlEntries(path, locales) {
  return locales
    .map((locale) => {
      const url = `${BASE_URL}/${locale}${path ? `/${path}` : ''}`;
      const alternates = locales
        .map(
          (altLocale) =>
            `    <xhtml:link rel="alternate" hreflang="${altLocale}" href="${BASE_URL}/${altLocale}${path ? `/${path}` : ''}" />`
        )
        .join('\n');

      return `  <url>
    <loc>${url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${path ? '0.8' : '1.0'}</priority>
${alternates}
  </url>
`;
    })
    .join('');
}

function generateRecipeUrlEntry(slug, locales) {
  return locales
    .map((locale) => {
      const url = `${BASE_URL}/${locale}/recipes/${slug}`;
      const alternates = locales
        .map(
          (altLocale) =>
            `    <xhtml:link rel="alternate" hreflang="${altLocale}" href="${BASE_URL}/${altLocale}/recipes/${slug}" />`
        )
        .join('\n');

      return `  <url>
    <loc>${url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
${alternates}
  </url>
`;
    })
    .join('');
}

// Run the script
generateSitemap();
