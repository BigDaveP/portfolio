import {orderRankField,orderRankOrdering} from '@sanity/orderable-document-list';
import {defineArrayMember,defineField,defineType} from 'sanity';

export const stackGroup=defineType({
  name:'stackGroup',
  title:'Groupe du stack',
  type:'document',
  orderings:[orderRankOrdering],
  fields:[
    orderRankField({type:'stackGroup'}),
    defineField({name:'label',title:'Étiquette',type:'localeString',description:'En majuscules, par exemple « FRONT-END ».'}),
    defineField({name:'title',title:'Titre',type:'localeString',description:'Par exemple « L’expérience. »'}),
    defineField({
      name:'technologies',title:'Technologies (dans l’ordre)',type:'array',
      of:[defineArrayMember({type:'reference',to:[{type:'technology'}]})],
      validation:rule=>rule.required().min(1).unique()
    })
  ],
  preview:{
    select:{title:'title.fr',subtitle:'label.fr'}
  }
});
