import type { MetadataRoute } from 'next';
import { SALES_OPEN } from '@/lib/site-config';

const BASE = 'https://www.zion-online.com';
const PATHS = ['/', '/music', '/apps', '/apps/zion', '/apps/daw', ...(SALES_OPEN ? ['/legal/tokushoho'] : []), '/legal/privacy', '/legal/terms'];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({
    url: p === '/' ? `${BASE}/` : `${BASE}${p}`,
    changeFrequency: 'weekly',
    priority: p === '/' ? 1 : 0.8,
  }));
}
