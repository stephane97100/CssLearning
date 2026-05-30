/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface PlaygroundTemplate {
  initialHTML: string;
  initialCSS: string;
  instructions: string;
}

export const playgroundTemplates: Record<string, PlaygroundTemplate> = {
  "lesson-1": {
    initialHTML: `<h1>Bienvenue sur mon site !</h1>`,
    initialCSS: `h1 {\n  color: #3b82f6;\n  text-align: center;\n  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);\n}`,
    instructions: "Changez la valeur de color en 'violet' ou 'crimson' pour observer le titre se peindre en temps réel !"
  },
  "lesson-2": {
    initialHTML: `<div class="compat-box">Compatibilité CSS</div>`,
    initialCSS: `.compat-box {\n  background: -webkit-linear-gradient(45deg, #f43f5e, #3b82f6);\n  background: linear-gradient(45deg, #f43f5e, #3b82f6);\n  padding: 15px 30px;\n  border-radius: 8px;\n  text-align: center;\n  font-weight: bold;\n  color: white;\n}`,
    instructions: "Ce bouton utilise des styles de dégradés expérimentaux. Changez les couleurs du dégradé (ex: de #f43f5e à #eab308) !"
  },
  "lesson-3": {
    initialHTML: `<p id="unique-msg" class="normal-class">Ciblez-moi !</p>`,
    initialCSS: `p {\n  color: gray;\n}\n.normal-class {\n  color: skyblue;\n}\n#unique-msg {\n  color: coral;\n  font-size: 20px;\n  font-weight: bold;\n}`,
    instructions: "Expérimentez avec la spécificité des sélecteurs. Si vous commentez ou supprimez de la feuille la règle de l'identifiant ID (#unique-msg), observez quelle couleur prend le texte !"
  },
  "lesson-4": {
    initialHTML: `<button class="btn-var">Bouton de marque</button>`,
    initialCSS: `:root {\n  --brand-color: #ec4899;\n  --brand-padding: 12px 24px;\n}\n.btn-var {\n  background-color: var(--brand-color);\n  padding: var(--brand-padding);\n  border: none;\n  color: white;\n  font-weight: bold;\n  border-radius: 6px;\n  cursor: pointer;\n}`,
    instructions: "Modifier la variable globale --brand-color à #10b981 (Vert émeraude) pour rethémer instantanément le bouton !"
  },
  "lesson-5": {
    initialHTML: `<div class="box-model-demo">Modèle de boîte</div>`,
    initialCSS: `.box-model-demo {\n  width: 150px;\n  background-color: #3b82f6;\n  color: white;\n  border: 10px solid #ffffff;\n  padding: 20px;\n  margin: 10px;\n  box-sizing: border-box;\n}`,
    instructions: "Basculez 'box-sizing: border-box;' vers 'content-box' et observez à quel point la taille visible de la boîte s'étend à l'écran !"
  },
  "lesson-6": {
    initialHTML: `<p class="typo-text">Le style et l'accessibilité</p>`,
    initialCSS: `.typo-text {\n  font-size: 1.5rem;\n  font-weight: 500;\n  line-height: 1.8;\n  text-align: center;\n  letter-spacing: 2px;\n  color: #ffffff;\n}`,
    instructions: "Changez la taille d'écriture (font-size) à '2.5rem' ou l'espacement des lettres (letter-spacing) à '5px' !"
  },
  "lesson-7": {
    initialHTML: `<div class="circle-box">Avatar</div>`,
    initialCSS: `.circle-box {\n  width: 100px;\n  height: 100px;\n  background-color: #f59e0b;\n  color: white;\n  font-weight: bold;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  border-radius: 50%;\n  border: 4px solid white;\n}`,
    instructions: "Ajustez le border-radius à '15px' ou '0' pour voir la photo ou le bloc se métamorphoser en carré !"
  },
  "lesson-8": {
    initialHTML: `<div class="parent-relative"><div class="badge-absolute">Badge</div>Contenu</div>`,
    initialCSS: `.parent-relative {\n  position: relative;\n  width: 200px;\n  height: 100px;\n  background-color: #334155;\n  border-radius: 8px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  color: white;\n}\n.badge-absolute {\n  position: absolute;\n  top: -10px;\n  right: -10px;\n  background-color: #ef4444;\n  color: white;\n  font-size: 11px;\n  padding: 4px 8px;\n  border-radius: 20px;\n}`,
    instructions: "Modifiez top ou right (ex: bottom: -10px; left: -10px;) pour repasser le badge rouge dans un autre angle !"
  },
  "lesson-9": {
    initialHTML: `<div class="flex-box"><div class="item">1</div><div class="item">2</div><div class="item">3</div></div>`,
    initialCSS: `.flex-box {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-around;\n  align-items: center;\n  width: 250px;\n  height: 80px;\n  background-color: #1e293b;\n  border-radius: 8px;\n}\n.item {\n  background-color: #3b82f6;\n  color: white;\n  padding: 10px 15px;\n  border-radius: 4px;\n  font-weight: bold;\n}`,
    instructions: "Changez 'justify-content: space-around;' en 'space-between' ou 'center' !"
  },
  "lesson-10": {
    initialHTML: `<nav class="sandbox-nav"><div class="logo">Logo</div><ul class="links"><li>Accueil</li><li>Cours</li></ul></nav>`,
    initialCSS: `.sandbox-nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background-color: #1e293b;\n  padding: 10px 20px;\n  width: 260px;\n  border-radius: 6px;\n  color: white;\n}\n.links {\n  display: flex;\n  list-style: none;\n  gap: 15px;\n  margin: 0;\n  padding: 0;\n}`,
    instructions: "Ajustez 'gap: 15px;' en un écartement plus large ou remplacez 'justify-content: space-between;' par 'center' !"
  },
  "lesson-11": {
    initialHTML: `<div class="resp-box">Écran Large ou Étroit (Mobiles) ?</div>`,
    initialCSS: `.resp-box {\n  background-color: #475569;\n  padding: 15px;\n  border-radius: 6px;\n  text-align: center;\n  font-weight: bold;\n  color: white;\n}\n/* Note: Le cadre de prévisualisation à droite fait moins de 500px, cette règle s'active ! */\n@media (max-width: 500px) {\n  .resp-box {\n    background-color: #e11d48;\n    font-size: 13px;\n  }\n}`,
    instructions: "Une règle @media prend effet. Modifiez l'arrière-plan du bloc en changeant background-color sous la règle @media !"
  },
  "lesson-12": {
    initialHTML: `<div class="grid-box"><div class="grid-item">A</div><div class="grid-item">B</div><div class="grid-item">C</div><div class="grid-item">D</div></div>`,
    initialCSS: `.grid-box {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 10px;\n  width: 200px;\n}\n.grid-item {\n  background-color: #3b82f6;\n  color: white;\n  padding: 15px;\n  border-radius: 6px;\n  text-align: center;\n  font-weight: bold;\n}`,
    instructions: "Transformez-le en une grille à 3 colonnes en modifiant grid-template-columns par 'repeat(3, 1fr)' !"
  },
  "lesson-13": {
    initialHTML: `<input type="text" placeholder="Cliquez-moi..." class="sandbox-input">`,
    initialCSS: `.sandbox-input {\n  padding: 10px 15px;\n  border-radius: 6px;\n  border: 1px solid #475569;\n  background-color: #0b0f19;\n  color: white;\n  width: 80%;\n  transition: all 0.3s;\n}\n.sandbox-input:focus {\n  outline: none;\n  border-color: #3b82f6;\n  box-shadow: 0 0 8px rgba(59, 130, 246, 0.5);\n  background-color: #0f172a;\n}`,
    instructions: "Focussez le champ de saisie dans l'aperçu à droite pour apprécier l'ombre et la bordure en action ! Modifiez la couleur d'ombres !"
  },
  "lesson-14": {
    initialHTML: `<div class="spin-box">🌀</div>`,
    initialCSS: `.spin-box {\n  font-size: 40px;\n  text-align: center;\n  animation: spin-animation 2s linear infinite;\n}`,
    instructions: "Accélérez la vitesse de rotation en réduisant 2s (ex: 0.5s pour de la vitesse maximale) !"
  }
};
