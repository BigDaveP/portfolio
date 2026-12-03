import {existsSync} from 'node:fs';
import path from 'node:path';
import {describe,expect,it} from 'vitest';
import {toProjects,toStack} from '@/lib/content';
import {buildJsonLd,buildMetadata,serializeJsonLd} from '@/lib/seo';
import {siteOrigin} from '@/lib/site';
import {rawProjects,rawStack} from './fixtures/sanity';

describe('SEO',()=>{
  it('resolves the public origin from SITE_URL, then Railway, then localhost',()=>{
    expect(siteOrigin({SITE_URL:'https://davidpweb.ca/path'})).toBe('https://davidpweb.ca');
    expect(siteOrigin({RAILWAY_PUBLIC_DOMAIN:'portfolio.up.railway.app'})).toBe('https://portfolio.up.railway.app');
    expect(siteOrigin({SITE_URL:'javascript:alert(1)'})).toBe('http://localhost:3000');
  });

  it('declares canonical, hreflang and a 1200×630 Open Graph image per language',()=>{
    for(const locale of ['fr','en'] as const){
      const metadata=buildMetadata(locale);
      expect(metadata.alternates?.canonical).toBe(locale==='fr'?'/':'/en');
      expect(metadata.alternates?.languages).toMatchObject({'fr-CA':'/','en-CA':'/en','x-default':'/'});
      const image=(metadata.openGraph?.images as {url:string;width:number;height:number}[])[0];
      expect(image).toMatchObject({url:'/assets/og-david-pigeon.jpg',width:1200,height:630});
      expect(existsSync(path.join(process.cwd(),'public',image.url))).toBe(true);
    }
  });

  it('describes David, the site and every project from Sanity in JSON-LD',()=>{
    const content={projects:toProjects(rawProjects,'en'),stack:toStack(rawStack,'en')};
    const graph=buildJsonLd('en',content,'https://davidpweb.ca')['@graph'];
    const person=graph.find(node=>node['@type']==='Person') as {sameAs:string[];knowsAbout:string[]};
    expect(person.sameAs).toEqual(['https://github.com/BigDaveP','https://www.linkedin.com/in/david-pigeon-5ba77b165/']);
    expect(person.knowsAbout).toEqual(expect.arrayContaining(['Next.js','Tailwind CSS']));
    const page=graph.find(node=>node['@type']==='ProfilePage') as {url:string;hasPart:{numberOfItems:number;itemListElement:{item:{name:string;image:string;genre:string}}[]}};
    expect(page.url).toBe('https://davidpweb.ca/en');
    expect(page.hasPart.numberOfItems).toBe(2);
    expect(page.hasPart.itemListElement[0].item).toMatchObject({name:'QuickMessage',genre:'Artificial intelligence',image:rawProjects[0].image!.url});
  });

  it('cannot close its <script> tag from inside the JSON',()=>{
    expect(serializeJsonLd({text:'</script><script>alert(1)</script>'})).not.toContain('</script>');
  });
});
