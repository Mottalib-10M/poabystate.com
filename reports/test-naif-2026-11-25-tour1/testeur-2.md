# Test naïf : poabystate.com, persona Jayden (24 ans, Austin, grand-père en Floride)

J'ai lu les 43 captures de `/Users/mottalib/Documents/GitHub/a-publier/Mottalib-10M/poabystate.com/reports/test-naif-2026-11-25/captures` dans l'ordre, ainsi que `parcours.txt`. Je n'ai ouvert aucun autre fichier. Les numéros (01…06) renvoient aux captures.

## 1. Concept

**Après 5 secondes (01-accueil-1)** : « OK, un site qui dit qui doit être présent quand on signe une procuration, État par État. » Le titre colle exactement au résultat Google « Who Must Sign and Witness » et le logo (plume bleu et rouge) est le même. La promesse est tenue : il est au bon endroit.
Un détail le freine quand même : l'outil s'ouvre sur **California**. Sa première pensée : « Pourquoi la Californie ? Ah, c'est un exemple. » Il comprend grâce au bandeau jaune, mais il doit lire ce bandeau pour ça.

**Après 2 minutes** : « C'est une base de règles de signature par État, avec des petits simulateurs, écrite par des gens qui citent les lois. Ça me dit comment faire signer correctement, mais ça ne m'aide pas à faire le document. » Pour la Floride, il obtient une réponse nette : **« A notary and two witnesses »**, la procuration doit dire qu'elle survit à l'incapacité, et certains pouvoirs demandent les initiales du grand-père.

- **Est-ce clair ?** Oui pour « qui doit être là ». Non pour « et ensuite, je fais quoi ? ».
- **Pour qui ?** Pour quelqu'un qui a déjà un document ou un avocat, et qui veut vérifier la signature.
- **Bénéfice concret** : éviter une procuration invalide, et savoir s'il faut un notaire, des témoins, ou les deux.
- **Ce qui manque à Jayden** :
  - où trouver le formulaire (la page Floride dit « Florida has no statutory financial form, so lawyers draft from Chapter 709 », donc il bute) ;
  - s'il peut faire ça à distance depuis le Texas : rien de visible là-dessus.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : le haut de chaque page, oui. Le reste, non.**

Le grand résultat (« Two witnesses or a notary », « No », « Ask a doctor first ») se comprend en une seconde. Ça décroche dès qu'on descend :

- **Jargon juridique non expliqué** : « principal », « durable », « springing », « subscribing witnesses », « disclaim property », « joint and survivor annuity », « et seq. », « Uniform Act ». Jayden ne sait pas que « principal » veut dire son grand-père.
- **Listes interminables** : 51 fiches État par État, avec des citations de lois (« Ala. Code § 26-1A-105 »). Sur mobile, c'est un mur.
- **Sur la page Floride, des phrases d'avocat** : « since 2011 a new financial power cannot spring into effect on incapacity ». Il ne comprend pas.
- **« change any figure to see your own result »** : il n'y a aucun chiffre à changer, seulement des menus déroulants.

## 3. Parcours écran par écran

**01-accueil-1**
- Compris : le titre, les menus « State where you sign » / « Document », la grosse réponse.
- Coince : « In 28 of 51 jurisdictions » (51 ? il compte 50 États, il ne pense pas au District of Columbia). Californie imposée par défaut.

**01-accueil-suite1**
- Compris : « Two witnesses or a notary » et l'encadré orange (« get one anyway if real estate or bank accounts are involved »). Ça rassure, c'est concret.
- Coince :
  - « People needed besides you : **1** » juste sous « Witnesses : 2 ». Il pense que 2 témoins = 2 personnes et ne voit pas que « 1 » veut dire « le notaire seul suffit ».
  - « Survives incapacity? Only if the document says so » : il ne voit pas le lien avec la signature.
  - « Rule read on November 25, 2026 » = la date du jour. Pour un développeur, ça sent la date générée automatiquement plutôt qu'une vraie relecture.
  - « by Radif Partners » : inconnu, aucun repère sur qui c'est.

**01-accueil-suite2**
- Les trois cartes (« They can still sign » / « Health decisions only » / « They can no longer sign ») sont **le meilleur moment du site** : il se reconnaît, c'est exactement sa question pour son grand-père.
- Coince : il ne sait pas si ce sont des liens. Rien n'indique qu'on peut cliquer (pas de flèche, pas de bouton).

