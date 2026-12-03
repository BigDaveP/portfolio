import type {Metadata} from 'next';
import {getDictionary,localePath,locales,type Locale} from './i18n';
import type {Project,StackGroup} from './content';
import {EMAIL,GITHUB_URL,LINKEDIN_URL,OG_IMAGE,PERSON_NAME,absoluteUrl,siteOrigin} from './site';

const htmlLang:Record<Locale,string>={fr:'fr-CA',en:'en-CA'};

export function buildMetadata(locale:Locale):Metadata{
  const t=getDictionary(locale).meta;
  const origin=siteOrigin();
  return{
    metadataBase:new URL(origin),
    title:t.title,
    description:t.description,
    applicationName:PERSON_NAME,
    authors:[{name:PERSON_NAME,url:absoluteUrl('/',origin)}],
    creator:PERSON_NAME,
    alternates:{
      canonical:localePath[locale],
      languages:{'fr-CA':localePath.fr,'en-CA':localePath.en,'x-default':localePath.fr}
    },
    openGraph:{
      type:'profile',
      firstName:'David',
      lastName:'Pigeon',
      locale:t.ogLocale,
      alternateLocale:locale==='fr'?['en_CA']:['fr_CA'],
      siteName:PERSON_NAME,
      title:t.title,
      description:t.ogDescription,
      url:localePath[locale],
      images:[{...OG_IMAGE,alt:t.ogImageAlt}]
    },
    twitter:{
      card:'summary_large_image',
      title:t.title,
      description:t.twitterDescription,
      images:[{url:OG_IMAGE.url,alt:t.ogImageAlt}]
    },
    robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1,'max-video-preview':-1}},
    formatDetection:{telephone:false,email:false,address:false}
  };
}

// schema.org graph: the person, the site, this page and the projects it shows.
export function buildJsonLd(locale:Locale,content:{projects:Project[];stack:StackGroup[]},origin=siteOrigin()){
  const {projects,stack}=content;
  const t=getDictionary(locale);
  const home=absoluteUrl('/',origin);
  const pageUrl=absoluteUrl(localePath[locale],origin);
  const personId=`${home}#person`;
  const websiteId=`${home}#website`;
  const technologies=stack.flatMap(group=>group.technologies.map(tech=>tech.name));
  return{
    '@context':'https://schema.org',
    '@graph':[
      {
        '@type':'Person',
        '@id':personId,
        name:PERSON_NAME,
        givenName:'David',
        familyName:'Pigeon',
        jobTitle:t.meta.jobTitle,
        description:t.meta.description,
        url:home,
        image:absoluteUrl('/assets/david-pigeon.webp',origin),
        email:`mailto:${EMAIL}`,
        sameAs:[GITHUB_URL,LINKEDIN_URL],
        knowsLanguage:['fr','en'],
        knowsAbout:[...technologies,'E-commerce','SEO','Automation','Quality assurance']
      },
      {
        '@type':'WebSite',
        '@id':websiteId,
        url:home,
        name:PERSON_NAME,
        inLanguage:locales.map(code=>htmlLang[code]),
        publisher:{'@id':personId}
      },
      {
        '@type':'ProfilePage',
        '@id':`${pageUrl}#page`,
        url:pageUrl,
        name:t.meta.title,
        description:t.meta.description,
        inLanguage:htmlLang[locale],
        isPartOf:{'@id':websiteId},
        mainEntity:{'@id':personId},
        primaryImageOfPage:{'@type':'ImageObject',url:absoluteUrl(OG_IMAGE.url,origin),width:OG_IMAGE.width,height:OG_IMAGE.height},
        hasPart:{
          '@type':'ItemList',
          name:t.projects.title.join(' '),
          numberOfItems:projects.length,
          itemListElement:projects.map((project,index)=>({
            '@type':'ListItem',
            position:index+1,
            item:{
              '@type':'CreativeWork',
              name:project.name,
              url:project.url,
              image:project.image.url,
              genre:project.category,
              description:project.role,
              creator:{'@id':personId}
            }
          }))
        }
      }
    ]
  };
}

// JSON inside <script> must not be able to close the tag.
export const serializeJsonLd=(data:unknown)=>JSON.stringify(data).replace(/</g,'\\u003c');
