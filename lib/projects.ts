// The 15 projects supplied by David (sources in asset-sources.json). Order = priority on the page.
import type {Locale} from './i18n';

export type ProjectFilter='hospitality'|'business'|'digital';
export interface ProjectCopy{category:string;role:string;collaboration:string;alt:string}
export interface Project{
  name:string;
  url:string;
  filter:ProjectFilter;
  image:string;
  preview:string;
  screenshot:boolean;
  contain:boolean;
  fr:ProjectCopy;
  en:ProjectCopy;
}

export const projects:readonly Project[]=[
  {
    "name": "QuickMessage",
    "url": "https://quickmessage.ai",
    "filter": "digital",
    "image": "/assets/projects/quickmessage-site.webp",
    "preview": "/assets/previews/quickmessage.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Intelligence artificielle",
      "role": "Développement · R&D · Landing page",
      "collaboration": "En équipe avec des architectes IA",
      "alt": "Capture du site QuickMessage"
    },
    "en": {
      "category": "Artificial intelligence",
      "role": "Development · R&D · Landing page",
      "collaboration": "With AI architects",
      "alt": "Screenshot of the QuickMessage website"
    }
  },
  {
    "name": "QuickNumbers",
    "url": "https://quicknumbers.ai",
    "filter": "digital",
    "image": "/assets/projects/quicknumbers-site.webp",
    "preview": "/assets/previews/quicknumbers.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Automatisation",
      "role": "Gestion de projet · R&D · Landing page",
      "collaboration": "En équipe avec des architectes IA",
      "alt": "Capture du site QuickNumbers"
    },
    "en": {
      "category": "Automation",
      "role": "Project management · R&D · Landing page",
      "collaboration": "With AI architects",
      "alt": "Screenshot of the QuickNumbers website"
    }
  },
  {
    "name": "Hotey",
    "url": "https://hotey.ca",
    "filter": "business",
    "image": "/assets/projects/hotey-site.webp",
    "preview": "/assets/previews/hotey.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Marque & produits",
      "role": "E-commerce Shopify",
      "collaboration": "Design fourni",
      "alt": "Capture du site Hotey"
    },
    "en": {
      "category": "Brand & products",
      "role": "Shopify e-commerce",
      "collaboration": "Design provided",
      "alt": "Screenshot of the Hotey website"
    }
  },
  {
    "name": "Au Petit Chalet",
    "url": "https://aupetitchalet.com",
    "filter": "hospitality",
    "image": "/assets/projects/aupetitchalet-site.webp",
    "preview": "/assets/previews/chalet.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Brunch & restaurant",
      "role": "Développement en équipe",
      "collaboration": "Design fourni",
      "alt": "Capture du site Au Petit Chalet"
    },
    "en": {
      "category": "Brunch & restaurant",
      "role": "Team development",
      "collaboration": "Design provided",
      "alt": "Screenshot of the Au Petit Chalet website"
    }
  },
  {
    "name": "Import Rama",
    "url": "https://importrama.com",
    "filter": "business",
    "image": "/assets/projects/importrama-site.webp",
    "preview": "/assets/previews/importrama.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Importation & distribution",
      "role": "Design & développement",
      "collaboration": "",
      "alt": "Capture du site Import Rama"
    },
    "en": {
      "category": "Import & distribution",
      "role": "Design & development",
      "collaboration": "",
      "alt": "Screenshot of the Import Rama website"
    }
  },
  {
    "name": "Xpertise360",
    "url": "https://xpertise360.com",
    "filter": "digital",
    "image": "/assets/projects/xpertise360-site.webp",
    "preview": "/assets/previews/xpertise360.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Formation en ligne",
      "role": "E-commerce sur mesure · Stripe & Strapi",
      "collaboration": "Projet solo · Design fourni",
      "alt": "Capture du site Xpertise360"
    },
    "en": {
      "category": "Online training",
      "role": "Custom e-commerce · Stripe & Strapi",
      "collaboration": "Solo project · Design provided",
      "alt": "Screenshot of the Xpertise360 website"
    }
  },
  {
    "name": "Bossini",
    "url": "https://bossini.ca",
    "filter": "hospitality",
    "image": "/assets/projects/bossini-site.webp",
    "preview": "/assets/previews/bossini.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Restaurant italien",
      "role": "Design & développement",
      "collaboration": "En équipe avec un designer",
      "alt": "Capture du site Bossini"
    },
    "en": {
      "category": "Italian restaurant",
      "role": "Design & development",
      "collaboration": "With a designer",
      "alt": "Screenshot of the Bossini website"
    }
  },
  {
    "name": "Charlotte",
    "url": "https://barcharlotte.ca/",
    "filter": "hospitality",
    "image": "/assets/projects/barcharlotte-site.webp",
    "preview": "/assets/previews/charlotte.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Bar à cocktails",
      "role": "Design & développement",
      "collaboration": "En équipe · Guidelines de marque fournies",
      "alt": "Capture du site Charlotte"
    },
    "en": {
      "category": "Cocktail bar",
      "role": "Design & development",
      "collaboration": "Team project · Brand guidelines provided",
      "alt": "Screenshot of the Charlotte website"
    }
  },
  {
    "name": "Steak Avenue",
    "url": "https://steakavenue.com",
    "filter": "hospitality",
    "image": "/assets/projects/steakavenue-site.webp",
    "preview": "/assets/previews/steak.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Restaurant",
      "role": "Développement",
      "collaboration": "Design fourni",
      "alt": "Capture du site Steak Avenue"
    },
    "en": {
      "category": "Restaurant",
      "role": "Development",
      "collaboration": "Design provided",
      "alt": "Screenshot of the Steak Avenue website"
    }
  },
  {
    "name": "Groupe Limonade",
    "url": "https://groupelimonade.com",
    "filter": "business",
    "image": "/assets/projects/groupelimonade-site.webp",
    "preview": "/assets/previews/limonade.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Groupe de restauration",
      "role": "Design & développement",
      "collaboration": "",
      "alt": "Capture du site Groupe Limonade"
    },
    "en": {
      "category": "Restaurant group",
      "role": "Design & development",
      "collaboration": "",
      "alt": "Screenshot of the Groupe Limonade website"
    }
  },
  {
    "name": "Simon Laberge",
    "url": "https://simonlaberge.com",
    "filter": "business",
    "image": "/assets/projects/simonlaberge-site.webp",
    "preview": "/assets/previews/simonlaberge.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Immobilier",
      "role": "Développement · Intégration Centris",
      "collaboration": "",
      "alt": "Capture du site Simon Laberge"
    },
    "en": {
      "category": "Real estate",
      "role": "Development · Centris integration",
      "collaboration": "",
      "alt": "Screenshot of the Simon Laberge website"
    }
  },
  {
    "name": "Partenariat Fiscal",
    "url": "https://partenariatfiscal.ca",
    "filter": "business",
    "image": "/assets/projects/partenariatfiscal-site.webp",
    "preview": "/assets/previews/partenariatfiscal.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Services professionnels",
      "role": "Design & développement",
      "collaboration": "",
      "alt": "Capture du site Partenariat Fiscal"
    },
    "en": {
      "category": "Professional services",
      "role": "Design & development",
      "collaboration": "",
      "alt": "Screenshot of the Partenariat Fiscal website"
    }
  },
  {
    "name": "Le Savini",
    "url": "https://lesavini.ca",
    "filter": "hospitality",
    "image": "/assets/projects/lesavini-site.webp",
    "preview": "/assets/previews/savini.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Restaurant & bar italien",
      "role": "Design & développement",
      "collaboration": "",
      "alt": "Capture du site Le Savini"
    },
    "en": {
      "category": "Italian restaurant & bar",
      "role": "Design & development",
      "collaboration": "",
      "alt": "Screenshot of the Le Savini website"
    }
  },
  {
    "name": "Poulet Royal",
    "url": "https://pouletroyal.com",
    "filter": "hospitality",
    "image": "/assets/projects/pouletroyal-site.webp",
    "preview": "/assets/previews/royal.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Restauration",
      "role": "Développement",
      "collaboration": "Maquette fournie",
      "alt": "Capture du site Poulet Royal"
    },
    "en": {
      "category": "Food service",
      "role": "Development",
      "collaboration": "Mockup provided",
      "alt": "Screenshot of the Poulet Royal website"
    }
  },
  {
    "name": "Papa Sandwich",
    "url": "https://papasandwich.ca/",
    "filter": "hospitality",
    "image": "/assets/projects/papasandwich-site.webp",
    "preview": "/assets/previews/papasandwich.webm",
    "screenshot": true,
    "contain": false,
    "fr": {
      "category": "Sandwicherie",
      "role": "Développement",
      "collaboration": "Maquette fournie",
      "alt": "Capture du site Papa Sandwich"
    },
    "en": {
      "category": "Sandwich shop",
      "role": "Development",
      "collaboration": "Mockup provided",
      "alt": "Screenshot of the Papa Sandwich website"
    }
  }
];

export const projectCopy=(project:Project,locale:Locale):ProjectCopy=>project[locale];
