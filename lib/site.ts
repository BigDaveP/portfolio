// Public facts about David and the site. Absolute URLs (canonical, Open Graph, JSON-LD, sitemap)
// are resolved at build time from SITE_URL, then Railway's public domain, then localhost.

export const EMAIL='davidpigeon@hotmail.com';
export const GITHUB_URL='https://github.com/BigDaveP';
export const LINKEDIN_URL='https://www.linkedin.com/in/david-pigeon-5ba77b165/';
export const PERSON_NAME='David Pigeon';

export const OG_IMAGE={url:'/assets/og-david-pigeon.jpg',width:1200,height:630,type:'image/jpeg'} as const;

function originFrom(value:string|undefined):string|null{
  if(!value)return null;
  try{
    const url=new URL(value.includes('://')?value:`https://${value}`);
    if(!['https:','http:'].includes(url.protocol)||url.username||url.password)return null;
    return url.origin;
  }catch{return null}
}

export function siteOrigin(env:Readonly<Record<string,string|undefined>>=process.env):string{
  return originFrom(env.SITE_URL)
    ??originFrom(env.RAILWAY_PUBLIC_DOMAIN)
    ??`http://localhost:${env.PORT||3000}`;
}

export const absoluteUrl=(pathname:string,origin=siteOrigin())=>new URL(pathname,origin).href;
