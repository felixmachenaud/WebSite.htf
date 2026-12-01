# DECISIONS

Journal des décisions techniques et produit importantes. Modifications triviales non consignées.

Format : **date** — **décision** — raison — alternatives — conséquences

---

## 2026-09-30 — Mini-CMS maison (Blob JSON) plutôt que Sanity / Payload

**Décision** : Contenu éditable via `SiteContent` + Vercel Blob + interface `/admin`.

**Raison** : Besoin léger (textes institutionnels), coût/complexité Sanity disproportionné pour ce client.

**Alternatives abandonnées** : Sanity (documenté initialement dans `docs/CMS-RESULTATS.md`), Payload.

**Conséquences** : Pas d'upload médias ; couleurs du graphique bac restent dans `data/resultats.ts` ; pages juridiques hors éditeur.

---

## 2026-09-30 — Montée Next.js 14 → 16.3.7

**Décision** : Corriger les CVE critiques sur Next en montant sur la branche 16 stable.

**Raison** : `npm audit` et avis de sécurité sur App Router.

**Alternatives abandonnées** : Patch minimal 14.x (correctifs incomplets).

**Conséquences** : `params` async dans les routes dynamiques ; React 18 conservé ; `turbopack.root` fixé (PH-01).

---

## 2026-09-30 — Auth admin : scrypt + cookie HMAC + Redis

**Décision** : Mot de passe stocké en hash scrypt (`ADMIN_PASSWORD_HASH`), sessions dans Upstash Redis, pepper `AUTH_SECRET`.

**Raison** : Pas de credentials en clair ; sessions invalidables au logout.

**Alternatives abandonnées** : Mot de passe en variable d'env simple ; JWT stateless seul.

**Conséquences** : Sans Redis + secrets, `/admin` affiche « non configurée » et login 503 en prod.

---

## 2026-09-30 — Retrait des photos d'élèves (Rome, Montmartre)

**Décision** : Supprimer les fichiers image et ne servir que le texte des articles concernés.

**Raison** : Aucune trace de consentement dans le dépôt.

**Alternatives abandonnées** : Conserver les images en attendant validation.

**Conséquences** : SEC-07 FIXED ; ne pas réintroduire sans accord écrit de l'établissement.

---

## 2026-09-30 — Suppression du faux formulaire footer

**Décision** : Retirer le formulaire newsletter/contact du footer.

**Raison** : `onSubmit` annulait l'envoi ; mention d'une politique inexistante.

**Alternatives abandonnées** : Brancher un service email (Resend, etc.) immédiatement.

**Conséquences** : Texte « inscription bientôt disponible » ; pas de messagerie intégrée au site.

---

## 2026-12-01 — Plans Google Maps affichés d'office

**Décision** : Les deux plans de « Informations pratiques » (collège, lycée) sont des iframes Google Maps chargées sans clic préalable. Remplace la partie « carte au clic » de la décision du 2026-09-30.

**Raison** : Demande explicite du client : un vrai plan visible directement.

**Alternatives abandonnées** : Bouton « Afficher la carte » avant chargement (conforme, jugé moins lisible).

**Conséquences** : Google reçoit l'IP des visiteurs de la page sans consentement préalable ; page Confidentialité mise à jour ; risque RGPD suivi en SEC-18.

---

## 2026-09-30 — Contact : mailto + Calendly, carte Google au clic

**Décision** : Pas d'iframe Maps par défaut ; chargement carte après action utilisateur. Calendly en lien externe.

**Raison** : Réduire chargement tiers et surface RGPD/CSP.

**Alternatives abandonnées** : Carte embarquée d'emblée ; formulaire contact natif.

**Conséquences** : URL Calendly et compte Gmail à confirmer par l'établissement (SEC-06, SEC-08).

---

## 2026-09-30 — Pages juridiques hors CMS

**Décision** : `mentions-legales` et `confidentialite` en texte statique dans `app/`, relu par l'établissement.

