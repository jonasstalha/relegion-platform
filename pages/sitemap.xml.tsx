import { GetServerSideProps } from 'next';

const EXTERNAL_DATA_URL = 'https://peakpowerm.com';

interface SitemapItem {
  url: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

function generateSiteMap(items: SitemapItem[]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
            xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
            xmlns:xhtml="http://www.w3.org/1999/xhtml"
            xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
      ${items.map((item) => `
        <url>
          <loc>${item.url}</loc>
          ${item.lastmod ? `<lastmod>${item.lastmod}</lastmod>` : ''}
          ${item.changefreq ? `<changefreq>${item.changefreq}</changefreq>` : ''}
          ${item.priority ? `<priority>${item.priority}</priority>` : ''}
        </url>
      `).join('')}
    </urlset>`;
}

function SiteMap() {
  // getServerSideProps will do the heavy lifting
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  // Define your static pages
  const staticPages: SitemapItem[] = [
    {
      url: EXTERNAL_DATA_URL,
      changefreq: 'daily',
      priority: 1.0,
      lastmod: new Date().toISOString()
    },
    {
      url: `${EXTERNAL_DATA_URL}/about`,
      changefreq: 'monthly',
      priority: 0.8,
      lastmod: new Date().toISOString()
    },
    {
      url: `${EXTERNAL_DATA_URL}/contact`,
      changefreq: 'monthly',
      priority: 0.5,
      lastmod: new Date().toISOString()
    },
    {
      url: `${EXTERNAL_DATA_URL}/prayers`,
      changefreq: 'daily',
      priority: 0.9,
      lastmod: new Date().toISOString()
    },
    {
      url: `${EXTERNAL_DATA_URL}/community`,
      changefreq: 'daily',
      priority: 0.8,
      lastmod: new Date().toISOString()
    }
  ];

  // TODO: Add dynamic pages from your database
  // const dynamicPages = await fetchDynamicPages();
  // const allPages = [...staticPages, ...dynamicPages];

  // Generate the XML sitemap with the pages data
  const sitemap = generateSiteMap(staticPages);

  res.setHeader('Content-Type', 'text/xml');
  res.setHeader('Cache-Control', 'public, s-maxage=1200, stale-while-revalidate=600');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
};

export default SiteMap; 