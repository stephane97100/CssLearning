import { CSSLesson } from '../types';

export const defaultCSSLessons: CSSLesson[] = [
  {
    id: "lesson-1",
    title: "Introduction au CSS & Liaison",
    part: "Partie 1 : Les Fondations & La Compatibilité",
    order: 1,
    content: `### 1. Qu'est-ce que le CSS ?
Le CSS (**Cascading Style Sheets** ou *Feuilles de style en cascade*) est le langage utilisé pour styliser et mettre en page les documents HTML. Alors que le HTML s'occupe de la structure solide et du contenu de la page (les briques), le CSS s'occupe de son apparence visuelle (la peinture, la décoration et l'agencement).

Il permet de contrôler :
- La disposition et le positionnement des éléments
- Les couleurs, les dégradés et les ombres
- La typographie (tailles de polices, styles, espacements)
- Les animations et transitions interactives
- L'adaptabilité sur les différents terminaux (Mobiles, Tablettes, Écrans)

---

### 2. Comment lier du CSS à un fichier HTML ?
Il existe trois méthodes principales pour appliquer des règles CSS à votre structure HTML, mais une seule est recommandée pour les projets professionnels.

#### Méthode A : La Feuille de Style Externe (Recommandée)
Vous écrivez vos règles de style dans un fichier séparé portant l'extension \`.css\` (généralement \`style.css\`), puis vous le liez dans la section \`<head>\` de votre document HTML à l'aide de la balise \`<link>\` :

\`\`\`html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Mon premier site</title>
    <!-- Liaison du fichier CSS externe -->
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h1>Bienvenue sur mon site !</h1>
</body>
</html>
\`\`\`

*Pourquoi c'est la meilleure méthode ?* Elle sépare complètement le fond (HTML) de la forme (CSS). Cela facilite la maintenance et permet de réutiliser la même feuille de style pour des dizaines de pages HTML distinctes.

#### Méthode B : Le CSS Interne
Les règles sont écrites à l'intérieur de la balise \`<style>\`, placée directement dans le \`<head>\` de la page HTML :

\`\`\`html
<head>
    <style>
        h1 {
            color: forestgreen;
            text-align: center;
        }
    </style>
</head>
\`\`\`

#### Méthode C : Le CSS en ligne
Le CSS est injecté directement dans la balise HTML via l'attribut global \`style\`. **À éviter absolument** dans un code professionnel car cela rend la maintenance extrêmement difficile :

\`\`\`html
<p style="color: red; font-size: 18px;">Ce texte est rouge et grand.</p>
\`\`\`

---

### 3. Anatomie d'une règle CSS
Une déclaration CSS se compose toujours d'un **sélecteur** et d'un **bloc de déclaration** délimité par des accolades \`{}\` :

\`\`\`css
/* Sélecteur (cible l'élément) */
h1 {
    /* Propriété: Valeur; */
    color: #1e3a8a;
    font-size: 2.5rem;
}
\`\`\`

- Chaque déclaration contient une **propriété** (comme \`color\`) et une **valeur** (comme \`#1e3a8a\`), séparées par un deux-points \`:\`.
- Chaque déclaration doit impérativement se terminer par un **point-virgule** \`;\`.`,
    questions: [
      {
        id: "q1_1",
        question: "Que signifie concrètement le sigle CSS ?",
        options: [
          "Computer Style System",
          "Cascading Style Sheets",
          "Creative Sheets for Styling",
          "Code Style Standard"
        ],
        correctAnswer: 1,
        explanation: "CSS signifie Cascading Style Sheets (feuilles de style en cascade). Le mot 'cascade' indique que les règles de style sont appliquées du haut vers le bas et s'écrasent ou s'accumulent selon leur priorité."
      },
      {
        id: "q1_2",
        question: "Quelle méthode d'intégration CSS est considérée comme la meilleure pratique en développement ?",
        options: [
          "Le CSS externe via la balise <link>",
          "Le CSS interne via la balise <style>",
          "Le CSS en ligne à l'aide de l'attribut style",
          "L'incorporation de scripts JS pour peindre la page"
        ],
        correctAnswer: 0,
        explanation: "La feuille de style externe (balise <link>) est la meilleure pratique, car elle offre une séparation propre des responsabilités, facilite la maintenance et améliore le temps de chargement grâce à la mise en cache."
      },
      {
        id: "q1_3",
        question: "Quelle est la balise correcte pour lier un fichier de style externe nommé 'index.css' ?",
        options: [
          "<stylesheet src=\"index.css\"></stylesheet>",
          "<link rel=\"stylesheet\" href=\"index.css\">",
          "<a href=\"index.css\" type=\"css\">Styles</a>",
          "<style import=\"index.css\">"
        ],
        correctAnswer: 1,
        explanation: "La syntaxe exacte réside dans l'utilisation de <link rel=\"stylesheet\" href=\"index.css\">, qui signale au navigateur d'interpréter le fichier distant comme une feuille de style active."
      },
      {
        id: "q1_4",
        question: "Dans quelle section du document HTML doit-on de préférence lier les fichiers CSS ?",
        options: [
          "Au tout début du <body>",
          "À la toute fin du <body>, après le script",
          "Dans la section <head>",
          "N'importe où, le navigateur s'en moque"
        ],
        correctAnswer: 2,
        explanation: "Le lien vers les fichiers de style doit figurer dans la section <head>. Cela garantit que la mise en page est chargée et appliquée *avant* que le contenu textuel ne se dessine à l'écran, évitant un flash de contenu non stylisé."
      },
      {
        id: "q1_5",
        question: "Par quel caractère doit obligatoirement se terminer chaque déclaration au sein d'un bloc CSS ?",
        options: [
          "Un point-virgule (;)",
          "Un deux-points (:)",
          "Une virgule (,)",
          "Un point d'exclamation (!)"
        ],
        correctAnswer: 0,
        explanation: "Chaque déclaration (paire propriété: valeur) dans une règle CSS doit se terminer par un point-virgule (;) pour que le moteur de rendu puisse distinguer le début de l'instruction suivante."
      }
    ]
  },
  {
    id: "lesson-2",
    title: "La Compatibilité des Navigateurs & Can I Use",
    part: "Partie 1 : Les Fondations & La Compatibilité",
    order: 2,
    content: `### 1. Pourquoi le CSS s'affiche-t-il différemment ?
Les navigateurs web (Chrome, Firefox, Safari, Edge, Opera) utilisent des **moteurs de rendu** différents pour déchiffrer votre CSS :
- **Blink** (dans Google Chrome, Edge, Opera)
- **WebKit** (dans Safari sur Mac & iOS)
- **Gecko** (dans Mozilla Firefox)

Chaque navigateur développe ses fonctionnalités à des rythmes différents. Les nouveautés CSS mettent du temps à être intégrées de façon uniforme. Parfois, un style parfait sur Chrome sera totalement cassé sur Safari ou absent sur une ancienne version de Firefox.

---

### 2. Les Préfixes Vendeurs (Vendor Prefixes)
Pour tester des fonctionnalités CSS expérimentales avant leur standardisation officielle, les constructeurs de navigateurs ont créé des **préfixes**. S'ils sont de moins en moins requis aujourd'hui, ils restent indispensables pour assurer un support des navigateurs plus anciens :

- \`-webkit-\` : Cible Chrome, Safari, et toutes les versions de navigateurs sous iOS/Android.
- \`-moz-\` : Cible Mozilla Firefox.
- \`-ms-\` : Cible Internet Explorer et les anciennes versions d'Edge.

#### Exemple concret :
\`\`\`css
/* Assurer la compatibilité de l'effet d'ombrage ou de transition autrefois expérimental */
.box {
    -webkit-transition: transform 0.3s ease;
    -moz-transition: transform 0.3s ease;
    transition: transform 0.3s ease;
}
\`\`\`

---

### 3. Le Site Référence : Can I Use
Pour ne pas coder au hasard, le site communautaire **Can I Use** (https://caniuse.com) compile en temps réel l'état du support de chaque propriété CSS par tous les navigateurs et versions existantes.

Si vous souhaitez utiliser une fonctionnalité comme \`grid\` ou \`backdrop-filter\`, recherchez-la sur Can I Use pour voir le pourcentage global d'utilisateurs capables de l'afficher.

---

### 4. Automatisation : Autoprefixer
Écrire les préfixes manuellement est fastidieux. Les développeurs modernes utilisent des outils comme **Autoprefixer** (souvent intégré via PostCSS ou des bundlers comme Vite / Webpack) qui lisent vos styles et injectent automatiquement les préfixes nécessaires selon votre cible de compatibilité.`,
    questions: [
      {
        id: "q2_1",
        question: "À quoi sert principalement le site Internet 'Can I Use' ?",
        options: [
          "À apprendre à coder du HTML à l'aide de tutoriels interactifs",
          "À tester le débit de connexion de ses utilisateurs en temps réel",
          "À vérifier la compatibilité des fonctionnalités CSS/JS sur les différents navigateurs et versions",
          "À héberger ses fichiers CSS en ligne pour les partager à d'autres développeurs"
        ],
        correctAnswer: 2,
        explanation: "Can I Use fournit des tableaux de compatibilité mis à jour quotidiennement montrant quelles fonctionnalités CSS, SVG ou JS sont supportées par divers navigateurs web (desktop et mobiles)."
      },
      {
        id: "q2_2",
        question: "Quel préfixe vendeur correspond historiquement au navigateur Mozilla Firefox ?",
        options: [
          "-webkit-",
          "-moz-",
          "-ms-",
          "-o-"
        ],
        correctAnswer: 1,
        explanation: "Le préfixe -moz- (pour Mozilla) est utilisé spécifiquement par l'éditeur de Firefox d'un point de vue historique pour injecter et tester ses spécifications CSS expérimentales."
      },
      {
        id: "q2_3",
        question: "Quel préfixe vendeur historique est utilisé pour le moteur WebKit (Safari, Chrome iOS, macOS) ?",
        options: [
          "-webkit-",
          "-apple-",
          "-safari-",
          "-moz-"
        ],
        correctAnswer: 0,
        explanation: "Le préfixe -webkit- gère WebKit, le moteur de Safari sur macOS/iOS et historiquement Chrome (avant qu'il ne bifurque vers Blink tout en conversant une grande compatibilité avec ce préfixe)."
      },
      {
        id: "q2_4",
        question: "Qu'est-ce qu'Autoprefixer ?",
        options: [
          "Une extension de navigateur pour corriger automatiquement les fautes d'orthographe",
          "Un outil de compilation qui ajoute automatiquement les préfixes vendeurs CSS requis selon votre cible de navigateurs",
          "Un plugin de sécurité pour bloquer les scripts malveillants sur votre site",
          "Un logiciel de compression d'images pour le web"
        ],
        correctAnswer: 1,
        explanation: "Autoprefixer est un outil de traitement CSS (PostCSS) extrêmement populaire qui ajoute automatiquement les préfixes nécessaires (-webkit-, -moz-) à vos fichiers CSS compilés grâce aux données du site Can I Use."
      },
      {
        id: "q2_5",
        question: "Pourquoi l'utilisation généralisée des préfixes vendeurs recule-t-elle aujourd'hui ?",
        options: [
          "Parce que les navigateurs lisent désormais le CSS exactement de la même manière",
          "Grâce au consensus des constructeurs sur des standards de test sans préfixes (comme les 'feature flags' locaux)",
          "Parce que les développeurs n'utilisent plus jamais d'anciennes versions",
          "Parce que le CSS va disparaître au profit du JavaScript"
        ],
        correctAnswer: 1,
        explanation: "Aujourd'hui, les navigateurs introduisent de nouvelles fonctionnalités derrière des drapeaux de fonctionnalités ('flags') internes désactivés par défaut sur les versions stables. Les développeurs n'ont ainsi que rarement besoin d'utiliser les préfixes pour les standards récents."
      }
    ]
  },
  {
    id: "lesson-3",
    title: "Sélecteurs : Balises, Classes et ID",
    part: "Partie 1 : Les Fondations & La Compatibilité",
    order: 3,
    content: `### 1. Qu'est-ce qu'un sélecteur CSS ?
Pour styliser un élément en CSS, vous devez d'abord le cibler (ou le sélectionner). Il existe trois grands types de sélecteurs de base, chacun ayant une utilité et une priorité différentes.

---

### 2. Les Sélecteurs de Base

#### A. Le Sélecteur de Balise (Sélecteur de type)
Cible tous les éléments HTML du type spécifié. Très utile pour définir les styles généraux d'une page (ex: masquer les puces des listes ou forcer une grille sur tous les boutons).

\`\`\`css
/* Cible TOUS les paragraphes <p> du site */
p {
    color: #4b5563; /* Gris */
    line-height: 1.6;
}
\`\`\`

#### B. Le Sélecteur de Classe (Class Selector)
Permet de cibler plusieurs éléments spécifiques dotés de l'attribut HTML \`class\`. On déclare une classe en CSS en la faisant précéder d'un **point** \`.\`. Une classe peut être réutilisée autant de fois que souhaité dans la même page HTML.

\`\`\`html
<!-- HTML -->
<div class="card bg-blue">Carte bleue</div>
<div class="card bg-red">Carte rouge</div>
\`\`\`

\`\`\`css
/* CSS */
.card {
    padding: 20px;
    border-radius: 8px;
}
.bg-blue { background-color: lightblue; }
.bg-red { background-color: lightcoral; }
\`\`\`

#### C. Le Sélecteur d'Identifiant (ID Selector)
Permet de cibler un élément unique ayant un attribut HTML \`id\`. On le déclare en CSS en utilisant un **dièse** \`#\`. Un ID doit être **unique** dans la page : un seul élément peut porter cet ID particulier !

\`\`\`html
<!-- HTML -->
<header id="site-header">En-tête du site</header>
\`\`\`

\`\`\`css
/* CSS */
#site-header {
    background-color: #0f172a;
    color: white;
}
\`\`\`

---

### 3. La notion de Spécificité (Le Poids des styles)
Si un paragraphe se voit attribuer deux couleurs différentes par deux règles distinctes, laquelle gagne ? Le navigateur applique un système de calcul appelé **spécificité CSS**.

Voici une échelle simplifiée de poids des sélecteurs :
1. **ID** (\`#\`) : 100 points (Très fort)
2. **Classe** (\`.\`) : 10 points (Moyen)
3. **Balise** (\`p\`) : 1 point (Faible)

#### Exemple :
\`\`\`html
<p id="alert-msg" class="text-info">Message urgent</p>
\`\`\`

\`\`\`css
/* Poids = 1 (Balise) */
p { color: black; }

/* Poids = 10 (Classe) */
.text-info { color: blue; }

/* Poids = 100 (ID) - IL GAGNE, le texte sera ROUGE ! */
#alert-msg { color: red; }
\`\`\``,
    questions: [
      {
        id: "q3_1",
        question: "Quel est le préfixe de symbole à utiliser en CSS pour cibler une classe HTML ?",
        options: [
          "Un point (.)",
          "Un dièse (#)",
          "Un pourcentage (%)",
          "Le symbole arobase (@)"
        ],
        correctAnswer: 0,
        explanation: "Pour cibler une classe (ex: class=\"card\"), on précède le nom par un point en CSS (ex: .card). Le point désigne formellement une classe réutilisable."
      },
      {
        id: "q3_2",
        question: "Quel est le symbole CSS pour cibler un identifiant unique (id) ?",
        options: [
          "Une virgule (,)",
          "Un dièse (#)",
          "Une barre oblique (/)",
          "Un point d'interrogation (?)"
        ],
        correctAnswer: 1,
        explanation: "Pour cibler un ID unique (ex: id=\"main-article\"), on utilise le dièse (#) en CSS (ex: #main-article)."
      },
      {
        id: "q3_3",
        question: "Combien de fois un même identifiant (ID) peut-il apparaître sur une même page HTML ?",
        options: [
          "Autant de fois qu'on le souhaite",
          "Une seule et unique fois",
          "Jusqu'à 10 fois pour rester valide au W3C",
          "Minimum 2 fois"
        ],
        correctAnswer: 1,
        explanation: "Un attribut id DOIT être unique à l'intérieur d'un même document HTML. S'il y a plusieurs éléments avec le même ID, votre code n'est pas sémantiquement conforme et cela perturbera aussi bien le CSS que le JavaScript."
      },
      {
        id: "q3_4",
        question: "Quel sélecteur l'emportera si les règles ci-dessous entrent en conflit pour styliser un texte ?",
        options: [
          "p { color: red; }",
          ".message { color: blue; }",
          "#msg-active { color: green; }",
          "p.message { color: yellow; }"
        ],
        correctAnswer: 2,
        explanation: "Le sélecteur d'identifiant (#msg-active) a une spécificité (poids) de 100. Une classe seule pèse 10, tandis qu'un combo balise + classe pèse 11. C'est l'ID qui l'emporte avec la couleur verte."
      },
      {
        id: "q3_5",
        question: "Comment cible-t-on tous les éléments d'une page pour effectuer une réinitialisation des marges par exemple ?",
        options: [
          "La balise <body>",
          "Le sélecteur universel astérisque (*)",
          "L'élément racine <html>",
          "Le tag global <all>"
        ],
        correctAnswer: 1,
        explanation: "L'astérisque (*) est le sélecteur universel en CSS. Il recherche et applique les styles à absolument tous les éléments du document concerné."
      }
    ]
  },
  {
    id: "lesson-4",
    title: "Les Couleurs : Hex, RGB et Variables CSS",
    part: "Partie 1 : Les Fondations & La Compatibilité",
    order: 4,
    content: `### 1. Formats de Couleurs en CSS
Il existe plusieurs manières de déclarer des couleurs en CSS.

#### A. Le format Hexadécimal
C'est le format le plus courant. Il commence par un dièse \`#\` suivi de 6 caractères hexadécimaux (de 0 à 9 et de A à F) représentant les intensités de **Rouge, Vert et Bleu (RVB ou RGB)**.
- \`#ff0000\` : Rouge pur
- \`#00ff00\` : Vert pur
- \`#0000ff\` : Bleu pur
- \`#ffffff\` : Blanc
- \`#000000\` : Noir

*Astuce abrégée :* Si les paires de caractères se répètent, vous pouvez les écrire en 3 caractères. Exemple : \`#333333\` s'écrit \`#333\`.

#### B. Le format RGB et RGBA
Permet de définir les couleurs de manière plus lisible pour des calculs ou l'ajout d'une valeur de **transparence**.
- \`rgb(R, G, B)\` où chaque canal est un entier de 0 à 255.
- \`rgba(R, G, B, A)\` où \`A\` (Alpha) représente l'opacité sur une échelle décimale de **0** (totalement invisible) à **1** (totalement opaque).

\`\`\`css
/* Un fond noir opaque à 50% */
.overlay {
    background-color: rgba(0, 0, 0, 0.5);
}
\`\`\`

---

### 2. Les Variables CSS (Spécification Custom Properties)
Les variables CSS permettent de stocker des valeurs répétées (couleurs de marque, polices) à un seul endroit logique pour pouvoir changer le thème complet d'un site en modifiant une seule ligne !

#### Déclaration d'une variable globale
On stocke les variables globales dans le sélecteur pseudo-classe \`:root\` (qui correspond à l'élément le plus haut, c'est-à-dire \`<html>\`).
Le nom de la variable doit impérativement débuter par **deux tirets** \`--\`.

\`\`\`css
:root {
    --primary-color: #3b82f6;   /* Bleu accent */
    --neutral-dark: #1e293b;    /* Gris foncé textuel */
    --radius-main: 12px;
}
\`\`\`

#### Utilisation de la variable
On fait appel à la fonction intégrée \`var()\` en lui passant le nom de la variable souhaitée :

\`\`\`css
.btn-primary {
    background-color: var(--primary-color);
    color: white;
    border-radius: var(--radius-main);
}
\`\`\`

*Pourquoi c'est révolutionnaire ?* Si votre client décide de changer le bleu primaire par du vert émeraude, il vous suffit d'éditer la ligne \`--primary-color: #10b981;\` dans le bloc \`:root\` et l'ensemble de votre site s'adaptera instantanément !`,
    questions: [
      {
        id: "q4_1",
        question: "Comment déclare-t-on correctement une variable CSS globale nommée 'theme-color' ?",
        options: [
          "$theme-color: #333;",
          "var(theme-color) = #333;",
          "--theme-color: #333;",
          "@theme-color: #333;"
        ],
        correctAnswer: 2,
        explanation: "En CSS natif, les variables (Custom Properties) se déclarent en les préfixant de deux tirets (ex: --theme-color: #333;), généralement à l'intérieur du bloc :root."
      },
      {
        id: "q4_2",
        question: "Quelle fonction CSS native permet d'appeler ou de lire la valeur d'une variable déclarée ?",
        options: [
          "get(--nom)",
          "call(--nom)",
          "var(--nom)",
          "const(--nom)"
        ],
        correctAnswer: 2,
        explanation: "On utilise la fonction var() associée au nom de la variable (ex: color: var(--theme-color);) pour en extraire et appliquer la valeur."
      },
      {
        id: "q4_3",
        question: "Que représente le canal décimal 'Alpha' ou la lettre 'A' dans 'rgba' ou 'hsla' ?",
        options: [
          "L'adaptation aux écrans retina",
          "Le niveau d'opacité ou de transparence (de 0 à 1)",
          "L'intensité de la couleur jaune de saturation",
          "L'ordre de superposition de la couleur"
        ],
        correctAnswer: 1,
        explanation: "L'Alpha représente l'opacité de la couleur. 0 signifie totalement transparente (invisible) et 1 signifie 100% opaque."
      },
      {
        id: "q4_4",
        question: "Quelle est la valeur hexadécimale du blanc pur sur le web ?",
        options: [
          "#000000",
          "#ff0000",
          "#ffffff",
          "#bbbbbb"
        ],
        correctAnswer: 2,
        explanation: "#ffffff (ou son écriture abrégée #fff) correspond aux canaux Rouge, Vert et Bleu poussés au maximum de leur intensité, générant ainsi de la lumière blanche pure."
      },
      {
        id: "q4_5",
        question: "Dans quel pseudo-sélecteur est-il conseillé de regrouper vos variables globales CSS de manière sémantique ?",
        options: [
          "body",
          ":root",
          "*",
          "div"
        ],
        correctAnswer: 1,
        explanation: "La pseudo-classe :root correspond à l'élément le plus haut dans la hiérarchie du document (l'élément html). Déclarer ses variables dans :root les rend utilisables dans l'ensemble de votre feuille de style."
      }
    ]
  },
  {
    id: "lesson-5",
    title: "Le Box Model : Padding, Border et Margin",
    part: "Partie 2 : Le Box Model (La Structure)",
    order: 5,
    content: `### 1. Qu'est-ce que le Box Model ?
En CSS, **chaque élément HTML est une boîte rectangulaire**. Les dimensions réelles de cette boîte et l'espace qui l'entoure sont régis par les propriétés du **Box Model** (Modèle de boîte).

Le Box Model se compose de quatre calques concentriques, de l'intérieur vers l'extérieur :

1. **Content (Contenu)** : Le texte, l'image ou la vidéo s'y trouvent. C'est sa largeur (\`width\`) et hauteur (\`height\`).
2. **Padding (Remplissage)** : La marge interne. C'est l'espace vide situé *entre* le contenu et la bordure de l'élément. Sa couleur est celle de l'arrière-plan de l'élément.
3. **Border (Bordure)** : Trace une ligne délimitant la boîte.
4. **Margin (Marge externe)** : L'espace vide situé *entre* la bordure de votre boîte et les autres boîtes HTML environnantes. La marge externe est toujours transparente.

---

### 2. Schéma et Syntaxe
Chaque espacement possède des variantes pour les quatre côtés (Top, Right, Bottom, Left).

\`\`\`css
.element {
    /* Marge externe */
    margin-top: 10px;
    margin-right: 20px;
    margin-bottom: 10px;
    margin-left: 20px;

    /* Syntaxe raccourcie pour les marges ou paddings : */
    /* top right bottom left (sens des aiguilles d'une montre) */
    margin: 10px 20px 10px 20px;

    /* Syntaxe raccourcie pour axe : vertical horizontal */
    padding: 15px 30px; 
}
\`\`\`

---

### 3. La révolution 'box-sizing: border-box'
Par défaut, si vous définissez \`width: 200px\` sur un élément et lui ajoutez un padding de \`20px\` et une bordure de \`5px\`, la taille finale calculée par le navigateur sera en fait de **250px** de large (\`200 + 20(gauche) + 20(droite) + 5(gauche) + 5(droite)\`). C'est le comportement \`content-box\` (par défaut). Cela rend les calculs complexes.

Pour éviter cela, les développeurs appliquent systématiquement la propriété suivante au début de leur CSS :

\`\`\`css
* {
    box-sizing: border-box;
}
\`\`\`

Avec \`border-box\`, si vous dites \`width: 200px\`, l'élément mesurera **exactement 200px**, peu importe si vous lui donnez du padding ou des bordures volumineuses (le contenu à l'intérieur va simplement se rétrécir pour s'adapter).`,
    questions: [
      {
        id: "q5_1",
        question: "De l'intérieur vers l'extérieur, quel est l'ordre correct des éléments dans le Box Model ?",
        options: [
          "Content, Border, Padding, Margin",
          "Content, Padding, Border, Margin",
          "Margin, Border, Padding, Content",
          "Padding, Content, Border, Margin"
        ],
        correctAnswer: 1,
        explanation: "Le modèle se structure ainsi : d'abord le Content au centre, entouré directement de la marge interne (Padding), lui-même délimité par le tracé de la Border, pour finir avec l'espace de protection externe (Margin)."
      },
      {
        id: "q5_2",
        question: "Quelle propriété CSS permet de bloquer la taille totale d'un bloc afin d'y incorporer automatiquement le padding et les bordures ?",
        options: [
          "size-adjust: scale;",
          "box-sizing: border-box;",
          "model-layout: content-box;",
          "width: auto-adjust;"
        ],
        correctAnswer: 1,
        explanation: "box-sizing: border-box; indique au navigateur que la hauteur et la largeur déclarées englobent le contenu, le padding et la bordure totale sans faire grandir visuellement la boîte."
      },
      {
        id: "q5_3",
        question: "Si l'on applique le raccourci CSS 'margin: 10px 20px;', quels côtés de l'élément seront affectés par le décalage de 20px ?",
        options: [
          "Les côtés gauche et droit (horizontal)",
          "Le haut et le bas (vertical)",
          "L'ensemble des quatre côtés",
          "Uniquement le côté en haut à droite"
        ],
        correctAnswer: 0,
        explanation: "Le raccourci à 2 valeurs définit dans l'ordre : la première valeur pour l'axe vertical (haut/bas = 10px), la seconde pour l'axe horizontal (gauche/droite = 20px)."
      },
      {
        id: "q5_4",
        question: "Comment se comporte la couleur d'arrière-plan de l'élément vis-à-vis du Padding et de la Margin ?",
        options: [
          "Elle colore la marge externe (Margin) mais pas le Padding",
          "Elle colore le Padding mais s'arrête à la frontière de la Border : la Margin reste transparente",
          "Elle s'applique uniformément au Padding et à la Margin",
          "Elle déteint sur les voisins via la Margin"
        ],
        correctAnswer: 1,
        explanation: "La couleur de fond d'un élément s'étend sous son contenu et son écriture de padding. Les éléments environnants s'écartent par l'espace opaque. En revanche, la marge externe (margin) montre toujours le fond du parent direct (transparente)."
      },
      {
        id: "q5_5",
        question: "Si un élément a 'width: 150px;' configuré en 'box-sizing: content-box;' (par défaut), avec 'padding: 10px;' et 'border: 2px solid;', quelle est sa largeur totale finale ?",
        options: [
          "150px",
          "174px",
          "162px",
          "126px"
        ],
        correctAnswer: 1,
        explanation: "En mode content-box par défaut, le calcul de la largeur s'exécute ainsi : 150px + 10px(gauche) + 10px(droite) + 2px(gauche) + 2px(droite) = 174px de large."
      }
    ]
  },
  {
    id: "lesson-6",
    title: "La Typographie & Les Unités relatives",
    part: "Partie 2 : Le Box Model (La Structure)",
    order: 6,
    content: `### 1. Propriétés Typographiques de base
Le CSS offre un contrôle total de la typographie sur vos pages. Les propriétés essentielles à maîtriser sont :

- \`font-family\` : Définit la famille de police d'un texte.
- \`font-size\` : Configure la taille du texte.
- \`font-weight\` : Règle l'épaisseur (ex: \`bold\` ou valeurs de \`100\` à \`900\`).
- \`line-height\` : Règle l'espacement et la hauteur de ligne pour aérer les lectures.
- \`text-align\` : Gère l'alignement horizontal (\`left\`, \`center\`, \`right\`, \`justify\`).

\`\`\`css
p {
    font-family: 'Inter', sans-serif;
    font-size: 1rem;
    font-weight: 400; /* Normal */
    line-height: 1.6;
    text-align: justify;
}
\`\`\`

---

### 2. Importer des Google Fonts
Les polices installées de base sur les ordinateurs des utilisateurs sont limitées (Arial, Georgia, Courier, Times). Pour ajouter du raffinement à son appli, on importe des polices web via le CDN gratuit **Google Fonts** :

Dans votre fichier \`.css\` principal, placez l'instruction suivante **tout en haut** avant les sélecteurs :

\`\`\`css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600&family=Inter:wght@400;500&display=swap');

h1 {
    font-family: 'Space Grotesk', sans-serif;
}
\`\`\`

---

### 3. Les Unités Physiques vs Relatives
En CSS moderne, l'utilisation de repères fijos en pixels (\`px\`) pour l'écriture de textes est déconseillée car elle nuit à l'accessibilité utilisateur (par exemple, si un utilisateur zoom pour élargir les polices par défaut).

#### L'unité 'em'
C'est une valeur relative à la police de l'élément parent.
- Si le parent a un \`font-size: 16px\`, alors \`1em\` de l'enfant vaut \`16px\`, \`2em\` vaut \`32px\`.
- Attention : les effets se multiplient en cascade si vous imbriquez plusieurs éléments à base de \`em\`.

#### L'unité 'rem' (recommandée)
Le \`r\` signifie **Root (Racine)**. L'unité \`rem\` est proportionnelle à la taille par défaut du document racine (l'élément \`<html id=\"css-root\">\`), qui est configuré par défaut à **16px** par la quasi-totalité des navigateurs.
- \`1rem\` = 16px
- \`1.5rem\` = 24px (1.5 * 16)
- \`2rem\` = 32px (2 * 16)

Utiliser des \`rem\` permet de maintenir un design entièrement proportionnel, réactif et accessible.`,
    questions: [
      {
        id: "q6_1",
        question: "Quelle unité typographique est relative au réglage par défaut présent sur l'élément racine (html) de notre site ?",
        options: [
          "px",
          "em",
          "rem",
          "point"
        ],
        correctAnswer: 2,
        explanation: "L'unité rem (Root EM) calcule la dimension en se basant sur la taille racine globale HTML (par défaut 16px). Cela permet de garder des tailles harmonieuses en cas de zoom."
      },
      {
        id: "q6_2",
        question: "Si l'élément parent possède 'font-size: 20px;', combien vaut la dimension '1.5em' définie sur un élément enfant direct ?",
        options: [
          "15px",
          "20px",
          "30px",
          "40px"
        ],
        correctAnswer: 2,
        explanation: "L'unité em se multiplie par la taille du parent direct. Ainsi, 20px * 1.5 = 30px."
      },
      {
        id: "q6_3",
        question: "Comment écrit-on l'alternative d'une police de secours en CSS si le navigateur ne parvient pas à charger 'Inter' ?",
        options: [
          "font-family: 'Inter', sans-serif;",
          "font-fallback: sans-serif;",
          "font-model: 'Inter' -> serif;",
          "font-police: sans-serif;"
        ],
        correctAnswer: 0,
        explanation: "La séparation par une virgule donne la hiérarchie. Si 'Inter' n'est pas installée ou accessible, le navigateur tentera d'utiliser le mot-clé standard générique 'sans-serif'."
      },
      {
        id: "q6_4",
        question: "Que se passe-t-il si un utilisateur ayant des troubles visuels augmente la taille de police par défaut de son navigateur de 16px à 20px, et que votre site utilise l'unité 'rem' ?",
        options: [
          "La mise en page reste minuscule et figée à 16px",
          "Les polices s'ajustent de façon fluide et s'agrandissent proportionnellement",
          "Le site affiche une erreur critique de rendu",
          "Le texte déborde sans raison"
        ],
        correctAnswer: 1,
        explanation: "C'est l'atout de l'accessibilité : n'ayant point figé le texte en pixels absolus, tout texte lié au rem s'adapte élégamment pour correspondre aux désirs des utilisateurs."
      },
      {
        id: "q6_5",
        question: "Quelle propriété CSS permet de régler précisément l'aération et l'espace vertical entre deux lignes de paragraphe ?",
        options: [
          "letter-spacing",
          "line-height",
          "word-wrap",
          "text-transform"
        ],
        correctAnswer: 1,
        explanation: "line-height gère la hauteur globale affectée à la cellule d'une ligne de caractère. Son réglage sémantique recommandé se situe souvent entre 1.4 et 1.6."
      }
    ]
  },
  {
    id: "lesson-7",
    title: "Dimensions, Portées & Bordures rounded",
    part: "Partie 2 : Le Box Model (La Structure)",
    order: 7,
    content: `### 1. Propriétés de Dimensionnement
Créer des interfaces fluides passe par la maîtrise de la largeur et de la hauteur des boîtes.

- \`width\` et \`height\` : Définissent des tailles fermes. On peut utiliser des pixels (\`px\`), des pourcentages (\`%\`) ou des proportions d'écran (\`vw\` pour viewport-width, \`vh\` pour viewport-height).
- \`max-width\` : Empêche un élément d'être plus large qu'une certaine mesure. C'est l'essence même du responsive.
- \`min-height\` : S'assure qu'un bloc fait *au moins* une hauteur minimale, mais lui permet de grandir si le contenu augmente de volume (recommandé pour les cartes ou sections textuelles plutôt qu'une hauteur fixe \`height\`).

\`\`\`css
.container {
    width: 100%;           /* Pleine largeur sur mobile */
    max-width: 1200px;     /* Bloqué à 1200px sur grand écran */
    margin: 0 auto;        /* Centre le bloc horizontalement */
}
.hero-banner {
    min-height: 80vh;      /* Fait au moins 80% de la fenêtre */
}
\`\`\`

---

### 2. Décorer avec des Bordures
La propriété raccourcie \`border\` permet d'appliquer en une ligne une épaisseur, un style de tracé, et une couleur.

\`\`\`css
/* Syntaxe : thickness style color */
.card {
    border: 1px solid #e2e8f0;
}
\`\`\`

Les styles principaux existants sont :
- \`solid\` : Une ligne continue (la plus commune)
- \`dashed\` : Ligne en pointillés espacés
- \`dotted\` : Ligne de petits points
- \`none\` : Enlève la bordure

---

### 3. Les Arrondis : border-radius
Introduit avec CSS3, la propriété \`border-radius\` adoucit les coins de n'importe quel bloc anguleux.

\`\`\`css
.button {
    border-radius: 8px; /* Léger arrondi moderne */
}
.tag {
    border-radius: 9999px; /* Forme de pilule (pill button) */
}
\`\`\`

#### Le cercle parfait
Pour réaliser un bouton circulaire ou insérer une photo d'avatar ronde :
1. L'élément HTML doit avoir une largeur et une hauteur **identiques** (un ratio carré parfait).
2. Appliquez une valeur de \`border-radius\` de **50%**.

\`\`\`css
.avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%; /* Cercle parfait */
    object-fit: cover;  /* Amortit la photo sans la déformer */
}
\`\`\``,
    questions: [
      {
        id: "q7_1",
        question: "Quelle propriété CSS applique un arrondi d'angles à la frontière d'une boîte ?",
        options: [
          "border-style",
          "border-radius",
          "box-shadow",
          "outline-offset"
        ],
        correctAnswer: 1,
        explanation: "border-radius s'attache à dessiner des courbes régulières ou elliptiques sur les quatre sommets des blocs rectangulaires."
      },
      {
        id: "q7_2",
        question: "Comment s'assurer de transformer une image de profil carrée de dimensions 100px par 100px en un disque ?",
        options: [
          "border-radius: 10px;",
          "border-radius: 50%;",
          "border-circle: true;",
          "clip-path: rect();"
        ],
        correctAnswer: 1,
        explanation: "Une valeur de border-radius de 50% sur un élément parfaitement carré courbe chaque côté de la moitié de sa taille, produisant ainsi un cercle."
      },
      {
        id: "q7_3",
        question: "Quelle est la syntaxe simplifiée correcte pour dessiner une bordure solide noire fine de 1 pixel ?",
        options: [
          "border: 1px solid #000;",
          "border-style: solid; border-weight: 1px;",
          "outline-color: black; border: active;",
          "border: solid black 1px;"
        ],
        correctAnswer: 0,
        explanation: "Le raccourci border réclame dans l'ordre de préférence informelle : border-width (1px), border-style (solid), et border-color (#000)."
      },
      {
        id: "q7_4",
        question: "Quelle mesure de dimension relative représente la hauteur complète de l'écran ou de l'affichage visible par l'utilisateur ?",
        options: [
          "100vw",
          "100vh",
          "100%",
          "100em"
        ],
        correctAnswer: 1,
        explanation: "L'unité vh est le Viewport Height. 1vh équivaut à 1% de l'écran visible de sorte que 100vh remplit précisément la hauteur de la fenêtre."
      },
      {
        id: "q7_5",
        question: "Pourquoi est-il généralement préférable d'appliquer 'min-height: 400px;' plutôt que 'height: 400px;' sur un bloc de texte ?",
        options: [
          "Le pixel n'est pas autorisé avec height",
          "min-height s'assure d'allouer au moins 400px de haut, mais permet à la boîte de s'élargir verticalement de façon dynamique sans casser si le volume du texte dépasse",
          "height provoque un décalage de structure sur mobile",
          "min-height accélère la vitesse de chargement SEO"
        ],
        correctAnswer: 1,
        explanation: "Si vous utilisez height: 400px fijos et que le contenu augmente ou qu'il s'affiche sur un écran étroit (qui pousse les textes à s'empiler), le contenu va déborder de la boîte. Avec min-height, la boîte s'adapte et reste fluide."
      }
    ]
  },
  {
    id: "lesson-8",
    title: "Le Positionnement : Flow, Relative, Absolute & Fixed",
    part: "Partie 3 : La Mise en page (Layout)",
    order: 8,
    content: `### 1. Le Flux de placement CSS (Flow)
Par défaut, le navigateur affiche les éléments HTML dans l'ordre où ils apparaissent dans votre fichier de code. C'est le **flux normal**.
- Les éléments de type bloc (\`<div>\`, \`<p>\`, \`<h1>\`) commencent à une nouvelle ligne et s'empilent verticalement.
- Les éléments en ligne (\`<span>\`, \`<a>\`, \`<strong>\`) s'affichent les uns à côté des autres horizontally.

La propriété \`position\` va bousculer cela pour concevoir des superpositions complexes.

---

### 2. Le Sélecteur de position

#### A. position: static (Par défaut)
L'élément obéit strictement au flux habituel. Les coordonnées (\`top\`, \`left\`, etc.) ou propriétés d'empilement (\`z-index\`) sont totalement **ignorées**.

#### B. position: relative
L'élément reste ancré dans le flux d'origine (il laisse son espace physique d'origine libre). En revanche, vous pouvez l'ajuster visuellement de quelques pixels par rapport à sa propre position de base :

\`\`\`css
.pushed {
    position: relative;
    top: 15px;
    left: 20px; /* Se décale légèrement sans bousculer les voisins */
}
\`\`\`

#### C. position: absolute (Le positionnement ciblé)
L'élément est **totalement extrait du flux** de la page (les autres boîtes ferment les yeux et agissent comme s'il n'existait pas). Il lévite au-dessus de la page.
- Il se positionne de manière absolue par rapport aux bords de son **premier conteneur ancêtre possédant une position relative ou absolute**.
- Si aucun parent n'en dispose, il navigue par rapport à la structure racine du document (\`<html>\`).

\`\`\`css
/* Guide d'association obligatoire : */
.parent {
    position: relative; /* Le garde d'ancrage obligatoire */
}

.child-badge {
    position: absolute;
    top: 10px;
    right: 10px; /* Se colle précisément dans l'angle supérieur de parent */
}
\`\`\`

#### D. position: fixed
L'élément est extrait du flux et se greffe solidement par rapport au **Viewport de l'écran**. Il y reste rivé pendant que l'utilisateur défile vers le bas. Idéal pour les fenêtres pop-up, barres d'en-tête, ou boutons "Retour en haut".

\`\`\`css
.sticky-header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
}
\`\`\`

---

### 3. z-index (La profondeur d'affichage)
Lorsque vous déplacez des blocs absolus ou fixes, ils peuvent se chevaucher. La propriété \`z-index\` applique un ordre d'apparition en 3D (axe des Z).
- \`z-index: 10;\` s'affichera par-dessus \`z-index: 1;\` (la valeur la plus élevée est représentée sur le dessus).`,
    questions: [
      {
        id: "q8_1",
        question: "Par rapport à quel ancêtre un bloc configuré en 'position: absolute' s'indexe-t-il pour trouver son origine ?",
        options: [
          "Toujours la balise main <body> de la page",
          "Le premier élément parent de sa hiérarchie qui possède lui-même une valeur de position autre que static (relative, absolute, ou fixed)",
          "L'écran complet ou l'élément racine de la fenêtre",
          "L'élément frère qui précède"
        ],
        correctAnswer: 1,
        explanation: "Un élément absolu se réfère à son ancêtre positionné. Pour fixer l'absolu d'une boîte enfant, il est d'usage classique d'attribuer une position: relative sur le bloc parent direct."
      },
      {
        id: "q8_2",
        question: "Quelle valeur de position extrait l'élément de la maquette physique normale et l'épingle par rapport au viewport de l'écran ?",
        options: [
          "relative",
          "absolute",
          "fixed",
          "static"
        ],
        correctAnswer: 2,
        explanation: "La position fixed colle l'élément par rapport au cadre de l'écran. Même si vous faites scroll dans la page, l'élément demeure visible au même endroit."
      },
      {
        id: "q8_3",
        question: "Une boîte en 'position: static' réagit-elle si vous lui donnez 'top: 20px;' ?",
        options: [
          "Oui, elle descend vers le bas de 20px",
          "Non, la valeur static ignore totalement les coordonnées de direction géométrique",
          "Oui, elle provoque un bug d'overflow",
          "Uniquement sur les navigateurs Safari"
        ],
        correctAnswer: 1,
        explanation: "Static est le comportement classique. Les éléments alignés par là n'écoutent ni top/bottom/left/right, ni le z-index."
      },
      {
        id: "q8_4",
        question: "Quelle propriété CSS définit l'ordre d'empilement vertical de calques superposés ?",
        options: [
          "z-index",
          "axis-level",
          "depth-control",
          "flex-order"
        ],
        correctAnswer: 0,
        explanation: "z-index prend un chiffre entier (négatif ou positif). Plus le chiffre est élevé, plus le calque est ramené au premier plan de l'écran."
      },
      {
        id: "q8_5",
        question: "Quel comportement de positionnement hybride agit d'abord comme un style relatif puis se verrouille en fixed dès qu'il atteint le bord de défilement ?",
        options: [
          "sticky",
          "absolute-fixed",
          "scroll-lock",
          "relative-fixed"
        ],
        correctAnswer: 0,
        explanation: "position: sticky; est l'option idéale pour fixer une barre de recherche au défilement après avoir traversé l'en-tête du site."
      }
    ]
  },
  {
    id: "lesson-9",
    title: "Flexbox (Partie 1) : Les fondamentaux unidimensionnels",
    part: "Partie 3 : La Mise en page (Layout)",
    order: 9,
    content: `### 1. Pourquoi Flexbox ?
Traditionnellement, faire s'aligner deux blocs côte à côte réclamait l'utilisation de contournements pénibles (\`float\`). **Flexbox** (le modèle de boîte flexible) a été créé pour disposer de façon dynamique et robuste des éléments sur **un seul axe** (horizontal ou vertical).

Il s'active en écrivant \`display: flex;\` sur le composant parent (le **Conteneur Flex**). Tous les enfants directs de ce parent deviennent des **Éléments Flex**.

---

### 2. L'Axe Principal : flex-direction
Par défaut, Flexbox oriente et ordonne ses éléments horizontalement de gauche à droite. Vous décidez du sens de défilement via \`flex-direction\` :

- \`row\` (Par défaut) : Alignement en ligne (horizontal).
- \`column\` : Alignement en colonne (vertical).

---

### 3. Aligner sur l'Axe Principal : justify-content
Cette propriété clé gère la répartition de l'espace libre résiduel entre vos blocs le long de **l'axe principal** :

- \`flex-start\` (Par défaut) : Colle les éléments au début.
- \`center\` : Aligne tous les éléments de façon groupée au centre.
- \`flex-end\` : Compacte les éléments à la fin.
- \`space-between\` : Pousse le premier élément au début, le dernier à la fin, et répartit les autres à part égale (indispensable pour les barres de menus).
- \`space-around\` : Répartit l'espace tout autour de chaque élément (avec des marges moitié plus fines sur les bords extérieurs).

---

### 4. Aligner sur l'Axe Secondaire (Transversal) : align-items
Gère l'alignement de vos blocs perpendiculairement à l'axe principal :

- \`stretch\` (Par défaut) : Force les enfants à s'étirer sur toute la hauteur disponible du parent.
- \`center\` : Centre les éléments verticalement (si direction \`row\`) de façon impeccable.
- \`flex-start\` : Aligne le long du bord supérieur.
- \`flex-end\` : Aligne le long du bord inférieur.

\`\`\`css
.parent-flex {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center; /* Centrage vertical magique */
    gap: 16px; /* Ajoute un espace constant de 16px entre les cartes */
}
\`\`\``,
    questions: [
      {
        id: "q9_1",
        question: "Sur quel élément s'applique la propriété 'display: flex;' ?",
        options: [
          "Sur les éléments enfants qu'on cherche à bouger",
          "Exclusivement sur le composant parent direct qui joue le rôle de conteneur",
          "À la fois sur l'ancêtre et sur toute sa descendance",
          "Directement sur l'élément le plus haut dans la feuille index.css"
        ],
        correctAnswer: 1,
        explanation: "Pour initier l'environnement Flexbox, vous posez display: flex; sur l'élément parent de vos modules : ses enfants directs héritent automatiquement de la flexibilité."
      },
      {
        id: "q9_2",
        question: "Quel alignement 'justify-content' sépare les boutons en poussant les extrémités sur les limites de la boîte parent ?",
        options: [
          "space-around",
          "space-between",
          "center",
          "flex-end"
        ],
        correctAnswer: 1,
        explanation: "space-between place le premier enfant tout au début, le dernier tout à la fin, et divise l'espace vide équitablement au milieu."
      },
      {
        id: "q9_3",
        question: "Comment aligner verticalement (sur l'axe secondaire) au centre tous vos blocs alignés horizontalement ?",
        options: [
          "justify-content: center;",
          "align-content: middle-center;",
          "align-items: center;",
          "valign: middle;"
        ],
        correctAnswer: 2,
        explanation: "Si l'axe horizontal est choisi, l'axe secondaire est l'axe vertical. La règle d'alignement correspondante est align-items: center;."
      },
      {
        id: "q9_4",
        question: "Quelle valeur de 'flex-direction' aligne les boîtes de manière verticale ?",
        options: [
          "row",
          "row-reverse",
          "column",
          "grid"
        ],
        correctAnswer: 2,
        explanation: "flex-direction: column; change la structure d'empilement principale de ligne à colonne, plaçant les éléments de haut en bas."
      },
      {
        id: "q9_5",
        question: "Quelle propriété permet d'ajouter très simplement un écartement vide constant (ex: 20px) entre chaque élément flex ?",
        options: [
          "margin-between",
          "gap",
          "padding-offset",
          "spacer"
        ],
        correctAnswer: 1,
        explanation: "La propriété gap (héritée à l'origine du système Grid) spécifie l'espacement direct entre les cases des rangées et des colonnes."
      }
    ]
  },
  {
    id: "lesson-10",
    title: "Flexbox (Partie 2) : TP Pratique Navbar Responsive",
    part: "Partie 3 : La Mise en page (Layout)",
    order: 10,
    content: `### Le But du TP Pratique
Mettre en pratique l'alignement flex pour construire pas à pas une barre de navigation (**Navbar**) complète, intégrant un logo sur la gauche, des liens d'exploration centrés, et un bouton d'action ("S'inscrire") sur la droite.

---

### Étape 1 : La structure HTML
Nous écrivons un balisage propre et sémantique en utilisant l'élément \`<nav>\` :

\`\`\`html
<nav class="navbar">
  <div class="logo">E-Learning CSS</div>
  
  <ul class="nav-links">
    <li><a href="#">Cours</a></li>
    <li><a href="#">Quiz</a></li>
    <li><a href="#">Tarifs</a></li>
  </ul>
  
  <div class="nav-actions">
    <button class="btn">Commencer</button>
  </div>
</nav>
\`\`\`

---

### Étape 2 : Le CSS de base et l'alignement flex
Par défaut, une liste \`<ul>\` s'empile verticalement et affiche de vilaines puces grises. Le logo s'affiche au-dessus de la liste.
Grâce à Flexbox, nous trions et alignons notre ligne de mise en page en quelques lignes :

\`\`\`css
/* 1. Mettre à niveau le conteneur principal */
.navbar {
    display: flex;
    justify-content: space-between; /* Logo à gauche, actions à droite, menu espacé */
    align-items: center;            /* Centrage vertical de tous les composants */
    padding: 16px 24px;
    background-color: #0f171c;
    color: white;
}

/* 2. Disposer harmonieusement la liste de liens */
.nav-links {
    display: flex;       /* La liste devient elle aussi un conteneur flex horizontal */
    list-style: none;    /* Cache les ronds noirs par défaut */
    gap: 24px;           /* Espace de 24px entre chaque option */
    margin: 0;
    padding: 0;
}

.nav-links a {
    color: #cbd5e1;
    text-decoration: none;
    font-weight: 500;
}

.nav-links a:hover {
    color: white; /* Interaction simple */
}
\`\`\`

---

### Étape 3 : Le Responsive Wrap
Pour éviter que les éléments ne s'écrasent ou débordent sur les écrans minces, on intègre la règle \`flex-wrap\` :

\`\`\`css
.navbar {
    display: flex;
    flex-wrap: wrap; /* Permet aux blocs de sauter au besoin à la ligne suivante */
}
\`\`\``,
    questions: [
      {
        id: "q10_1",
        question: "Dans notre TP, pourquoi avons-nous également appliqué 'display: flex;' sur la liste de liens '.nav-links' à l'intérieur de la Navbar ?",
        options: [
          "Ce n'est pas obligatoire, cela n'a aucun impact",
          "Pour aligner horizontalement les éléments de liste <li> les uns à côté des autres",
          "Pour forcer les liens à s'ouvrir dans de nouveaux onglets",
          "Pour appliquer automatiquement une bordure rouge autour"
        ],
        correctAnswer: 1,
        explanation: "Une liste <ul> HTML empile par défaut verticalement ses puces. Déclarer display: flex; sur la liste permet de poser ses listes enfants <li> horizontalement sur une rangée de défilement."
      },
      {
        id: "q10_2",
        question: "Quelle propriété enlève la liste à puce visible par défaut sur la balise <ul> ?",
        options: [
          "list-style: none;",
          "text-decoration: none;",
          "bullet: none;",
          "hide-dots: true;"
        ],
        correctAnswer: 0,
        explanation: "La règle list-style: none; nettoie les marqueurs ou ronds noirs décorant les éléments <li> des listes sémantiques."
      },
      {
        id: "q10_3",
        question: "Si l'on cherche à s'assurer qu'au survol d'un lien de menu, sa couleur de texte passe du gris au blanc, quelle syntaxe utilise-t-on ?",
        options: [
          "a[hover] { color: white; }",
          "a:hover { color: white; }",
          "a.hovering { color: white; }",
          "a { hover-color: white; }"
        ],
        correctAnswer: 1,
        explanation: "Le pseudo-sélecteur d'état s'attache à l'élément via deux-points (a:hover) pour déceler et appliquer un style de survol curseur."
      },
      {
        id: "q10_4",
        question: "Dans le concept CSS, que provoque le paramétrage 'flex-wrap: wrap;' ?",
        options: [
          "Il force le texte à s'ajuster avec des traits de césure",
          "Il permet aux éléments de basculer sur une nouvelle ligne de manière fluide si l'espace du viewport devient insuffisant",
          "Il compresse les composants pour qu'ils ne fassent jamais plus de 10px",
          "Il applique un fond d'écran dynamique"
        ],
        correctAnswer: 1,
        explanation: "Par défaut, Flexbox empêche les retours à la ligne (nowrap). Avec wrap, s'il y a manque d'espace linéaire, les boîtes excédentaires sautent gracieusement à la ligne inférieure."
      },
      {
        id: "q10_5",
        question: "Quelle valeur de 'justify-content' est particulièrement utile dans une barre de navigation pour repousser les éléments de chaque côté de la barre ?",
        options: [
          "center",
          "space-between",
          "flex-start",
          "space-around"
        ],
        correctAnswer: 1,
        explanation: "justify-content: space-between; est l'alignement idéal car il exploite tout l'espace disponible en le plaçant entre les éléments, les poussant idéalement aux deux extrémités visibles de la navbar."
      }
    ]
  },
  {
    id: "lesson-11",
    title: "Les Media Queries & Design Responsive",
    part: "Partie 3 : La Mise en page (Layout)",
    order: 11,
    content: `### 1. Qu'est-ce que le Responsive Design ?
De nos jours, un site web est consulté depuis des téléviseurs de salon, des ordinateurs d'entreprise, des tablettes ou de petits smartphones. Le **Responsive Design** consiste à coder des styles fluides capables d'étendre ou de compacter leur apparence pour que le contenu reste parfaitement lisible dans toutes les configurations possibles de fenêtres.

---

### 2. Comment déclarer une Media Query ?
La directive de condition CSS \`@media\` permet d'insérer des styles spéciaux qui ne seront appliqués que si le support connecté répond à nos questions (comme la largeur de l'écran).

#### Exemple :
\`\`\`css
/* Style classique (par défaut sur ordinateur) */
.sidebar {
    width: 300px;
}

/* Si l'écran est plus petit ou égal à 768px (Tablettes & Mobiles) */
@media (max-width: 768px) {
    .sidebar {
        width: 100%; /* S'ajuste en pleine largeur pour glisser au-dessus */
        display: none; /* Cache ou déplace le panneau */
    }
}
\`\`\`

---

### 3. Les Points de rupture utiles (Breakpoints)
Le choix de couper des styles se fait selon les formats types d'appareils :
- Écrans mobiles de base : \`480px\` et moins
- Tablettes en mode portrait : \`768px\`
- Tablettes en paysage / petits ordinateurs portables : \`1024px\`
- Grand écran de bureau : \`1280px\` et plus

---

### 4. L'importance de l'approche Mobile-First
Historiquement, les développeurs créaient d'abord le design de bureau puis "réparaient" l'affichage mobile à coup de media-queries complexes. La technique moderne recommandée est le **Mobile-First** :

1. Vous écrivez votre CSS de base pour les supports mobiles (style simple, une colonne, pas d'effets de survol souris gourmands).
2. Vous faites défiler les tailles et utilisez les media queries avec \`min-width\` pour ajouter de la complexité sur les portables et PC de bureau.

\`\`\`css
/* Style mobile par défaut */
.grid-cards {
    display: flex;
    flex-direction: column;
}

/* Option additionnelle sur écrans d'ordinateur (au moins 1024px de large) */
@media (min-width: 1024px) {
    .grid-cards {
        flex-direction: row; /* Aligne les cartes horizontalement */
    }
}
\`\`\``,
    questions: [
      {
        id: "q11_1",
        question: "Quelle instruction s'occupe de poser une règle pour un style sélectif à l'aide d'une taille d'écran ?",
        options: [
          "@import",
          "@media",
          "@support",
          "@keyframes"
        ],
        correctAnswer: 1,
        explanation: "@media introduit les règles spécifiques de ciblage matériel basées sur des conditions telles que 'max-width' ou 'min-width'."
      },
      {
        id: "q11_2",
        question: "Que signifie concrètement une règle logée sous la condition '@media (max-width: 480px)' ?",
        options: [
          "Elle cible tous les écrans d'une taille supérieure ou égale à 480px",
          "Elle s'exécute uniquement si l'affichage de l'appareil est de 480px ou moins (mobiles classiques)",
          "Elle n'affecte que les navigateurs Safari de moins de 480px",
          "Elle ajuste la luminosité à 480 lumens"
        ],
        correctAnswer: 1,
        explanation: "max-width (largeur maximale) prend de l'effet à partir de 0 jusqu'à la limite spécifiée de 480px. Elle sert de référence de mise en page pour les smartphones."
      },
      {
        id: "q11_3",
        question: "Dans la cadre d'une stratégie 'Mobile-First', quelle méthode d'écriture emploie-t-on le plus volontiers ?",
        options: [
          "Écrire la feuille pour ordinateur, puis la masquer pour mobiles",
          "Écrire des tailles fixes de 1200px partout puis forcer un zoom inverse",
          "Coder par défaut l'agencement le plus sobre pour mobiles, puis élargir l'écosystème pour ordinateur à l'aide de 'min-width'",
          "Supprimer complètement le CSS sur mobile pour n'afficher que du texte brut"
        ],
        correctAnswer: 2,
        explanation: "L'orientation Mobile-First crée une structure par défaut très légère et ergonomique pour mobile (0 à max-width...), puis exploite des '@media (min-width: ...)' pour distribuer des colonnes ou détails spécifiques sur écrans larges."
      },
      {
        id: "q11_4",
        question: "Quelle balise indispensable doit figurer dans le document HTML pour garantir le bon fonctionnement des règles responsives ?",
        options: [
          "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
          "<meta http-equiv=\"refresh\" content=\"30\">",
          "<link rel=\"dns-prefetch\" href=\"//fonts.googleapis.com\">",
          "<script src=\"responsive.js\"></script>"
        ],
        correctAnswer: 0,
        explanation: "La balise méta 'viewport' ordonne aux navigateurs mobiles d'adapter et configurer l'échelle d'affichage physique par rapport au pixel virtuel de l'écran."
      },
      {
        id: "q11_5",
        question: "Que désigne un 'Point de rupture' (Breakpoint) en design CSS ?",
        options: [
          "Un bug fatal du navigateur qui gèle l'affichage",
          "Une largeur spécifique en pixels choisie pour modifier et réadapter le comportement d'une interface",
          "Le moment où le fichier CSS pèse plus de 1 Mo",
          "Le bouton de coupure réseau pour tester le mode hors-ligne"
        ],
        correctAnswer: 1,
        explanation: "Un breakpoint est une largeur clé (ex: 768px, 1024px) où la structure de style bascule de façon intentionnelle pour satisfaire l'ergonomie."
      }
    ]
  },
  {
    id: "lesson-12",
    title: "CSS Grid : La Grille Bidimensionnelle",
    part: "Partie 3 : La Mise en page (Layout)",
    order: 12,
    content: `### 1. Qu'est-ce que le CSS Grid ?
Alors que Flexbox est formidable pour aligner des éléments sur **un seul axe** (Ligne ou colonne), **CSS Grid** est un système de mise en page ultra-puissant à **deux dimensions**. Il permet de concevoir simultanément des rangées et des colonnes complexes sans bidouille.

On l'active en déclarant \`display: grid;\` sur le parent.

---

### 2. Configurer des colonnes et des lignes
Pour structurer notre grille, on définit spécifiquement le squelette de nos colonnes à l'aide de la propriété \`grid-template-columns\`.

#### Exemple de grille à 3 colonnes égales :
\`\`\`css
.grid-container {
    display: grid;
    /* Créer 3 colonnes de largeurs différentes */
    grid-template-columns: 200px 1fr 2fr; 
}
\`\`\`

- **L'unité fractionnaire \`fr\`** : Propre à CSS Grid, elle correspond à « une part de l'espace restant disponible ». Dans le cas ci-dessus, après déduction de la colonne de \`200px\`, l'espace restant est divisé en 3 parts libres (1 + 2) : la deuxième colonne prend 1 part (1fr), la troisième prend 2 parts (2fr).

#### Le mot-clé magique repeat()
Si vous souhaitez aligner plusieurs colonnes identiques :
\`\`\`css
.gallery {
    display: grid;
    /* équivaut à écrire 1fr 1fr 1fr */
    grid-template-columns: repeat(3, 1fr);
    gap: 20px; /* Écartement vertical et horizontal entre chaque image */
}
\`\`\`

---

### 3. Positionner ses éléments (Grid Track-lines)
Chaque enfant d'une grille peut s'étendre sur plusieurs cellules à l'aide de la propriété \`grid-column\` ou \`grid-row\`.

\`\`\`css
/* Faire en sorte qu'une publicité prenne l'équivalent de 2 colonnes */
.ad-banner {
    grid-column: span 2;
}

/* Autre syntaxe de limites de lignes : ligne de début / ligne de fin */
.header-hero {
    grid-column: 1 / 4; /* S'étend de la première ligne verticale à la quatrième (prend 3 colonnes d'espace) */
}
\`\`\`

---

### 4. Différence majeure : Flexbox vs CSS Grid
- **Flexbox** : Approche unidimensionnelle (les éléments suivent un flux de ligne fluide idéal pour ranger des boutons, menus, ou alignements locaux).
- **CSS Grid** : Approche bidimensionnelle (idéale pour sculpter la structure globale d'une application entière, un tableau de bord, ou une galerie d'images asymétriques).`,
    questions: [
      {
        id: "q12_1",
        question: "Quelle différence distingue fondamentalement Flexbox du modèle CSS Grid ?",
        options: [
          "Flexbox n'est plus du tout lu par les navigateurs modernes",
          "Flexbox travaille principalement sur une dimension (une ligne OU une colonne), tandis que Grid maîtrise nativement l'alignement combiné à deux dimensions (lignes ET colonnes simultanées)",
          "CSS Grid requiert des bases de données SQL",
          "Flexbox ne gère pas les couleurs"
        ],
        correctAnswer: 1,
        explanation: "C'est la base sélective : s'il s'agit d'agencements bidimensionnels asymétriques, CSS Grid s'impose par sa capacité à tracer des coordonnées matricielles parfaites."
      },
      {
        id: "q12_2",
        question: "Que signifie et comment calcule-t-on l'unité relative 'fr' propre à CSS Grid ?",
        options: [
          "Une fraction de seconde pour le calcul du chargement",
          "Le pourcentage de pixel réel du cadre parent",
          "Une fraction de l'espace vide disponible résiduel à répartir équitablement",
          "Une police spéciale française"
        ],
        correctAnswer: 2,
        explanation: "L'unité fr (fraction) permet une division agile des pixels restants. Par exemple, une mise en page d'une barre de 1fr et un contenu de 3fr attribue 25% de l'espace à la première et 75% à la seconde."
      },
      {
        id: "q12_3",
        question: "Quelle instruction crée rapidement 4 colonnes régulières identiques se partageant uniformément l'espace ?",
        options: [
          "grid-template-columns: repeat(4, 1fr);",
          "grid-columns: 4 - evenly;",
          "grid-template-columns: repeat(1fr, 4);",
          "grid-layout-spread: 4x;"
        ],
        correctAnswer: 0,
        explanation: "Le raccourci repeat(nombre, taille) reproduit la valeur. Ainsi, repeat(4, 1fr) évite de répéter quatre fois de suite la mention 1fr."
      },
      {
        id: "q12_4",
        question: "Comment ordonner à un élément enfant de s'étirer sur précisément l'espace de trois colonnes horizontales de notre grille ?",
        options: [
          "grid-column: span 3;",
          "grid-span: 3cols;",
          "column-width: multiply(3);",
          "grid-row: span 3;"
        ],
        correctAnswer: 0,
        explanation: "La règle grid-column: span 3; indique au module de s'étaler sur la largeur de 3 cellules de colonnes contiguës de son conteneur grid."
      },
      {
        id: "q12_5",
        question: "Quelle propriété permet d'ajuster simultanément les espaces verticaux et horizontaux séparant chaque cellule d'un CSS Grid ?",
        options: [
          "grid-margin",
          "gap",
          "cell-spacing",
          "padding-grid"
        ],
        correctAnswer: 1,
        explanation: "La propriété gap s'occupe de gérer de larges caniveaux entre les lignes et colonnes de votre grille, vous évitant de vous emmêler les pinceaux avec des marges externes asymétriques."
      }
    ]
  },
  {
    id: "lesson-13",
    title: "Pseudo-classes & États de ciblage",
    part: "Partie 4 : Dynamisme & Finitions",
    order: 13,
    content: `### 1. Les Pseudo-classes, qu'est-ce que c'est ?
Une **pseudo-classe** est un mot-clé que l'on ajoute à la fin de notre sélecteur classique pour cibler l'élément HTML dans un **état spécifique** (comme le survol de la souris, la sélection clavier, ou sa position dans l'arbre).

La syntaxe comporte toujours un signe **deux-points** \`:\` entre le sélecteur et la pseudo-classe :

\`\`\`css
sélecteur:pseudo-classe {
    propriété: valeur;
}
\`\`\`

---

### 2. Les États Interactifs importants

#### A. Le survol : :hover
S'enclenche immédiatement lorsque le pointeur de la souris (curseur) survole l'élément. Idéal pour donner un rendu réactif aux boutons ou liens du site :

\`\`\`css
.btn-submit {
    background-color: #3b82f6;
    transition: background-color 0.2s;
}

.btn-submit:hover {
    background-color: #1d4ed8; /* Couleur de bleu plus sombre au survol */
    cursor: pointer;
}
\`\`\`

#### B. La sélection formulaire : :focus
S'applique lorsqu'un champ de formulaire (\`<input>\`, \`<textarea>\`) est actif ou sélectionné par l'utilisateur (qu'il clique dedans ou s'y positionne grâce à la touche Tabulation du clavier).

C'est un élément pivot pour **l'accessibilité numérique** (indiquer visuellement et clairement où l'utilisateur se trouve dans la navigation) :

\`\`\`css
input:focus {
    outline: 2px solid #3b82f6;
    background-color: #eff6ff; /* Légère coloration bleutée de fond */
}
\`\`\`

#### C. Le clic actif : :active
S'active au moment même où l'utilisateur presse activement le clic gauche de sa souris sur l'élément (avant de relacher le bouton). Utile pour créer un effet d'enfoncement physique du bouton :

\`\`\`css
.btn-submit:active {
    transform: scale(0.98); /* Rétrécit très légèrement le bouton */
}
\`\`\`

---

### 3. Les sélecteurs de position sémantiques

- \`:first-child\` : Cible le premier enfant de son conteneur.
- \`:last-child\` : Cible le tout dernier enfant.
- \`:nth-child(n)\` : Cible le $n$-ième élément. On peut lui passer des valeurs précises ou des mots clés comme \`odd\` (impairs) et \`even\` (pairs).

\`\`\`css
/* Appliquer un fond blanc cassé une ligne sur deux d'un tableau */
tr:nth-child(even) {
    background-color: #f8fafc;
}
\`\`\``,
    questions: [
      {
        id: "q13_1",
        question: "Quelle pseudo-classe CSS est l'outil indispensable pour styliser l'apparence réactive d'une carte au passage du curseur de la souris ?",
        options: [
          ":active",
          ":hover",
          ":focus",
          ":visited"
        ],
        correctAnswer: 1,
        explanation: ":hover intercepte spécifiquement l'événement physique du survol du curseur sur un élément HTML de vélosité."
      },
      {
        id: "q13_2",
        question: "Quelle pseudo-classe s'active sur un champ textuel (input) dès lors qu'un internaute clique dessus pour y renseigner ses données ?",
        options: [
          ":focus",
          ":hover",
          ":target",
          ":checked"
        ],
        correctAnswer: 0,
        explanation: ":focus indique au navigateur quel élément de texte possède actuellement le focus logiciel d'écriture ou d'interaction clavier active."
      },
      {
        id: "q13_3",
        question: "Quelle pseudo-classe permet de configurer un style d'arrière-plan différent pour un élément sur deux (les lignes paires) dans une longue liste ?",
        options: [
          ":nth-child(2x);",
          ":nth-child(even)",
          ":nth-child(odd)",
          ":last-child"
        ],
        correctAnswer: 1,
        explanation: ":nth-child(even) (even = pair) sélectionne les instances paires (2, 4, 6, etc.), tandis que :nth-child(odd) (odd = impair) gère la sélection inverse."
      },
      {
        id: "q13_4",
        question: "Comment s'appelle l'état de clic actif temporaire (entre le moment où l'utilisateur enfonce et relache le bouton de la souris) ?",
        options: [
          ":hover",
          ":focus",
          ":active",
          ":link"
        ],
        correctAnswer: 2,
        explanation: "La pseudo-classe :active correspond à cette fraction de seconde de pression du clic physique où l'on stylise habituellement l'effet de bouton enfoncé."
      },
      {
        id: "q13_5",
        question: "Comment écrit-on la déclaration correcte pour peindre en vert uniquement le tout premier paragraphe d'un conteneur ?",
        options: [
          "p:first-child { color: green; }",
          "p:one { color: green; }",
          "p::first { color: green; }",
          "p:children(1) { color: green; }"
        ],
        correctAnswer: 0,
        explanation: ":first-child filtre et cible spécifiquement la première boîte de type paragraphe qui réside au tout début de son élément parent."
      }
    ]
  },
  {
    id: "lesson-14",
    title: "Transitions & Animations CSS keyframes",
    part: "Partie 4 : Dynamisme & Finitions",
    order: 14,
    content: `### 1. Ajouter du mouvement au CSS
Pendant des années, la moindre animation sur le web réclamait de lourds scripts JavaScript. Le CSS moderne inclut désormais son propre moteur d'animation, fluide, économe en ressources processeur (car géré directement par le processeur graphique GPU).

---

### 2. Les Transitions fluides
Une **transition** permet d'adoucir le basculement d'une valeur de style à une autre (par exemple, lors d'un passage au survol \`:hover\`). Au lieu d'avoir un changement sec et instantané, le navigateur interpole les étapes sur un laps de temps défini.

\`\`\`css
/* Syntaxe : transition: [property] [duration] [timing-function] [delay] */
.btn-animate {
    background-color: #10b981; /* Vert */
    transform: scale(1);
    
    /* Définir une transition harmonieuse */
    transition: background-color 0.3s ease-in-out, transform 0.3s ease-in-out;
}

.btn-animate:hover {
    background-color: #047857; /* Vert foncé */
    transform: scale(1.05);     /* Léger zoom */
}
\`\`\`

- **ease-in-out** : Définit la courbe d'accélération (débute lentement, accélère au milieu, ralentit à la fin).
- **0.3s** : Durée de 0.3 seconde (soit 300 millisecondes).

---

### 3. Les Animations complexes : @keyframes
Si vous souhaitez concevoir des boucles perpétuelles (comme un spinner de chargement) ou des scénarios à étapes multiples impossibles en transitions de sursol, vous faites appel aux **Animations CSS** via la directive \`@keyframes\` (trames clés).

#### Étape A : Définir le scénario d'animation
On utilise des pourcentages (\`0%\` pour le début, \`100%\` pour la fin) pour tracer la chorégraphie :

\`\`\`css
@keyframes sonarEffect {
    0% {
        transform: scale(0.95);
        opacity: 0.5;
    }
    50% {
        transform: scale(1);
        opacity: 1; /* Pleine visibilité à mi-parcours */
    }
    100% {
        transform: scale(0.95);
        opacity: 0.5;
    }
}
\`\`\`

#### Étape B : Lancer l'animation sur votre cible
On affecte la directive d'exécution \`animation\` sur le sélecteur concerné :

\`\`\`css
.badge-live {
    /* Nom de l'animation, durée totale, boucle mathématique infinie */
    animation: sonarEffect 2s ease-in-out infinite;
}
\`\`\``,
    questions: [
      {
        id: "q14_1",
        question: "Quelle propriété CSS permet de lisser et d'échelonner temporellement le changement visuel provoqué par un survol :hover ?",
        options: [
          "transform-behavior",
          "transition",
          "animation-keyframe",
          "delay-effect"
        ],
        correctAnswer: 1,
        explanation: "La transition insère une régulation chronologique à l'écran : le navigateur interpole fluidement les coloris ou transformations d'une boîte."
      },
      {
        id: "q14_2",
        question: "Quelle directive globale CSS est requise pour rédiger les étapes multiples d'une animation graphique complexe ?",
        options: [
          "@keyframes",
          "@animation",
          "@steps",
          "@motion-scheme"
        ],
        correctAnswer: 0,
        explanation: "@keyframes configure le script de dessin, décrétant d'après des jalons temporels en pourcentage (0% à 100%) l'évolution de nos attributs."
      },
      {
        id: "q14_3",
        question: "Comment lancer en boucle perpétuelle infinie une animation nommée 'spin' durant 3 secondes en vitesse linéaire ?",
        options: [
          "animation: spin 3s linear infinite;",
          "animation-loop: true; name: spin 3s;",
          "keyframes-run: spin(3s, loop);",
          "transform: spin 3s loop;"
        ],
        correctAnswer: 0,
        explanation: "Le paramétrage abrégé complet réclame : le nom du keyframe (spin), la durée (3s), le profil de vitesse (linear), et le jeton de boucle (infinite)."
      },
      {
        id: "q14_4",
        question: "Quel terme clé est utilisé pour décrire une courbe de vitesse de transition démarrant lentement, accélérant, puis ralentissant à sa fin ?",
        options: [
          "linear",
          "step-end",
          "ease-in-out",
          "instant"
        ],
        correctAnswer: 2,
        explanation: "ease-in-out (facilité entrée-sortie) offre l'accélération la plus organique et agréable à l'œil d'un point de vue d'ergonomie."
      },
      {
        id: "q14_5",
        question: "La transition de la propriété complexe 'transform' (comme une translation ou une rotation) procure-t-elle généralement de meilleures performances que celle du 'margin-left' ?",
        options: [
          "Non, c'est identique",
          "Oui, car 'transform' est déporté sur la puce de traitement 3D (carte graphique GPU) sans bousculer le reste de la disposition globale de la page",
          "Non, 'transform' consomme 10 fois plus de bande passante web",
          "Les transitions de transformation sont interdites sur Chrome"
        ],
        correctAnswer: 1,
        explanation: "Animer des marges décale physiquement toute la page à chaque frame, provoquant des calculs intensifs de recalcul de mise en page (reflow). Manipuler des transitions 'transform' s'exécute directement sur la carte graphique avec une fluidité absolue de 60fps."
      }
    ]
  }
];