**01-accueil-suite3 à suite12**
- Coince : liste de tous les États, de Alabama jusqu'à South Dakota (au moins).
- Certains noms d'État sont en bleu (Arizona, California, Florida, Georgia, Illinois, Michigan, New York, North Carolina, Ohio, Pennsylvania), d'autres en noir. Il devine que ce sont des liens, sans en être sûr.
- « Durable by default : Must say so » n'est pas clair.
- Il ne descend pas jusqu'à « Florida » : il scrolle 3 écrans, puis remonte au menu ou change le menu déroulant.

**02-menu (1 à suite2)**
- Compris : les rubriques, et « Florida » en premier dans « POA by state », ce qui le rassure.
- Coince : environ 35 liens d'un coup. « Springing », « LPS conservatorship », « Five Wishes », « IRS Form 2848 » ne lui disent rien.
- Il ne voit aucune entrée du type « Help a parent sign » ou « Start here ».
- « Durable », « Financial », « General », « Limited » : il ne sait pas lequel il lui faut.

**03 (notaire)**
- Coince : c'est quasiment la page d'accueil en double (même outil, même résultat californien, même liste). Impression : « J'ai déjà vu ça. »
- La phrase utile est bonne : « “Two witnesses or a notary” means either route… “A notary and two witnesses” means both, at the same sitting. » Le problème, c'est qu'elle arrive après la liste sur l'accueil et sous un pavé de texte ici.

**04-1 (Floride)**
- Compris : « must be signed before a notary and two witnesses ». C'est sa réponse. L'État est déjà réglé (« Set by this page… Florida »).
- Coince :
  - « Set by this page: State where you sign » : formulation robotique.
  - « spring into effect on incapacity » : incompris.

**04-suite1**
- Compris : « Notary : Required / Witnesses : 2 / People needed besides you : 3 ». Clair, et cohérent cette fois.
- Coince : à côté, le « 1 » de la Californie lui semble maintenant faux.

**04-suite2**
- Compris : « Bring two adult witnesses and a notary to one meeting ». **C'est la phrase la plus utile du site.**
- Coince : « Florida has no statutory financial form, so lawyers draft from Chapter 709 ». Il comprend qu'il lui faut un avocat, et rien ne propose d'alternative.

**04-suite2/3 (« Superpowers… »)**
- Coince : « Superpowers » l'amuse, mais le paragraphe (« waive a joint and survivor annuity, or disclaim property ») est illisible pour lui.
- Le message clé (« Grandpa doit parapher chaque pouvoir spécial ») est noyé dans la phrase.

**04-suite3/4 (tableau Floride)**
- Compris globalement.
- Coince : « Designation of health care surrogate » (jamais entendu), « Uniform Power of Attorney Act : Not adopted » (« et alors ? »).

**04-suite5/6 (« Does a Florida power of attorney still work? »)**
- Compris : le grand « **No** » et « the family has to ask a court ». Ça fait peur, et c'est utile.
- Coince :
  - Le résultat par défaut est un scénario catastrophe (document silencieux + perte de capacité) qu'il n'a pas choisi.
  - « Wording on incapacity » : il ne sait pas quoi répondre sans avoir le document sous les yeux.

**05-1 / suite1 (tutelle ou procuration)**
- Compris : **c'est l'outil qui répond à sa vraie situation** (« Can the person understand and sign a document today? », « Not sure, good and bad days ») avec « **Ask a doctor first** », puis « If the doctor says yes : Sign now, with a notary present ».
- Coince :
  - L'État revient à **California** alors qu'il vient de la page Floride.
  - « Decisions needed : Both » : les deux quoi ?
  - « Petition for conservatorship » : jargon.
  - Coquilles « et seq.. » et « ad-vance » (coupure de mot).

**05-suite2 à suite4**
- Compris : le tableau « side by side » (Speed : A day / Weeks or months ; Privacy : Private / Public court file). Très parlant.
- Coince : « Which one overrides the other » est trop juridique.

**05-suite4 à suite6**
- Coince : un deuxième outil, identique à celui de la page Floride, de nouveau en California. Il se demande si c'est le même.

**06-1 / suite1 (testament de vie)**
- Coince :
  - La page parle de « living will », mais l'outil dit « Health care directive, proxy or medical POA ». Il ne retrouve pas le mot « living will » dans le menu Document.
  - Le bandeau écrit « medical poa » en minuscules.
  - Il voit « Who cannot witness… nursing home residents need the ombudsman as witness » sans savoir ce qu'est un ombudsman.

