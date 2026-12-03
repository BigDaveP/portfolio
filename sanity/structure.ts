import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list';
import type {StructureResolver} from 'sanity/structure';

// Projects and stack groups are ordered by drag and drop: the order here is the order on the page.
export const structure:StructureResolver=(S,context)=>
  S.list().title('Portfolio').items([
    orderableDocumentListDeskItem({type:'project',title:'Projets',S,context}),
    S.divider(),
    orderableDocumentListDeskItem({type:'stackGroup',title:'Stack — groupes',S,context}),
    S.documentTypeListItem('technology').title('Stack — technologies')
  ]);
