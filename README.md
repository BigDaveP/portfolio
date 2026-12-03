# Portfolio — David Pigeon

Portfolio bilingue (français sur `/`, anglais sur `/en`) : projets, expertises, stack et contact.

[Voir le portfolio](https://davidpweb.ca/)

Construit avec Next.js 16 (App Router), React 19 et TypeScript. Les projets et le stack sont gérés dans [Sanity](https://www.sanity.io/), avec le Studio intégré au site sur `/studio`. Les deux pages sont générées statiquement puis régénérées en arrière-plan (ISR, 60 s) : une modification publiée dans le Studio apparaît en ligne en environ une minute. Seules les routes du formulaire (`/api/contact`, `/api/contact-config`) s’exécutent à chaque requête.

## Démarrer

Prérequis : Node.js 24 (déclaré dans `package.json`).

```sh
npm ci
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000). Le contenu est lu depuis le dataset public de Sanity : aucun jeton n’est nécessaire. L’envoi du formulaire reste désactivé sans configuration des services.

## Vérifications

```sh
npm test
npm run typecheck
npm run build
```

Les tests (Vitest) couvrent le formulaire sans envoi réel, la parité des textes français et anglais, la conversion des documents Sanity (langue, champs obligatoires, images), les métadonnées et le JSON-LD. `CHECK_SANITY=1 npm test` vérifie en plus le dataset réel.

## Performance et référencement

- **Core Web Vitals** : pages statiques, CSS intégré au HTML (aucune requête bloquante), polices auto-hébergées en WOFF2 réduites au latin et préchargées, portrait du hero préchargé en WebP via `next/image`, captures des projets servies par le CDN de Sanity à la largeur affichée et en chargement différé. L’animation d’ouverture n’utilise que `transform`, `opacity` et `clip-path` : aucun décalage de mise en page.
- **Open Graph et X/Twitter** : titre, description et image JPEG 1200 × 630 par langue, type `profile`.
- **JSON-LD** (schema.org) : `Person` (avec GitHub et LinkedIn), `WebSite`, `ProfilePage` et la liste des 15 projets en `CreativeWork`.
- **Indexation** : URL canonique, `hreflang` fr-CA / en-CA / x-default, `sitemap.xml`, `robots.txt`, manifeste et icône.
- **Sécurité** : en-têtes `nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` et HSTS dans `next.config.ts`.

Les URL absolues (canonique, Open Graph, JSON-LD, sitemap) sont fixées au build à partir de `SITE_URL`, sinon du domaine public Railway (`RAILWAY_PUBLIC_DOMAIN`), sinon de `localhost`.

## Déployer sur Railway

Railway détecte Next.js avec Railpack, à la racine du dépôt :

- Build : `npm run build`
- Démarrage : `npm start` (écoute la variable `PORT` fournie par Railway)

Variables du service :

| Variable | Rôle |
| --- | --- |
| `SITE_URL` | Domaine public, par exemple `https://davidpweb.ca`; à mettre à jour lors d’un changement de domaine, puis redéployer |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | Facultatives : `bkrkitxt` et `production` par défaut |
| Variables du formulaire | Voir [CONTACT-SETUP.md](CONTACT-SETUP.md) |

## Structure

| Chemin | Contenu |
| --- | --- |
| `app/(fr)/`, `app/(en)/en/` | Pages française et anglaise, chacune avec sa balise `<html lang>` |
| `app/global-not-found.tsx` | Page introuvable, bilingue |
| `app/api/` | Routes du formulaire (Turnstile puis Resend) |
| `app/sitemap.ts`, `robots.ts`, `manifest.ts`, `icon.svg` | Fichiers d’indexation et icône |
| `app/styles.css` | Styles responsive et animations |
| `app/fonts/` | Space Grotesk et IBM Plex Mono en WOFF2 |
| `components/` | Sections de la page; les composants interactifs sont marqués `use client` |
| `lib/i18n.ts` | Tous les textes, en français et en anglais |
| `app/(studio)/studio/` | Sanity Studio intégré |
| `sanity/schemaTypes/` | Schémas : projet, technologie, groupe du stack, textes bilingues |
| `sanity/queries.ts` | Requêtes GROQ |
| `sanity/types.ts` | Types générés (`npm run typegen`) |
| `lib/content.ts` | Lecture de Sanity et conversion vers une seule langue |
| `lib/seo.ts` | Métadonnées et JSON-LD |
| `lib/contact.ts` | Validation, Turnstile et envoi via Resend |
| `lib/motion.ts` | Transitions des sections au défilement |
| `public/assets/` | Portrait et image de partage |
| `public/og-preview.html` | Composition source de l’image de partage (non indexée) |
| `tests/` | Tests Vitest |

## Contenu dans Sanity

- **Studio** : `/studio`, accessible avec un compte membre du projet Sanity. Au premier accès depuis un nouveau domaine, ajouter l’origine dans sanity.io/manage → API → CORS origins (avec identifiants).
- **Champs bilingues** : chaque texte a une version française et anglaise; un document publié sans un champ obligatoire fait échouer le build plutôt que d’afficher un trou.
- **Après un changement de schéma** : `npm run typegen` régénère `sanity/schema.json` et `sanity/types.ts`.

## Formulaire de contact

Le code Resend et Turnstile est intégré, mais les comptes et clés restent à configurer. Le formulaire reste masqué tant que les quatre variables ne sont pas présentes; le lien courriel fonctionne déjà. Suivre [CONTACT-SETUP.md](CONTACT-SETUP.md). Ne jamais ajouter de clés dans Git.

## Contenu et médias

Les quinze projets sont rendus dans le HTML (visibles sans JavaScript et par les moteurs de recherche). Six sont affichés au départ; le bouton dévoile les autres. Le filtre choisi est conservé dans l’URL (`?filter=hospitality`, `business` ou `digital`).

L’ordre des projets et des groupes du stack se règle par glisser-déposer dans le Studio. Chaque projet a une capture et une visite vidéo muette. Les vidéos se chargent uniquement au survol ou via le bouton Aperçu; une seule joue à la fois, et la lecture s’arrête hors écran.

Les accordéons restent natifs sans JavaScript. Les transitions des sections se jouent une fois, sans bloquer le défilement; la préférence de réduction des animations est respectée.

La provenance d’origine des médias et logos, aujourd’hui hébergés dans Sanity, est décrite dans [asset-sources.json](asset-sources.json). [PRODUCT.md](PRODUCT.md) conserve le contexte éditorial.

### Régénérer l’image de partage

Ouvrir `public/og-preview.html` avec les polices et le portrait chargés, capturer le rectangle `(0, 0)` de `1200 × 630`, puis enregistrer en JPEG dans `public/assets/og-david-pigeon.jpg`.
