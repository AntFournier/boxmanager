# Règles du projet Box Manager Web

Box Manager Web est le logiciel de gestion de self-stockage multi-centres édité par IDCSOFT pour LOCKEYBOX. Il remplace les anciennes applications (WinBox, Box Pilote, WinBox Web).

Ce fichier complète les règles Angular de `CLAUDE.md`. En cas de doute sur une règle métier marquée « À préciser », demander avant de coder.

## Stack

- **Front :** Angular 22 (composants standalone, signals, Signal Forms, contrôle de flux natif), SCSS, TypeScript strict.
- **Données et authentification :** Supabase (`@supabase/supabase-js`). Pas d'autre backend.
- **Tests :** Vitest avec jsdom (`npm test`).
- **Déploiement :** Vercel, région `gru1` (São Paulo). Les routes hors `/api/` renvoient vers `index.html`.
- **Branches :** `main` = production, `develop` = intégration. Chaque travail part de `develop` sur une branche dédiée (`feat/…`, `fix/…`, `docs/…`).
- Ne pas ajouter de bibliothèque d'interface (Angular Material, PrimeNG, Tailwind…) sans validation : les composants sont écrits dans le projet à partir des tokens de la charte.

## Supabase

- Un seul client Supabase, fourni par un service (`@Service`) injecté avec `inject()`. Aucun composant n'appelle Supabase directement : chaque domaine (box, clients, contrats, factures…) a son service.
- L'URL et la clé `anon` viennent de la configuration d'environnement, jamais écrites en dur. La clé `service_role` ne doit jamais se trouver dans le front.
- La sécurité repose sur les politiques RLS de Supabase : toute nouvelle table a le RLS activé et des politiques limitant l'accès au centre de l'utilisateur.
- Les types des tables sont générés par la CLI Supabase (`supabase gen types typescript`), pas écrits à la main.
- Noms en base : `snake_case`, en anglais (`boxes`, `area_m2`, `monthly_price`). Noms dans le code TypeScript : `camelCase`.

## Domaine métier

### Vocabulaire

Nommer les choses comme au comptoir : **centre**, **box**, **client**, **contrat**, **facture**, **règlement**. Garder ces mots dans le code (en anglais : `center`, `box`, `customer`, `contract`, `invoice`, `payment`).

### Multi-centres

- Toutes les données (box, clients, contrats, factures) sont rattachées à un centre.
- L'utilisateur travaille toujours dans un centre sélectionné (sélecteur de centre en forme de pilule dans l'en-tête). Les listes et indicateurs sont filtrés sur ce centre.

### Box

- Un box a un niveau (`level`), un numéro (`number`), une surface en m² (`area_m2`) et un type (`type`, par exemple `Standard`).
- Le numéro est unique dans un centre.
- Statuts, toujours affichés avec leur libellé, jamais par la couleur seule :

| Statut | Token couleur |
| --- | --- |
| Libre | `success` |
| Réservé | `warning` |
| En préavis | `warning` |
| Loué | `info` |
| Bloqué (impayé) | `danger` |
| Hors service | `ink-muted` |

### Grille de prix

- Chaque centre a une grille de prix : un loyer mensuel par surface, par pas de 0,5 m².
- Le loyer d'un box se lit dans la grille du centre à partir de sa surface.
- À préciser : règle d'arrondi quand une surface n'est pas dans la grille (ex. 7,3 m²), et prix différents par type de box.

### Imports CSV

Format des fichiers d'import (exemples : `LAPA_CENTRO_import_box.csv`, `LAPA_CENTRO_grille_prix.csv`) :

- séparateur `;`, première ligne d'en-têtes, décimales avec un point ;
- box : `level;number;area_m2;type` ;
- grille de prix : `area_m2;monthly_price`.

Un import affiche un aperçu avec les lignes en erreur avant d'enregistrer quoi que ce soit, et n'enregistre rien tant qu'une erreur subsiste.

### Contrats, facturation, impayés

À préciser avec IDCSOFT avant de coder :

- durée minimale, préavis, dépôt de garantie ;
- facturation : date d'échéance, prorata du premier mois, taxes ;
- délai après lequel un impayé passe le box en « Bloqué » ;
- moyens de règlement acceptés.

## Langue, monnaie, formats

- Interface en portugais du Brésil par défaut, et en français. Aucun texte affiché n'est écrit en dur dans les templates : tout passe par l'internationalisation.
- Montants en réais (BRL) par défaut, formatés selon la langue (`R$ 1.234,56` en pt-BR).
- Dates et heures formatées selon la langue, jamais construites à la main.
- Montants, numéros de box, surfaces et dates en chiffres tabulaires (`font-variant-numeric: tabular-nums`).
- Montants manipulés en centimes entiers (ou en `numeric` côté base), jamais en nombres flottants pour les calculs.

## Charte graphique

La charte source se trouve dans `Box Manager Web.zip` (logos, `tokens.css`, `tokens.json`, README).

- Les couleurs, espacements, rayons, ombres et typographies viennent uniquement des variables CSS de `tokens.css` (`var(--brand)`, `var(--space-4)`…). Aucune couleur en dur dans les composants.
- Thème clair par défaut, thème sombre via `data-theme="dark"`.
- **Rouge `brand` :** réservé à l'action principale de l'écran (en général un seul bouton rouge), à l'élément actif du menu, au logo et aux chiffres clés. Le rouge en texte utilise `brand-text`.
- **Erreurs et suppressions :** `danger`, jamais `brand`.
- **Menu latéral :** noir (`sidebar`), logo horizontal négatif, symbole seul quand le menu est replié.
- **Typographie :** Inter uniquement (400, 600, 700), styles `display`, `h1`, `h2`, `body`, `body-strong`, `small`, `label`.
- **Formes :** `radius-sm` pour champs et pastilles, `radius-md` pour boutons et cartes, `radius-lg` pour les modales. Grille d'espacement de 4 px.
- **Usage au comptoir :** zones cliquables d'au moins 44 px de haut sur tablette.
- **Icônes :** Lucide, trait de 2 px, 20 px dans les menus, 16 px dans les tableaux, couleur `ink` ou `ink-muted`. Pas d'illustrations ni d'emojis.
- **Logo :** ne jamais le déformer, le recolorer ou le poser sur fond rouge. Taille minimale 24 px de haut (16 px pour le symbole seul).

## Ton des textes

- Textes courts. Actions à l'infinitif ou à l'impératif : « Créer le contrat », « Encaisser ».
- Messages d'erreur qui disent quoi faire, sans jargon technique.

## Qualité

- Chaque service métier et chaque calcul (prix, prorata, statut) a des tests Vitest.
- `npm run build` et `npm test` doivent passer avant tout commit.
- Formatage avec Prettier (`.prettierrc` du projet).
