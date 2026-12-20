import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/about', '/login', '/register'],
        disallow: ['/dashboard', '/generate', '/admin', '/documents'],
      },
    ],
    sitemap: 'https://ricoz-innovation12.vercel.app/sitemap.xml',
  };
}
