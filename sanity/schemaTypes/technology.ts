import {defineField,defineType} from 'sanity';

export const technology=defineType({
  name:'technology',
  title:'Technologie',
  type:'document',
  fields:[
    defineField({name:'name',title:'Nom',type:'string',validation:rule=>rule.required()}),
    defineField({
      name:'logo',title:'Logo officiel',type:'image',options:{accept:'image/svg+xml'},
      description:'Le vrai logo, en SVG (Devicon ou marque officielle).',validation:rule=>rule.required()
    }),
    defineField({
      name:'note',title:'Mention',type:'optionalLocaleString',
      description:'Facultatif, par exemple « Principal » ou « Au quotidien ». Pas de niveaux, d’années ni de pourcentages.'
    })
  ],
  preview:{select:{title:'name',subtitle:'note.fr',media:'logo'}}
});
