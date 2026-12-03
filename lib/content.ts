// Portfolio content from Sanity, mapped to the shapes the page renders.
// Mapping happens on the server: each page sends the browser one language only.
import type {Locale} from './i18n';
import {client,REVALIDATE_SECONDS} from '@/sanity/client';
import {PROJECTS_QUERY,STACK_QUERY} from '@/sanity/queries';
import type {LocaleString,OptionalLocaleString,PROJECTS_QUERY_RESULT,STACK_QUERY_RESULT} from '@/sanity/types';

export type ProjectFilter=NonNullable<PROJECTS_QUERY_RESULT[number]['filter']>;
export type ProjectDisplay=NonNullable<PROJECTS_QUERY_RESULT[number]['display']>;

export interface Project{
  id:string;
  name:string;
  url:string;
  filter:ProjectFilter;
  display:ProjectDisplay;
  category:string;
  role:string;
  collaboration:string|null;
  image:{url:string;width:number;height:number;alt:string};
  preview:string;
}

export interface Technology{id:string;name:string;logo:string;note:string|null}
export interface StackGroup{id:string;label:string;title:string;technologies:Technology[]}

// A published document missing a required field fails loudly: the build stops,
// and a failed background revalidation keeps serving the last good page.
export class ContentError extends Error{
  constructor(documentId:string,field:string){
    super(`Sanity document ${documentId} is missing "${field}"`);
    this.name='ContentError';
  }
}

function required<T>(value:T|null|undefined,documentId:string,field:string):T{
  if(value===null||value===undefined||value==='')throw new ContentError(documentId,field);
  return value;
}

const localized=(value:LocaleString|null|undefined,locale:Locale,documentId:string,field:string)=>
  required(value?.[locale],documentId,`${field}.${locale}`);

const optionalLocalized=(value:OptionalLocaleString|null|undefined,locale:Locale)=>value?.[locale]||null;

export function toProjects(raw:PROJECTS_QUERY_RESULT,locale:Locale):Project[]{
  return raw.map(item=>{
    const image=required(item.image,item.id,'image');
    return{
      id:item.id,
      name:required(item.name,item.id,'name'),
      url:required(item.url,item.id,'url'),
      filter:required(item.filter,item.id,'filter'),
      display:item.display??'cover',
      category:localized(item.category,locale,item.id,'category'),
      role:localized(item.role,locale,item.id,'role'),
      collaboration:optionalLocalized(item.collaboration,locale),
      image:{
        url:required(image.url,item.id,'image.asset'),
        width:required(image.width,item.id,'image.width'),
        height:required(image.height,item.id,'image.height'),
        alt:localized(image.alt,locale,item.id,'image.alt')
      },
      preview:required(item.preview,item.id,'preview')
    };
  });
}

export function toStack(raw:STACK_QUERY_RESULT,locale:Locale):StackGroup[]{
  return raw.map(group=>({
    id:group.id,
    label:localized(group.label,locale,group.id,'label'),
    title:localized(group.title,locale,group.id,'title'),
    technologies:required(group.technologies,group.id,'technologies').map(tech=>({
      id:tech.id,
      name:required(tech.name,tech.id,'name'),
      logo:required(tech.logo,tech.id,'logo'),
      note:optionalLocalized(tech.note,locale)
    }))
  }));
}

const fetchOptions={next:{revalidate:REVALIDATE_SECONDS,tags:['sanity']}};

export async function getProjects(locale:Locale):Promise<Project[]>{
  return toProjects(await client.fetch(PROJECTS_QUERY,{},fetchOptions),locale);
}

export async function getStack(locale:Locale):Promise<StackGroup[]>{
  return toStack(await client.fetch(STACK_QUERY,{},fetchOptions),locale);
}
