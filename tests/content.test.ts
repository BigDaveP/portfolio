import {existsSync,readFileSync} from 'node:fs';
import path from 'node:path';
import {describe,expect,it} from 'vitest';
import {dictionaries} from '@/lib/i18n';
import {projects} from '@/lib/projects';
import {buildJsonLd,buildMetadata,serializeJsonLd} from '@/lib/seo';
import {siteOrigin} from '@/lib/site';
import {stack} from '@/lib/stack';

const publicFile=(url:string)=>path.join(process.cwd(),'public',url);

// Same keys at every depth: an English string can never be missing.
function shape(value:unknown):unknown{
  if(typeof value==='function')return 'function';
  if(Array.isArray(value))return value.map(shape);
  if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).sort(([a],[b])=>a.localeCompare(b)).map(([key,inner])=>[key,shape(inner)]));
  return typeof value;
}

describe('content',()=>{
  it('keeps French and English dictionaries in the same shape',()=>{
    expect(shape(dictionaries.en)).toEqual(shape(dictionaries.fr));
  });

  it('lists the 15 projects in David’s priority order',()=>{
    expect(projects).toHaveLength(15);
    expect(projects.slice(0,6).map(project=>project.name)).toEqual(['QuickMessage','QuickNumbers','Hotey','Au Petit Chalet','Import Rama','Xpertise360']);
  });

  it('gives every project a role, a unique preview and files that exist',()=>{
    for(const project of projects){
      expect(project.fr.role&&project.en.role).toBeTruthy();
      expect(existsSync(publicFile(project.image)),project.image).toBe(true);
      const preview=readFileSync(publicFile(project.preview));
      expect(preview.subarray(0,4).toString('hex'),`${project.name} needs a WebM preview`).toBe('1a45dfa3');
    }
    expect(new Set(projects.map(project=>project.preview)).size).toBe(projects.length);
  });

  it('uses a real logo file for every technology, Tailwind CSS included',()=>{
    const names=stack.flatMap(group=>group.items.map(item=>item.name));
    expect(names).toContain('Tailwind CSS');
    for(const item of stack.flatMap(group=>group.items))expect(existsSync(publicFile(`/assets/logos/${item.logo}.svg`)),item.logo).toBe(true);
  });

  it('offers six exclusive expertise panels in both languages',()=>{
    expect(dictionaries.fr.expertise.services).toHaveLength(6);
    expect(dictionaries.fr.expertise.services[1].tags).toBe('SHOPIFY / LIGHTSPEED / MEDUSA / FROM SCRATCH');
  });
});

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
      expect(existsSync(publicFile(image.url))).toBe(true);
    }
  });

  it('describes David, the site and every project in JSON-LD',()=>{
    const data=buildJsonLd('en','https://davidpweb.ca');
    const graph=data['@graph'];
    const person=graph.find(node=>node['@type']==='Person') as Record<string,unknown>;
    expect(person.sameAs).toEqual(expect.arrayContaining(['https://github.com/BigDaveP','https://www.linkedin.com/in/david-pigeon-5ba77b165/']));
    const page=graph.find(node=>node['@type']==='ProfilePage') as {url:string;hasPart:{itemListElement:unknown[]}};
    expect(page.url).toBe('https://davidpweb.ca/en');
    expect(page.hasPart.itemListElement).toHaveLength(15);
  });

  it('cannot close its <script> tag from inside the JSON',()=>{
    expect(serializeJsonLd({text:'</script><script>alert(1)</script>'})).not.toContain('</script>');
  });
});
