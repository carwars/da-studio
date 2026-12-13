# DA Studio · 0.1.0

Prototype de navigation unifiée Discipline Athletic, sans base de données centrale.

## Parcours de test

1. Ouvrir Programme, ajouter une séance et la nommer « Test haut du corps ».
2. Ouvrir Exercices dans la barre du studio, puis revenir à Programme.
3. Vérifier la séance, passer à Nutrition et revenir par Accueil ou Modules.
4. Essayer le champ de recherche avec « evolution » et le bouton Retour du navigateur.

## Fonctionnement

Les douze applications GitHub Pages sont chargées à la demande dans des cadres conservés pendant la vie de l’onglet. Les dépôts sources et le portail restent indépendants. Les modules conservent leurs mécanismes de stockage. Pas de transfert automatique des données ni de compte partagé. Utiliser des données fictives. Exporter le travail avant de quitter, actualiser ou ouvrir un outil séparément.

## Publication

GitHub Pages → Deploy from a branch → main → / (root). Aucun build. Connexion requise pour le logo et les modules. En local, lancer `python -m http.server 8000` puis ouvrir http://localhost:8000.

## Fichiers du prototype

- `index.html` — accueil, navigation et recherche
- `assets/studio.css` — thème et mise en page adaptative
- `assets/studio.js` — navigation et chargement des 12 applications hébergées séparément
- `assets/horizon.webp`, `assets/logo-da.png`, `assets/da-favicon.ico` — visuels locaux