**Raison** : Contenu juridique sensible ; ne doit pas être modifiable via le même panneau que le marketing.

**Alternatives abandonnées** : Onglet admin dédié juridique.

**Conséquences** : Mise à jour légale = commit code après validation école.

---

## 2026-09-30 — Merge par vagues séquentielles (0 → 1 → 2 → 3)

**Décision** : Merger `vague-0`, puis `vague-1`, puis `vague-2` sur `main` ; vague 3 séparée ; stash landing après merges.

**Raison** : Chaque vague = 1 commit empilé ; merge désordonné multiplie conflits et rollback.

**Alternatives abandonnées** : Merge unique des quatre branches.

**Conséquences** : Plan d'exécution phases A–D dans `CURRENT_STATE.md`.

---

## 2026-09-30 — Pas de route d'upload

**Décision** : Aucune API upload médias dans les vagues 0–2.

**Raison** : Hors besoin immédiat ; surface d'attaque et gouvernance des images élèves.

**Alternatives abandonnées** : Upload Vercel Blob depuis l'admin.

**Conséquences** : CMS-04 OPEN ; images changées par commit ou process manuel agence.

---

## 2026-10-06 — Fichiers sources de vérité agent (PROJECT_CONTEXT, DECISIONS, CURRENT_STATE, AGENTS)

**Décision** : Créer et maintenir quatre fichiers racine + conserver `PROJECT_HEALTH.md` pour les anomalies.

**Raison** : Séparer contexte stable, décisions, état courant et règles agent ; éviter de tout mélanger dans le chat.

**Alternatives abandonnées** : Issues GitHub uniquement ; tout dans PROJECT_HEALTH.

**Conséquences** : Agents lisent l'ensemble avant toute tâche ; phases opérationnelles dans `CURRENT_STATE.md`.

---

## 2026-10-06 — Standards engineering, sécurité et SEO

**Décision** : Checklist engineering + politiques sécurité et SEO complètes dans `docs/standards/` ; règles Cursor `alwaysApply` dans `.cursor/rules/`.

**Raison** : Mémoire projet permanente ; sécurité et SEO influencent chaque modification, pas seulement les audits finaux.

**Alternatives abandonnées** : Tout mettre dans `AGENTS.md` (trop long pour le contexte agent) ; règles uniquement en chat.

**Conséquences** : `.mdc` = rappel + résumé injecté à chaque session ; documents complets lus via outil Read quand la tâche l'exige.

---

## 2026-10-06 — Retrait de Calendly

**Décision** : Supprimer Calendly du site (contact, CMS, confidentialité). Contact par téléphone et courriel uniquement.

**Raison** : Non nécessaire pour l'établissement ; simplifie RGPD et surface tiers.

**Alternatives abandonnées** : Conserver le lien en attente de confirmation école.

**Conséquences** : SEC-06 clôturable ; champs `calendly*` retirés de `site-content` et `ecole-pending`.

---

## 2026-10-13 — Hébergement ambivalent OVH (domaine) / Vercel ou OVH (app)

**Décision** : Un seul codebase ; domaine DNS chez OVH ; application déployable sur Vercel (actuel) ou VPS OVH plus tard ; CMS Blob + Upstash restent utilisables depuis les deux ; mentions légales via `SITE_HOSTING` (`pending` | `vercel` | `ovh`).

**Raison** : Négociation en cours avec les décideurs ; éviter de figer Vercel dans le juridique avant choix final.

**Alternatives abandonnées** : Deux dépôts ou branche séparée OVH/Vercel.

**Conséquences** : `lib/site-hosting.ts`, `docs/DEPLOYMENT-HOSTING.md` ; pas de migration Blob tant que Vercel Blob convient depuis OVH.

---

## 2026-10-13 — CI lint, typecheck, build et smoke public

**Décision** : Workflow GitHub Actions (`.github/workflows/ci.yml`) sur `main` et les pull requests. `next lint` est remplacé par ESLint 9 (config plate) ; script `typecheck` (`tsc --noEmit`). Après le build, smoke public existant (`scripts/phase-a-smoke.mjs --public-only`) contre `next start`. Node 20. Aucun secret dans le workflow.

