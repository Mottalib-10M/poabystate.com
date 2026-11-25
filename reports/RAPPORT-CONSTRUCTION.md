# Rapport de construction : poabystate.com (2026-11-25)

Site n° 6 de SYNTHESE-IDEES.md : procuration, directives anticipées, tutelle et curatelle par État, USA, en anglais seul (§3). Couverture : US seulement. Aucun lien vers le portefeuille ni vers probatepoa.com, aucun texte commun (check-portefeuille : 0 copié, 0 lié, 59 sites comparés). Pas de doublon avec us-estate-tax ni us-family-law.

## Domaines (reports/DOMAINES.md)
- **Préféré : poabystate.com**
- Autres : powerofattorneybystate.com, poarulesbystate.com
- Tous LIBRES et jamais vécus (check-domaines + Wayback). Rien acheté (achat par lot de 15).

## Pages
- 44 pages indexables : accueil, 41 pages de contenu (dont 13 pages d'État : FL, CA, NY, NC, OH, PA, TX, VA, WA, IL, MI, AZ, GA), À propos, Méthode.
- 53 pages construites au total.
- Un calculateur sur 42 pages sur 42. Règles des 50 États + DC lues dans `src/data/states.json` (lu le 2026-11-25) : 32 lues sur la loi officielle, 14 sur une copie miroir (justia/cornell, avec la mention « unofficial copy »), 5 sur une source secondaire.
- Moteur testé : 70 tests vitest.

## Contrôles (`npm run check`)
Tous à 0 :
- check-code 0 ;
- snippets : 44 pages, titres 50-60, descriptions 150-160 ;
- vitest 70/70 ;
- typo 0 ; legal ; seo 0/44 ; unique 0 ; trame 0/52 ; liens 0 ;
- layout 0 (44 pages × 4 largeurs) ;
- simulateurs 0/42 ; hreflang 0 ; anglais : sans objet ; portefeuille 0 ; cookies 0 ; url-propre 0 ;
- premier-écran 0/42 ; droits 0 ; copie : sans objet ; nombres 0 ; contraste 0 ; saisie 0 ;
- règles : 0 sur 306 accueils ; motcle 0/42.

**check-sources** : 178 sources, 0 morte. 30 sont injoignables et 41 bloquées aux robots (sites des législatures) : à vérifier à la main dans un navigateur.

## Testeurs naïfs (dossiers reports/test-naif-2026-11-25-1 à -6)
Notes Clarté / Facilité / Utilité par tour :

| Tour | Testeur 1 | Testeur 2 | Testeur 3 |
|---|---|---|---|
| 1 | 6/5/7 | 6/5/6 | 5/4/6 |
| 2 | 6/5/7 | 7/6/7 | 5/4/7 |
| 3 | 6/5/8 | 7/6/8 | 6/5/7 |
| 4 | 6/5/7 | 7/6/8 | 6/5/8 |
| 5 | 7/6/8 | 7/6/6 | 6/5/8 |
| 6 (commit 37fe988) | 6/5/6 | 7/6/7 | 6/6/7 |

Chaque tour a son fichier `synthese.md` (« corrigé » ou « non retenu », avec la raison).

**Statut : NON VALIDÉ.** `check-test-naif.py --moyenne-min=7` échoue au tour 6 : moyennes 6,3 / 5,7 / 6,7. Le blocage est la Facilité, entre 5 et 6 depuis le tour 2. Les testeurs citent toujours les mêmes causes :
- pages longues et paragraphes juridiques ;
- menu de 40 entrées ;
- pas d'étapes pour les États sans page ;
- formulaire introuvable ;
- le gros « No: your papers already cover this » de l'outil santé.

**Prochaines étapes (tour 7)** :
1. Corriger les cinq points « à corriger » de `test-naif-2026-11-25-6/synthese.md`, puis lancer `npm run build`, `npx vitest run` et les contrôles.
2. Faire un `git commit` local, puis mettre le hash dans `reports/test-naif-2026-11-25-7/version.txt`.
3. Lancer les captures (attendre que `pgrep -f captures.mjs` soit vide) : `node _trame/test-naif/captures.mjs http://127.0.0.1:6241 a-publier/Mottalib-10M/poabystate.com/reports/test-naif-2026-11-25-7/captures /en/ /en/does-power-of-attorney-need-to-be-notarized/ /en/power-of-attorney-florida/ /en/guardianship-vs-power-of-attorney/ /en/living-will/ --langue=en-US`, puis `decoupe.py`. Serveur : `npx astro preview --port 6241 --host 127.0.0.1` depuis le dossier du site.
4. Faire passer trois nouveaux testeurs avec la consigne du tour (la copie la plus récente est dans le scratchpad de la session, `poa-tester6.txt`).
5. Relancer `python3 _trame/check-test-naif.py a-publier/Mottalib-10M/poabystate.com --moyenne-min=7`.
6. Piste structurelle : capturer aussi une page d'État avec l'État du testeur choisi. Les testeurs disent à chaque tour ne pas avoir vu « leur » État.

## Volume page par page
Fourchettes Keyword Planner tirées de l'étude :
- 10 requêtes têtes entre 10 k et 100 k recherches/mois ;
- 32 pages entre 1 k et 10 k.

Volume exact page par page : **non mesuré** (Keyword Planner non relancé). Liste fermée de l'étude : 42 pages, ≈ 417 k recherches/mois, enchère médiane ≈ 3,49 €.

## Reste à faire avant la mise en ligne
1. Refaire la recherche SERP dans Chrome géolocalisé aux États-Unis.
2. Vérifier sur les sites officiels :
   - les 5 États lus sur une source secondaire (AL, AR, NH, TN, WI) ;
   - les 14 États lus sur un miroir.
3. Faire relire par un juriste les faits ajoutés aux FAQ :
   - témoins de la directive psychiatrique (PAD) au Michigan ;
   - décision du greffier en Caroline du Nord ;
   - curatelle volontaire en Ohio ;
   - fin de la procuration texane une fois son objet accompli ;
   - ordre des proches qui décident à défaut de papier ;
   - révocation de l'agent santé conjoint par le divorce.
4. Vérifier à la main les 71 sources injoignables ou bloquées aux robots.
5. Copier l'icône dans `_trame/icones-propres/` et ajouter sa ligne dans `icones-drapeau.txt` : je ne l'ai pas fait, c'est à l'éditeur.
   - Fichiers : `public/favicon.svg`, `public/logo.svg` (plume et paraphe, bleu marine #0A3161 plein cadre, coin rouge #B31942).
   - Planche de contrôle : `reports/planche-favicon.png`.
6. Mesurer le volume exact de chaque page (§2.0.2) avec Keyword Planner.
7. Achat du domaine (lot de 15), dépôt, déploiement : étapes de l'éditeur.

## Défauts de trame relevés (aucune modification de `_trame`)
1. **`avec-verrou-playwright.sh` attend sans fin.** Il prend le verrou par `mkdir`, alors que `.playwright.lock` est devenu un fichier tenu par `lockf`. J'ai utilisé `lockf -k` ou lancé les scripts directement.
2. **`check-contraste` signale un faux défaut** sur le contenu d'un `<details>` fermé qui déborde de sa carte. Corrigé côté site en CSS (`details:not([open]) > div { display: none }`).
3. **Mention d'exemple « change any figure… » fausse sur les calculateurs à listes.** Le libellé est verrouillé par un test de trame. Le site passe une prop `aide` à MentionExemple (« change the answers above ») quand tous les champs sont des listes. À reprendre dans `_template`.
4. **Libellé « Set by this page: … » jugé robotique** par plusieurs testeurs.
5. **Menu de trame : toutes les pages dépliées**, sans entrée par situation. C'est la critique la plus répétée des testeurs : 6 tours, 18 testeurs.
6. **Valeurs fictives dans le gabarit.** `Sources.astro` et `params-2026.json` contiennent des URL `exemple.gouv.xx` que check-sources signale tant qu'on ne les remplace pas.
7. **Git exigé par `check-test-naif.py`.** Le script ne peut pas lire l'historique puisque `a-publier/` est ignoré par le dépôt parent : il faut un git local ou `--sans-git`.
8. **Collisions de noms entre agents parallèles** dans le scratchpad partagé (`check3.txt`). J'ai écrit dans `reports/` du site.
9. **Le parcours des captures n'ouvre pas la page d'État du testeur.** Les testeurs signalent à chaque tour qu'ils n'ont pas vu « leur » État. Il faudrait que `captures.mjs` accepte un État choisi.
