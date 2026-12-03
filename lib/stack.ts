import type {Dictionary} from './i18n';

type GroupKey=keyof Dictionary['stack']['groups'];
type BadgeKey=keyof Dictionary['stack']['badges'];

export interface Tech{name:string;logo:string;badge?:BadgeKey}
export interface StackGroup{key:GroupKey;items:Tech[]}

// Real logos only (Devicon and official marks, recorded in asset-sources.json).
export const stack:StackGroup[]=[
  {key:'languages',items:[
    {name:'TypeScript',logo:'typescript',badge:'daily'},
    {name:'JavaScript',logo:'javascript'}
  ]},
  {key:'frontend',items:[
    {name:'Next.js',logo:'nextjs',badge:'main'},
    {name:'React.js',logo:'react',badge:'daily'},
    {name:'Tailwind CSS',logo:'tailwindcss'},
    {name:'Angular',logo:'angular'},
    {name:'Vue.js',logo:'vuejs'}
  ]},
  {key:'cms',items:[
    {name:'Strapi',logo:'strapi'},
    {name:'Payload',logo:'payloadcms'},
    {name:'Sanity',logo:'sanity'},
    {name:'Directus',logo:'directus'},
    {name:'WordPress',logo:'wordpress'}
  ]},
  {key:'commerce',items:[
    {name:'Shopify',logo:'shopify',badge:'headless'},
    {name:'Hydrogen',logo:'hydrogen'},
    {name:'Lightspeed',logo:'lightspeed'}
  ]},
  {key:'backend',items:[
    {name:'NestJS',logo:'nestjs'},
    {name:'Node.js',logo:'nodejs'},
    {name:'Go',logo:'go'}
  ]},
  {key:'sql',items:[
    {name:'PostgreSQL',logo:'postgresql'},
    {name:'MySQL',logo:'mysql'},
    {name:'MariaDB',logo:'mariadb'}
  ]},
  {key:'nosql',items:[
    {name:'MongoDB',logo:'mongodb',badge:'nosql'},
    {name:'Redis',logo:'redis',badge:'cache'}
  ]},
  {key:'monorepo',items:[
    {name:'Turborepo',logo:'turborepo'},
    {name:'pnpm',logo:'pnpm',badge:'workspaces'},
    {name:'Nx',logo:'nx'}
  ]}
];
