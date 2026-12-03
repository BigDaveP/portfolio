import {defineField,defineType} from 'sanity';

// Every visible string exists in both languages: French is served at /, English at /en.
const languages=[{id:'fr',title:'Français'},{id:'en',title:'English'}] as const;

export const localeString=defineType({
  name:'localeString',
  title:'Texte bilingue',
  type:'object',
  options:{columns:2},
  fields:languages.map(({id,title})=>defineField({name:id,title,type:'string',validation:rule=>rule.required()}))
});

export const optionalLocaleString=defineType({
  name:'optionalLocaleString',
  title:'Texte bilingue (facultatif)',
  type:'object',
  options:{columns:2},
  fields:languages.map(({id,title})=>defineField({name:id,title,type:'string'})),
  // Filled in one language means filled in both, so English never shows a gap.
  validation:rule=>rule.custom((value:{fr?:string;en?:string}|undefined)=>
    Boolean(value?.fr)===Boolean(value?.en)?true:'Remplir les deux langues, ou aucune.')
});