**Raison** : CODE-01 et CODE-02. La production est déjà en ligne, sans garde automatique sur les déploiements.

**Alternatives abandonnées** : Playwright ; backend contact ou newsletter ; branchement Sanity.

**Conséquences** : Les règles React Compiler `react-hooks/refs`, `set-state-in-effect` et `immutability` sont coupées sur `ScrollHijackLanding.tsx` et `components/scroll/**` (CODE-03, CODE-04). Les avertissements `no-img-element` ne bloquent pas la CI (ARCH-02). Le smoke admin reste local ou Preview. CODE-02 passe à `[FIXED]` seulement après un run GitHub vert.

---

## 2026-10-14 — picomatch figé pour que `npm ci` passe sur Ubuntu

**Décision** : `overrides` npm : `picomatch@2` = 2.3.2 et `picomatch@4` = 4.0.7. Aucun autre paquet n'est monté. Pas de `npm audit fix`.

**Raison** : Le run GitHub du 13 oct. échoue en 13 secondes. npm 10.8.2 (Node 20, Ubuntu) refuse le lockfile : `picomatch@2.3.1` ne satisfait pas `picomatch@4.0.7`, et `picomatch@2.3.2` manque. Ce sont des correctifs de ligne déjà couverts par les plages existantes. Le même `npm ci` passait sur macOS.

**Alternatives abandonnées** : `npm audit fix` ; supprimer le lockfile et tout réinstaller ; changer Node dans la CI.

**Conséquences** : Les outils qui veulent picomatch 2 (micromatch, anymatch, readdirp) gardent la branche 2. Ceux qui veulent la branche 4 (tinyglobby) reçoivent 4.0.7. SEC-11 reste ouvert : d'autres avis hauts de dev ne sont pas traités. Run GitHub vert le 14 oct. 2026 (`38520821227`). CODE-02 `[FIXED]`.

## 2026-11-19 — Pages de la maquette en contenu statique

- Contexte : 9 pages ajoutées depuis `références/site Hautefeuille maquette chemin v2` (valeurs, vie à Hautefeuille, familles, témoignages, documentation, soutenez-nous, inscriptions).
- Décision : un gabarit unique `components/ContentPage.tsx` + textes dans `data/pages.ts`, hors CMS, sous `/a-propos/`. Nouvelles entrées de menu ajoutées en fin de liste (fusion CMS par index).
- Raison : livrer la structure de la maquette sans étendre l'éditeur admin ; contenus réels encore à fournir (CONT-03).

## 2026-11-19 — Aperçu Cloudflare Workers via OpenNext

- Contexte : demande de déployer le site sur Cloudflare Workers ; production actuelle sur Vercel.
- Décision : `@opennextjs/cloudflare` 1.20.17 + `wrangler` 4.165.0 (devDependencies). OpenNext exige Next ≥ 16.4.5 : Next et `eslint-config-next` passent de 16.3.7 à 16.4.6. Méthode du skill `deploiement-cloudflare` (aperçu compte Félix, production compte école, indexation fermée hors production, `scripts/deploy.mjs`).
- Aperçu sans CMS : ni jeton Blob ni Redis, pour ne jamais écrire dans le contenu de la prod Vercel depuis l'aperçu. Cache OpenNext en lecture seule (pas de R2/D1 à créer).
- Reste : stockage CMS et cache revalidable propres à Cloudflare avant toute production sur Workers.

## 2026-11-19 — Cloudflare Workers, cible unique

- Décision (Félix) : on abandonne Vercel ; toutes les modifications doivent aboutir sur le Worker Cloudflare.
- Conséquences : `npm run deploy:htf:preview` remplace le déploiement Vercel. Le contenu CMS enregistré dans Vercel Blob et les sessions Upstash restent à migrer (ARCH-09). Le projet Vercel et son déploiement automatique sur `main` sont à débrancher par Félix.

