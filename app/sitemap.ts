import type {MetadataRoute} from 'next';
import {localePath,locales} from '@/lib/i18n';
import {absoluteUrl} from '@/lib/site';

export default function sitemap():MetadataRoute.Sitemap{
  const languages={'fr-CA':absoluteUrl(localePath.fr),'en-CA':absoluteUrl(localePath.en),'x-default':absoluteUrl(localePath.fr)};
  return locales.map(locale=>({
    url:absoluteUrl(localePath[locale]),
    lastModified:new Date(),
    changeFrequency:'monthly',
    priority:locale==='fr'?1:.9,
    alternates:{languages}
  }));
}