**06-suite2/3**
- Compris : « Despite its name, a living will has nothing to do with property » et la liste de ce que ça couvre.

**06-suite4**
- Compris : le tableau « Called » (le nom du document selon l'État). Utile.
- Coince : « Designation of health care surrogate » pour la Floride.

**06-suite5/6 (« Do you also need a health care agent? »)**
- Coince : **incohérence flagrante.**
  - Le bandeau dit « Example: a parent in California with good and bad days and **no papers signed** », alors que le champ affiche « Papers already signed : **A health care directive only** ».
  - Le résultat « **Use the papers you have** » contredit donc le bandeau.
  - Avec la même réponse « good and bad days », l'outil de 05 disait « Ask a doctor first ». Ici, rien.
  - « Show the signed document to the bank » pour un document médical : pourquoi la banque ?
  - Il ne fait plus confiance aux simulateurs.

## 4. Fonctions

| Fonction | Trouvée ? | Comprise ? | Utile pour Jayden ? | Évidence /5 |
|---|---|---|---|---|
| Outil « Who must be there when you sign » (accueil, 03) | Oui, immédiatement | Oui, sauf « People needed besides you » | Oui, une fois réglé sur Florida | 4 |
| Outil Floride (État fixé) | Oui via Google ou le menu | Oui | Très | 4 |
| Liste des 51 juridictions | Oui, impossible à rater | Partiellement (« Durable by default ») | Faible, trop long | 2 |
| Liens vers les lois (« Fla. Stat. § 709.2105 ») | Oui | Il comprend que c'est la source | Rassurant, pas actionnable | 3 |
| Cartes « They can still sign / no longer sign » | Oui | Oui | Très, mais cliquables ? | 3 |
| Outil « Does a POA still work? » | Oui | Moyen (« Wording on incapacity ») | Moyen : il n'a pas le document | 3 |
| Outil « Power of attorney or guardianship: which one fits? » | Seulement en page 05 | Oui | **Le plus utile du site** | 3 (caché) |
| Tableau « side by side » | Oui | Oui | Oui | 4 |
| Outil « Do you also need a health care agent? » | Oui | Non (contradiction bandeau/champ) | Douteux | 1 |
| « Show the whole paragraph » | Oui | Oui | Faible | 4 |
| Menu ☰ | Oui | Trop de jargon | Moyen | 2 |
| Fil d'Ariane (« Home / POA by state / Florida ») | Oui | Oui | Oui | 4 |
| Formulaire à télécharger, trouver un notaire, signature à distance | Rien de visible | – | C'est ce qu'il cherchera ensuite | 0 |

## 5. Enchaînement et navigation

- **Ce qui marche** : chaque page Google mène directement à une réponse en haut de page. Le fil d'Ariane et les liens « Every state's signing rules → » et « Guardianship and power of attorney compared → » font des ponts.
- **L'État ne suit pas** : il voit Florida en 04, puis California revient en 05 et en 06. Sur un site « by State », ça agace : il doit re-sélectionner son État à chaque page.
- **Pages en double** : l'accueil et la page 03 sont quasi identiques.
- **Les simulateurs ne s'enchaînent pas.** Il n'y a pas de fil du type « 1. Grand-père peut-il signer ? → 2. Quels documents ? → 3. Qui doit être là en Floride ? ». La bonne question d'entrée (« Can the person understand and sign a document today? ») est enterrée en page 05, alors que c'est par là qu'il aurait dû commencer.
- **Impasse finale** : le site s'arrête à « qui doit être là ». Il n'y a ni étape suivante (formulaire, avocat, notaire mobile, notaire en ligne) ni rien pour son cas (lui au Texas, grand-père en Floride).
- **Moment où il ferait** :
  - sur l'accueil, au milieu de la liste Alabama… Colorado, s'il n'a pas pensé à changer le menu déroulant ;
  - sinon en 06, après la contradiction du simulateur.

## 6. Difficultés classées

1. **06-suite5/6. Le simulateur se contredit.**
   - Vécu : « no papers signed » dans le bandeau, « A health care directive only » dans le champ, puis « Use the papers you have ». Il perd confiance dans tous les calculs du site.
   - Recommandation : aligner le texte du bandeau sur les valeurs par défaut, et garder le même conseil « ask a doctor » pour « good and bad days » que sur la page 05.

2. **Accueil. La question qui compte pour lui est enterrée.**
   - Vécu : il veut savoir quoi faire pour son grand-père. L'outil le plus pertinent (capacité / tutelle) n'apparaît qu'en page 05.
   - Recommandation : en haut de l'accueil, juste sous le titre, mettre une entrée « Helping a parent or grandparent? » qui mène à l'outil de capacité, puis au résultat État.
   - Texte : « Signing for a parent or grandparent? Start here: can they still understand and sign today? »

3. **05, 06 (et 03). L'État n'est pas retenu.**
   - Vécu : Florida en 04, California en 05 et 06.
   - Recommandation : garder le dernier État choisi ou vu d'une page à l'autre.

4. **Accueil-suite1, 03, 06. « People needed besides you : 1 » sous « Witnesses : 2 ».**
   - Vécu : il pense à une erreur.
   - Recommandation : remplacer par « Fewest people needed besides you: 1 (a notary) — or 2 witnesses ».

5. **Partout. Jargon (« principal », « durable », « spring into effect », « subscribing witnesses », « surrogate », « ombudsman », « et seq. »).**
   - Vécu : il comprend la grosse réponse, pas le reste.
   - Recommandation : mots simples d'abord, et le terme juridique entre parenthèses.
   - Textes :
     - « the principal » → « the person signing (the principal) » ;
     - « It is durable only if it says so » → « It keeps working after they lose capacity only if the document says so » ;
     - « since 2011 a new financial power cannot spring into effect on incapacity » → « Since 2011, a new Florida POA must work from the day it's signed — it can't be set to start only when the person becomes incapacitated. »

6. **04-suite2. Impasse sur le formulaire et sur l'étape suivante.**
   - Vécu : « no statutory financial form, so lawyers draft » : il ne sait pas quoi faire ensuite. Rien non plus sur la signature quand on est dans un autre État.
   - Recommandation : un bloc « Next step » sous le résultat Floride.
   - Texte : « Next step: get a Florida-specific POA drafted (a lawyer or a Chapter 709 template), then book a notary who can bring two witnesses. Can't be there in person? See whether remote online notarization is allowed. » Uniquement si le site couvre ce sujet ; sinon, retirer la dernière phrase.

7. **Accueil-suite3 à suite12. Liste de 51 fiches.**
   - Vécu : mur de texte sur mobile. Les noms bleus ou noirs ne disent pas clairement ce qui est cliquable.
   - Recommandation : replier la liste derrière « See all 51 jurisdictions ». Rendre chaque nom d'État cliquable de la même façon, avec une flèche.

8. **Bandeaux jaunes « change any figure to see your own result » et date « Rule read on [date du jour] ».**
   - Vécu : « figure » ne correspond à rien. La date du jour lui semble automatique.
   - Recommandation :
     - Bandeau : « Example only — pick your state and document above to see your own answer. »
     - Date : afficher la vraie date de vérification par État, et pas la même partout si ce n'est pas le cas.

## 7. À garder

- La concordance avec Google : même titre, même plume bleu et rouge. Il sait tout de suite qu'il est au bon endroit.
- Une réponse en très gros (« A notary and two witnesses », « No », « Ask a doctor first »), qu'on comprend sans lire le reste.
- « Bring two adult witnesses and a notary to one meeting » : la phrase la plus actionnable du site.
- L'encadré orange « Banks and county recorders often refuse a power of attorney without a notary seal: get one anyway… ». Conseil pratique et rassurant.
- Les trois cartes « They can still sign / Health decisions only / They can no longer sign ».
- Le tableau « side by side » tutelle/procuration (Speed, Cost, Privacy).
- Le tableau « Called » (le nom du document selon l'État).
- La transparence : « Independent site, not a law firm », « Not legal advice », lois citées avec lien.
- Le fil d'Ariane, et l'État déjà fixé sur la page Floride.

## 8. Notes

Clarté : 6/10
Facilité : 5/10
Utilité : 6/10

---
Non vérifié : je n'ai que des captures statiques. Je n'ai donc pas pu voir si les cartes et les noms d'État bleus sont vraiment cliquables, si l'État est retenu après une sélection manuelle, ni ce que cachent les « Show the whole paragraph ». Ces points sont jugés uniquement sur ce qui est visible.