## 2026-11-19 — Déploiement automatique de l'aperçu Cloudflare

- Décision (Félix) : chaque merge sur `main` doit aboutir sur le Worker.
- Mise en œuvre : workflow séparé `deploy-cloudflare.yml`, déclenché par `workflow_run` après une CI verte sur `main` ; la CI reste sans secret. Secrets GitHub `CLOUDFLARE_API_TOKEN` (jeton « Edit Cloudflare Workers ») et `CLOUDFLARE_ACCOUNT_ID`, posés par Félix.
- Limite : seul l'aperçu (compte Félix) est automatique ; la production sur le compte de l'école reste manuelle avec confirmation.

## 2026-11-20 — Accueil identique au prototype, pages intérieures regroupées

- Décision (Félix, demande du client) : l'accueil reproduit à l'identique le prototype `hautefeuille-chemin-prototype` (mise en page, textes, chemin doré, nombre et choix des images) ; seul le défilement des photos (de bas en haut) est conservé de l'accueil précédent.
- Mise en œuvre : CSS du prototype reprise telle quelle et isolée sous `.chemin` plutôt que réécrite en Tailwind, pour rester fidèle et pouvoir la resynchroniser. Textes de l'accueil statiques (hors CMS), comme dans le prototype ; l'ancien bloc CMS `landing.overlays` est retiré.
- Pages intérieures : wording, arborescence et photos de `références/` et « Photos sélectionnées », mais regroupées pour éviter les recoupements de la maquette (14 → 7 pages de contenu). Anciennes URL redirigées en 308.
- Hébergeur des mentions légales : Cloudflare, Inc. (suite de la décision « Cloudflare cible unique ») ; `SITE_HOSTING` supprimé.

## 2026-11-20 — Menu unique et 5 rubriques

- Décision (Félix) : un seul menu latéral (celui des pages intérieures) partout, ouvert au survol ; Qui sommes-nous regroupe valeurs et étapes du parcours ; Informations pratiques regroupe vie à Hautefeuille et actualités ; Collège, Lycée, Inscriptions, Contact inchangés.
- Conséquence : le menu propre au prototype (ancres du parcours, décalage du texte à l'ouverture) est abandonné ; les étapes « Prendre confiance / Se dépasser / S'engager » sont reprises comme sur-titres des valeurs.

## 2026-11-20 — CMS sur Cloudflare : R2, KV, D1

- Décision : contenu CMS dans R2 (un JSON, lecture cohérente après écriture), cache OpenNext R2 + tags D1 pour que `revalidatePath` publie un enregistrement immédiatement.
- Alternatives écartées : KV pour le contenu (cohérence à terme, jusqu'à ~60 s) ; rendu dynamique de toutes les pages (CPU par requête, limite du plan gratuit) ; Durable Objects (inutile pour un seul admin).
- Build : `scripts/deploy.mjs` télécharge le JSON R2 avant le build pour que les pages prérendues partent du contenu en ligne ; pendant `next build`, aucune liaison n'est lue (pas de données locales de test dans un build).
- L'export Vercel du 14 oct. n'est pas réimporté : antérieur aux textes de la maquette, il écraserait le menu et les pages actuels.

## 2026-11-20 — Admin derrière Cloudflare Access, sans mot de passe

- Décision (Félix) : connexion à l'admin par courriel autorisé + code à 6 chiffres (Cloudflare Access, One-time PIN), au lieu d'un mot de passe partagé.
- Mise en œuvre : application Access sur `/admin` et `/api/admin` ; le Worker vérifie le jeton `Cf-Access-Jwt-Assertion` (signature, audience, émetteur, expiration). Retirés : scrypt, sessions, limitation des tentatives (gérée par Access), KV, secrets `ADMIN_PASSWORD_HASH` / `AUTH_SECRET`.
- Conséquence : gérer les accès = modifier la liste de courriels de la politique Access, sans redéployer.
