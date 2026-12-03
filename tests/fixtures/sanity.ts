import type {PROJECTS_QUERY_RESULT,STACK_QUERY_RESULT} from '@/sanity/types';

const both=(fr:string,en:string)=>({_type:'localeString' as const,fr,en});

export const rawProjects:PROJECTS_QUERY_RESULT=[
  {
    id:'project-quickmessage',name:'QuickMessage',url:'https://quickmessage.ai',filter:'digital',display:'screenshot',
    category:both('Intelligence artificielle','Artificial intelligence'),
    role:both('Développement · R&D · Landing page','Development · R&D · Landing page'),
    collaboration:{_type:'optionalLocaleString',fr:'En équipe avec des architectes IA',en:'With AI architects'},
    image:{alt:both('Capture du site QuickMessage','Screenshot of the QuickMessage website'),url:'https://cdn.sanity.io/images/bkrkitxt/production/a-1440x810.webp',width:1440,height:810},
    preview:'https://cdn.sanity.io/files/bkrkitxt/production/a.webm'
  },
  {
    id:'project-hotey',name:'Hotey',url:'https://hotey.ca',filter:'business',display:null,
    category:both('Marque & produits','Brand & products'),
    role:both('E-commerce Shopify','Shopify e-commerce'),
    collaboration:null,
    image:{alt:both('Capture du site Hotey','Screenshot of the Hotey website'),url:'https://cdn.sanity.io/images/bkrkitxt/production/b-1440x810.webp',width:1440,height:810},
    preview:'https://cdn.sanity.io/files/bkrkitxt/production/b.webm'
  }
];

export const rawStack:STACK_QUERY_RESULT=[
  {
    id:'stackGroup-frontend',label:both('FRONT-END','FRONT-END'),title:both('L’expérience.','The experience.'),
    technologies:[
      {id:'technology-next-js',name:'Next.js',logo:'https://cdn.sanity.io/images/bkrkitxt/production/n-46x46.svg',note:{_type:'optionalLocaleString',fr:'Principal',en:'Main'}},
      {id:'technology-tailwind-css',name:'Tailwind CSS',logo:'https://cdn.sanity.io/images/bkrkitxt/production/t-46x46.svg',note:null}
    ]
  }
];
