import {describe,expect,it} from 'vitest';
import {ContentError,toProjects,toStack} from '@/lib/content';
import {dictionaries} from '@/lib/i18n';
import {sanityImageLoader} from '@/lib/sanity-image';
import {rawProjects,rawStack} from './fixtures/sanity';

describe('dictionaries',()=>{
  // Same keys at every depth: an English string can never be missing.
  function shape(value:unknown):unknown{
    if(Array.isArray(value))return value.map(shape);
    if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).sort(([a],[b])=>a.localeCompare(b)).map(([key,inner])=>[key,shape(inner)]));
    return typeof value;
  }

  it('keeps French and English in the same shape',()=>{
    expect(shape(dictionaries.en)).toEqual(shape(dictionaries.fr));
  });

  it('labels every project filter in both languages',()=>{
    for(const locale of ['fr','en'] as const)expect(Object.keys(dictionaries[locale].projects.filters).sort()).toEqual(['all','business','digital','hospitality']);
  });

  it('offers six exclusive expertise panels',()=>{
    expect(dictionaries.fr.expertise.services).toHaveLength(6);
    expect(dictionaries.fr.expertise.services[1].tags).toBe('SHOPIFY / LIGHTSPEED / MEDUSA / FROM SCRATCH');
  });
});

describe('Sanity projects',()=>{
  it('keeps the Studio order and only the requested language',()=>{
    const [first,second]=toProjects(rawProjects,'en');
    expect([first.name,second.name]).toEqual(['QuickMessage','Hotey']);
    expect(first).toMatchObject({category:'Artificial intelligence',role:'Development · R&D · Landing page',collaboration:'With AI architects'});
    expect(first.image).toEqual({url:rawProjects[0].image!.url,width:1440,height:810,alt:'Screenshot of the QuickMessage website'});
    expect(JSON.stringify(first)).not.toContain('Intelligence artificielle');
  });

  it('falls back to a cropped image and no collaboration line',()=>{
    const hotey=toProjects(rawProjects,'fr')[1];
    expect(hotey.display).toBe('cover');
    expect(hotey.collaboration).toBeNull();
  });

  it('names the document and field when required content is missing',()=>{
    const broken=[{...rawProjects[0],role:{_type:'localeString' as const,fr:'Développement'}}];
    expect(()=>toProjects(broken,'en')).toThrow(ContentError);
    expect(()=>toProjects(broken,'en')).toThrow('Sanity document project-quickmessage is missing "role.en"');
    expect(()=>toProjects([{...rawProjects[0],preview:null}],'fr')).toThrow('"preview"');
  });
});

describe('Sanity stack',()=>{
  it('maps groups, logos and optional notes per language',()=>{
    const [frontend]=toStack(rawStack,'fr');
    expect(frontend).toMatchObject({label:'FRONT-END',title:'L’expérience.'});
    expect(frontend.technologies.map(tech=>[tech.name,tech.note])).toEqual([['Next.js','Principal'],['Tailwind CSS',null]]);
    expect(toStack(rawStack,'en')[0].technologies[0].note).toBe('Main');
  });

  it('rejects a group without technologies',()=>{
    expect(()=>toStack([{...rawStack[0],technologies:null}],'fr')).toThrow('"technologies"');
  });
});

describe('Sanity image loader',()=>{
  it('asks the CDN for the rendered width in the best format',()=>{
    const url=new URL(sanityImageLoader({src:rawProjects[0].image!.url!,width:828}));
    expect(url.origin).toBe('https://cdn.sanity.io');
    expect(Object.fromEntries(url.searchParams)).toEqual({w:'828',q:'75',auto:'format',fit:'max'});
  });
});
