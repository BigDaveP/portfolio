import {orderRankField,orderRankOrdering} from '@sanity/orderable-document-list';
import {defineField,defineType} from 'sanity';

export const PROJECT_FILTERS=[
  {title:'Restauration',value:'hospitality'},
  {title:'Entreprises',value:'business'},
  {title:'Produits numériques',value:'digital'}
] as const;

export const PROJECT_DISPLAYS=[
  {title:'Image pleine (recadrée)',value:'cover'},
  {title:'Capture de site (entière, bordée)',value:'screenshot'},
  {title:'Logo ou visuel centré',value:'contain'}
] as const;

export const project=defineType({
  name:'project',
  title:'Projet',
  type:'document',
  orderings:[orderRankOrdering],
  groups:[{name:'content',title:'Contenu',default:true},{name:'media',title:'Médias'}],
  fields:[
    orderRankField({type:'project'}),
    defineField({name:'name',title:'Nom',type:'string',group:'content',validation:rule=>rule.required().max(60)}),
    defineField({name:'url',title:'Site',type:'url',group:'content',validation:rule=>rule.required().uri({scheme:['https']})}),
    defineField({
      name:'filter',title:'Filtre',type:'string',group:'content',
      options:{list:[...PROJECT_FILTERS],layout:'radio'},validation:rule=>rule.required()
    }),
    defineField({name:'category',title:'Catégorie',type:'localeString',group:'content'}),
    defineField({name:'role',title:'Rôle de David',type:'localeString',group:'content',description:'Ce que David a fait, par exemple « Développement · R&D · Landing page ».'}),
    defineField({name:'collaboration',title:'Collaboration',type:'optionalLocaleString',group:'content',description:'Avec qui, ou ce qui a été fourni (design, maquette).'}),
    defineField({
      name:'image',title:'Capture',type:'image',group:'media',options:{hotspot:true},
      fields:[defineField({name:'alt',title:'Texte alternatif',type:'localeString'})],
      validation:rule=>rule.required()
    }),
    defineField({
      name:'display',title:'Affichage de la capture',type:'string',group:'media',
      options:{list:[...PROJECT_DISPLAYS],layout:'radio'},initialValue:'cover',validation:rule=>rule.required()
    }),
    defineField({
      name:'preview',title:'Aperçu vidéo (WebM muet)',type:'file',group:'media',
      options:{accept:'video/webm'},validation:rule=>rule.required()
    })
  ],
  preview:{
    select:{title:'name',subtitle:'category.fr',media:'image'}
  }
});
