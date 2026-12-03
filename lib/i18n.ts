// Every visible string, in French (default, served at /) and English (served at /en).
// Copy rules live in PRODUCT.md: direct tone, no invented metrics, years or testimonials.

export const locales=['fr','en'] as const;
export type Locale=(typeof locales)[number];

export const localePath:Record<Locale,string>={fr:'/',en:'/en'};

const fr={
  meta:{
    title:'David Pigeon — Développeur web Fullstack',
    description:'David Pigeon, développeur web Fullstack. Design, développement et R&D, du commerce en ligne aux produits IA. Découvrez mes réalisations et mon stack.',
    ogDescription:'Du e-commerce aux produits IA. Découvrez mes projets, mon rôle et les technologies avec lesquelles je construis.',
    twitterDescription:'Du e-commerce aux produits IA. Mes projets, mon rôle et mon stack.',
    ogImageAlt:'David Pigeon, développeur web Fullstack : portrait sur fond bleu, nom et signature en cadre ouvert.',
    ogLocale:'fr_CA',
    jobTitle:'Développeur web Fullstack'
  },
  nav:{
    skip:'Aller au contenu',
    home:'David Pigeon, accueil',
    main:'Navigation principale',
    mobile:'Navigation mobile',
    about:'À propos',
    projects:'Projets',
    expertise:'Expertises',
    stack:'Stack',
    contact:'Me contacter',
    headerContact:'Parlons de votre projet',
    openMenu:'Ouvrir le menu',
    closeMenu:'Fermer le menu',
    switchShort:'EN',
    switchLong:'English',
    switchLabel:'English version'
  },
  hero:{
    label:'David Pigeon, développeur web Fullstack',
    portraitAlt:'Portrait de David Pigeon',
    side:'PORTFOLIO / FULLSTACK',
    role:'DÉVELOPPEUR WEB FULLSTACK',
    intro:['Sites, boutiques','et produits IA,','du design à la mise en ligne.'],
    discover:'Découvrir mes projets',
    note:['L’IMAGINATION','COMME POINT DE DÉPART.']
  },
  about:{
    meta:['Un peu de moi','Curieux par nature.'],
    title:['Du e-commerce','aux produits IA'],
    copy:[
      'Je suis David Pigeon, développeur web Fullstack. Je développe des sites, des boutiques et des produits numériques. Selon le projet, j’interviens en design, en développement, en R&D ou en gestion de projet.',
      'Je travaille seul ou avec des designers et des architectes IA. J’explore aussi de nouveaux outils pour simplifier le développement et améliorer la productivité de l’équipe.'
    ],
    stackLink:'Les technologies avec lesquelles je construis'
  },
  marquee:['CONCEVOIR','DÉVELOPPER','AUTOMATISER','EXPLORER'],
  projects:{
    meta:['Du concret, en ligne.','Mon rôle, projet par projet.'],
    title:['Quelques','réalisations'],
    lead:['Des univers différents.','La même exigence dans le code.'],
    hintHover:['Survolez une capture ou lancez un aperçu','pour explorer le site.'],
    hintTouch:['Touchez Aperçu sur une capture','pour explorer le site.'],
    kinds:'SITES WEB · E-COMMERCE · APPLICATIONS',
    filterLabel:'Filtrer les projets',
    filters:{all:'Tous les projets',hospitality:'Restauration',business:'Entreprises',digital:'Produits numériques'},
    count:'PROJETS',
    showAll:'Voir les {n} projets',
    showLess:'Réduire la sélection',
    more:'La sélection ne s’arrête pas ici. ',
    moreLink:'Contactez-moi pour découvrir d’autres réalisations',
    card:{open:'découvrir le site (nouvel onglet)',preview:'Voir l’aperçu de',previewLabel:'Aperçu',stop:'Arrêter l’aperçu de',stopLabel:'Arrêter',retry:'Réessayer',retryPreview:'Réessayer l’aperçu de',visit:'Visiter le site'}
  },
  expertise:{
    meta:['Ce que je fais','De bout en bout.'],
    title:['Une vision','d’ensemble.'],
    titleMuted:['Le souci','du détail.'],
    lead:'De l’interface aux données, des premiers tests à l’optimisation : je développe des expériences pensées dans leur ensemble.',
    services:[
      {title:'Développement Fullstack',text:'Construire le projet dans son ensemble : une interface intuitive, une logique métier solide et des données bien structurées.',tags:'FRONT-END / BACK-END / BASES DE DONNÉES'},
      {title:'E-commerce',text:'Choisir la bonne base pour chaque boutique : Shopify, Lightspeed, Medusa ou une solution sur mesure développée de zéro. Soigner le parcours d’achat et connecter les outils qui font tourner le commerce.',tags:'SHOPIFY / LIGHTSPEED / MEDUSA / FROM SCRATCH'},
      {title:'Automatisation',text:'Connecter les outils et automatiser les tâches répétitives pour libérer du temps et aider les équipes à se concentrer sur l’essentiel.',tags:'WORKFLOWS / API / PRODUCTIVITÉ'},
      {title:'SEO',text:'Soigner les fondations techniques du référencement : structure des pages, performance et contenu accessible aux moteurs de recherche.',tags:'STRUCTURE / PERFORMANCE / VISIBILITÉ'},
      {title:'Sécurité',text:'Intégrer les bonnes pratiques de sécurité au développement, de la validation des données à la gestion des accès.',tags:'VALIDATION / ACCÈS / BONNES PRATIQUES'},
      {title:'Assurance qualité',text:'Tester les parcours, repérer les cas limites et vérifier le comportement sur différents écrans pour livrer avec confiance.',tags:'QA / TESTS / RESPONSIVE'}
    ]
  },
  stack:{
    meta:['Mes outils au quotidien','Toujours en exploration.'],
    title:['Le bon outil.','Pour la bonne idée'],
    lead:'Je m’adapte aux langages et aux frameworks de chaque projet, y compris à un environnement technique déjà en place. Voici les outils avec lesquels je travaille.',
    groups:{
      languages:['LANGAGES','Les fondations.'],
      frontend:['FRONT-END','L’expérience.'],
      cms:['CMS','Le contenu.'],
      commerce:['E-COMMERCE','La vente.'],
      backend:['BACK-END','Le moteur.'],
      sql:['BASES DE DONNÉES SQL','La structure.'],
      nosql:['NOSQL & CACHE','La souplesse.'],
      monorepo:['MONOREPOS','L’organisation.']
    },
    badges:{daily:'Au quotidien',main:'Principal',headless:'Headless',nosql:'NoSQL',cache:'Cache',workspaces:'Workspaces'}
  },
  philosophy:{
    kicker:'CE QUI ME FAIT AVANCER',
    quote:['La limite repose seulement','sur ','l’imagination.'],
    bottom:['La curiosité comme point de départ.','Le progrès collectif comme résultat.']
  },
  contact:{
    meta:['Et maintenant ?','Construisons la suite.'],
    title:['Une idée en tête','Parlons-en'],
    orb:['FAISONS','CONNAISSANCE'],
    newTab:'(nouvel onglet)',
    heading:['Un projet, une collaboration','ou une nouvelle opportunité ?'],
    text:'Parlez-moi de ce que vous avez en tête. Je serais heureux d’en discuter avec vous.',
    privacy:'Votre message sert uniquement à vous répondre.',
    name:'Votre nom',
    email:'Votre courriel',
    message:'Votre message',
    placeholder:'Le projet, l’idée ou le défi que vous aimeriez partager…',
    website:'Site web',
    send:'Envoyer le message',
    status:{sending:'Envoi en cours…',inProgress:'Votre message est en cours d’envoi.',verify:'Veuillez terminer la vérification anti-spam.',failed:'L’envoi a échoué. Réessayez ou écrivez-moi par courriel.',timeout:'L’envoi n’a pas pu être confirmé. Réessayez ou écrivez-moi par courriel.',offline:'La connexion a été interrompue. Votre message est conservé; réessayez.',scriptError:'La vérification anti-spam ne peut pas se charger. Rechargez la page ou écrivez-moi par courriel.',canSend:'Vous pouvez envoyer votre message.',expired:'La vérification a expiré. Veuillez la renouveler.',verifyFailed:'La vérification a échoué. Rechargez la page ou écrivez-moi par courriel.',start:'Terminez la vérification anti-spam pour envoyer votre message.',unavailable:'La vérification est indisponible. Écrivez-moi par courriel.'},
    footer:['DÉVELOPPÉ AVEC CURIOSITÉ.','RETOUR EN HAUT']
  }
};

