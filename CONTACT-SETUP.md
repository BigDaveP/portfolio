# Activer le formulaire

Le formulaire et les routes serveur sont livrés. L’envoi est volontairement désactivé tant que les quatre variables obligatoires ne sont pas configurées. Le lien courriel fonctionne immédiatement.

1. Créer un compte [Resend](https://resend.com), ajouter et vérifier un domaine que David contrôle avec les enregistrements DNS indiqués par Resend. Créer une clé API limitée à l’envoi pour ce domaine.
2. Créer un widget [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/) avec le domaine `davidpweb.ca`.
3. Configurer ces variables dans les variables du service Railway, jamais dans le code ni dans Git :

| Variable | Type | Valeur |
| --- | --- | --- |
| `RESEND_API_KEY` | Secret | Clé API Resend |
| `TURNSTILE_SECRET_KEY` | Secret | Clé secrète du widget Turnstile |
| `TURNSTILE_SITE_KEY` | Variable publique | Clé de site du widget |
| `CONTACT_FROM` | Variable | `David Pigeon <portfolio@votre-domaine-verifie>` avec une adresse du domaine vérifié |
| `CONTACT_ORIGIN` | Variable facultative | Origine HTTPS du portfolio, sans barre finale; sinon l’origine de la requête est utilisée |

4. Redéployer le service Railway pour appliquer les variables, puis envoyer un vrai message d’essai depuis le formulaire. Vérifier la réception dans `davidpigeon@hotmail.com` et la réponse vers l’expéditeur du message.

Ajouter `davidpweb.ca` (et le domaine Railway si besoin) aux domaines autorisés du widget Turnstile. Configurer `CONTACT_ORIGIN=https://davidpweb.ca`, sans barre finale. Le serveur de production lit les variables du service; `npm run dev` reste sans envoi réel sans ces variables.

Le serveur vérifie les champs, la taille du message, l’origine et le jeton Turnstile (hostname et action `contact`) avant d’appeler Resend. Le destinataire est fixé côté serveur; les secrets ne sont jamais retournés au navigateur. Les tests automatisés utilisent des réponses simulées et n’envoient aucun courriel réel.

Documentation : [Resend — Send email](https://resend.com/docs/api-reference/emails/send-email), [Turnstile — Validation serveur](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/).
