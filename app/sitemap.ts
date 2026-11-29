import type { MetadataRoute } from 'next';
import { services } from './data';
export default function sitemap(): MetadataRoute.Sitemap { const base = 'https://nezafettemizlik.example'; return [{ url: base, changeFrequency: 'monthly', priority: 1 }, { url: `${base}/hakkimizda`, changeFrequency: 'monthly', priority: .7 }, { url: `${base}/iletisim`, changeFrequency: 'monthly', priority: .8 }, ...services.map(s => ({ url: `${base}/hizmetler/${s.slug}`, changeFrequency: 'monthly' as const, priority: .8 }))]; }
