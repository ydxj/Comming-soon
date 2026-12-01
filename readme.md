# DigiStudio.dev — page de lancement

Page d’attente élégante pour DigiStudio, studio digital indépendant. Le site est
réalisé en HTML, CSS et JavaScript natifs, sans outil de compilation ni dépendance
à installer.

## Lancer le site

Ouvrez `index.html` dans un navigateur. Pour utiliser un serveur local, lancez-en
un depuis ce dossier et ouvrez l’adresse indiquée.

## Structure

- `index.html` — contenu français et structure accessible de la page
- `style.css` — identité visuelle, composants et mises en page adaptatives
- `app.js` — animation légère du fond canvas
- `assets/digistudio-logo.png` — logo fourni pour DigiStudio
- `assets/digistudio-favicon.svg` — icône d’onglet DigiStudio
- `assets/digistudio-touch-icon.png` — icône pour l’écran d’accueil mobile
- `assets/digistudio-share.png` — image d’aperçu pour les liens partagés

## Personnalisation

Le texte principal et les services se modifient dans `index.html`. Les couleurs,
la typographie et les points de rupture se trouvent dans `style.css`. Le fond
animé peut être ajusté dans `app.js`; l’animation respecte le réglage de réduction
des mouvements du navigateur.

Les balises Open Graph et Twitter Card de `index.html` contrôlent l’aperçu du lien
dans WhatsApp et les réseaux sociaux. Gardez l’image sous `/assets/` à la racine
du domaine et actualisez le cache d’aperçu de la plateforme après un changement.

Les polices sont chargées depuis Google Fonts. En cas d’indisponibilité, des
polices système de remplacement sont utilisées.
