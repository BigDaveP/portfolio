import type {Project,StackGroup} from '@/lib/content';
import type {Locale} from '@/lib/i18n';
import {buildJsonLd,serializeJsonLd} from '@/lib/seo';

export function StructuredData({locale,projects,stack}:{locale:Locale;projects:Project[];stack:StackGroup[]}){
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(buildJsonLd(locale,{projects,stack}))}}/>;
}
