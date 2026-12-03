import type {Locale} from '@/lib/i18n';
import {buildJsonLd,serializeJsonLd} from '@/lib/seo';

export function StructuredData({locale}:{locale:Locale}){
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(buildJsonLd(locale))}}/>;
}
