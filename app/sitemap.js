import { SITE_URL } from '../lib/config';

export default function sitemap() {
  return [
    {
      url: SITE_URL,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