export type Dictionary=typeof fr;

const en:Dictionary={
  meta:{
    title:'David Pigeon — Full-stack web developer',
    description:'David Pigeon, full-stack web developer. Design, development and R&D, from e-commerce to AI products. Explore my work and my stack.',
    ogDescription:'From e-commerce to AI products. See my projects, my role on each one and the technologies I build with.',
    twitterDescription:'From e-commerce to AI products. My projects, my role and my stack.',
    ogImageAlt:'David Pigeon, full-stack web developer: portrait on a blue background, name and open-frame signature.',
    ogLocale:'en_CA',
    jobTitle:'Full-stack web developer'
  },
  nav:{
    skip:'Skip to content',
    home:'David Pigeon, home',
    main:'Main navigation',
    mobile:'Mobile navigation',
    about:'About',
    projects:'Projects',
    expertise:'Expertise',
    stack:'Stack',
    contact:'Contact me',
    headerContact:'Let’s talk about your project',
    openMenu:'Open the menu',
    closeMenu:'Close the menu',
    switchShort:'FR',
    switchLong:'Français',
    switchLabel:'Version française'
  },
  hero:{
    label:'David Pigeon, full-stack web developer',
    portraitAlt:'Portrait of David Pigeon',
    side:'PORTFOLIO / FULL-STACK',
    role:'FULL-STACK WEB DEVELOPER',
    intro:['Websites, online stores','and AI products,','from design to launch.'],
    discover:'See my projects',
    note:['IMAGINATION','AS THE STARTING POINT.']
  },
  about:{
    meta:['A bit about me','Curious by nature.'],
    title:['From e-commerce','to AI products'],
    copy:[
      'I’m David Pigeon, a full-stack web developer. I build websites, online stores and digital products. Depending on the project, I work on design, development, R&D or project management.',
      'I work solo or with designers and AI architects. I also explore new tools that simplify development and make the whole team more productive.'
    ],
    stackLink:'The technologies I build with'
  },
  marquee:['DESIGN','BUILD','AUTOMATE','EXPLORE'],
  projects:{
    meta:['Real work, live online.','My role, project by project.'],
    title:['Selected','work'],
    lead:['Different worlds.','The same standard in the code.'],
    hintHover:['Hover over a screenshot or play a preview','to explore the site.'],
    hintTouch:['Tap Preview on a screenshot','to explore the site.'],
    kinds:'WEBSITES · E-COMMERCE · APPLICATIONS',
    filterLabel:'Filter projects',
    filters:{all:'All projects',hospitality:'Restaurants',business:'Businesses',digital:'Digital products'},
    count:'PROJECTS',
    showAll:'See all {n} projects',
    showLess:'Show fewer projects',
    more:'There’s more than this selection. ',
    moreLink:'Contact me to see other projects',
    card:{open:'visit the site (new tab)',preview:'Play the preview of',previewLabel:'Preview',stop:'Stop the preview of',stopLabel:'Stop',retry:'Retry',retryPreview:'Retry the preview of',visit:'Visit the site'}
  },
  expertise:{
    meta:['What I do','End to end.'],
    title:['The big','picture.'],
    titleMuted:['The small','details.'],
    lead:'From interface to data, from the first tests to optimization: I build experiences designed as a whole.',
    services:[
      {title:'Full-stack development',text:'Building the whole project: an intuitive interface, solid business logic and well-structured data.',tags:'FRONT END / BACK END / DATABASES'},
      {title:'E-commerce',text:'Choosing the right foundation for each store: Shopify, Lightspeed, Medusa or a custom solution built from scratch. Polishing the checkout journey and connecting the tools that run the business.',tags:'SHOPIFY / LIGHTSPEED / MEDUSA / FROM SCRATCH'},
      {title:'Automation',text:'Connecting tools and automating repetitive tasks to free up time and let teams focus on what matters.',tags:'WORKFLOWS / API / PRODUCTIVITY'},
      {title:'SEO',text:'Getting the technical foundations of SEO right: page structure, performance and content that search engines can read.',tags:'STRUCTURE / PERFORMANCE / VISIBILITY'},
      {title:'Security',text:'Building security best practices into development, from data validation to access management.',tags:'VALIDATION / ACCESS / BEST PRACTICES'},
      {title:'Quality assurance',text:'Testing user journeys, finding edge cases and checking behaviour on different screens to ship with confidence.',tags:'QA / TESTS / RESPONSIVE'}
    ]
  },
  stack:{
    meta:['My everyday tools','Always exploring.'],
    title:['The right tool.','For the right idea'],
    lead:'I adapt to the languages and frameworks of each project, including a technical environment that is already in place. These are the tools I work with.',
    groups:{
      languages:['LANGUAGES','Foundations.'],
      frontend:['FRONT-END','The experience.'],
      cms:['CMS','Content.'],
      commerce:['E-COMMERCE','Commerce.'],
      backend:['BACK-END','The engine.'],
      sql:['SQL DATABASES','Structure.'],
      nosql:['NOSQL & CACHE','Flexibility.'],
      monorepo:['MONOREPOS','Organization.']
    },
    badges:{daily:'Daily',main:'Main',headless:'Headless',nosql:'NoSQL',cache:'Cache',workspaces:'Workspaces'}
  },
  philosophy:{
    kicker:'WHAT DRIVES ME',
    quote:['The only limit','is ','imagination.'],
    bottom:['Curiosity as the starting point.','Shared progress as the result.']
  },
  contact:{
    meta:['What’s next?','Let’s build it.'],
    title:['Got an idea in mind','Let’s talk'],
    orb:['LET’S','MEET'],
    newTab:'(new tab)',
    heading:['A project, a collaboration','or a new opportunity?'],
    text:'Tell me what you have in mind. I’d be glad to talk it through with you.',
    privacy:'Your message is only used to reply to you.',
    name:'Your name',
    email:'Your email',
    message:'Your message',
    placeholder:'The project, idea or challenge you’d like to share…',
    website:'Website',
    send:'Send the message',
    status:{sending:'Sending…',inProgress:'Your message is being sent.',verify:'Please complete the spam check.',failed:'Sending failed. Try again or email me.',timeout:'Sending could not be confirmed. Try again or email me.',offline:'The connection dropped. Your message is still here; try again.',scriptError:'The spam check cannot load. Reload the page or email me.',canSend:'You can send your message.',expired:'The check expired. Please renew it.',verifyFailed:'The check failed. Reload the page or email me.',start:'Complete the spam check to send your message.',unavailable:'The check is unavailable. Please email me.'},
    footer:['BUILT WITH CURIOSITY.','BACK TO TOP']
  }
};

export const dictionaries:Record<Locale,Dictionary>={fr,en};
export const getDictionary=(locale:Locale):Dictionary=>dictionaries[locale];
