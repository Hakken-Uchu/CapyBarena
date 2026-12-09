# CapyBarena 🦫⚔️

Deux éléments s'affrontent en duel, tu tapes sur ton préféré, et le classement complet se génère tout seul à la fin du tournoi, du 1er au dernier, avec podium pour les trois premiers.

## Fonctionnalités

- **61 thèmes préparés** : les thèmes basiques (jeux de société, musique, bouffe, boissons, fast-food, films, séries, mangas, jeux vidéo, sports, animaux, desserts, collection MyLudo) plus une grande bibliothèque de variantes (jeux vidéo rétro, consoles, musique par décennie/genre, cuisines du monde, films par genre, animés, villes, pays, métiers, couleurs, marques, applis…).
- **Décris ton thème** : écris par exemple « je veux un thème jeux vidéo rétro », choisis 8/16/32 éléments, le site trouve le thème préparé le plus proche (mots-clés, synonymes, tolérance aux fautes et accents) ou propose les 3 plus proches. Aucune IA payante.
- **Partage de thèmes perso** : bouton 🔗 qui génère un lien encodant le thème ; la personne qui l'ouvre le récupère dans sa bibliothèque locale. Pas de bibliothèque publique centralisée (pas de modération possible sans backend dédié).
- **DA arène antique / spartiate** : bronze, rouge sombre, pierre et sable, mascotte capybara spartiate (casque à crête, cape rouge, bouclier et lance, orange sur la tête).
- **Taille de bracket** au choix : 8, 16, 32 ou tous les éléments.
- **Duels** : tape sur ton préféré, bouton **Annuler** pour revenir en arrière.
- **Classement classique** du 1er au dernier, podium pour les trois premiers, généré selon le tour d'élimination puis le nombre de victoires.
- **Mes classements** : enregistre tes résultats (stockés dans le navigateur, localStorage).
- **Créer ton tournoi (mobile d'abord)** : un seul écran, ajout par Entrée ou bouton +, collage en masse détecté (lignes ou virgules), compteur et bracket possible en direct, suppression en un tap, doublons ignorés, images 100 % optionnelles et ajoutées par la personne (📷 sur chaque élément : depuis l’appareil, compressée dans le navigateur, ou lien d’image ; aperçu, remplacement et retrait en un tap ; aucune image automatique sur les thèmes préparés), bouton Lancer toujours visible dès 4 éléments, brouillon sauvegardé automatiquement.

- **Installable en appli (PWA)** : bouton « 📲 Installer l'app » toujours visible (invite native Chrome si disponible, sinon instructions ⋮ → Installer l'application), manifest standalone aux couleurs bronze/rouge sombre, icônes mascotte spartiate 192/512 + maskable (générées au build par `scripts/generate-icons.mjs`, sans dépendance), service worker network-first (jamais de version périmée en ligne, cache en secours hors-ligne).

## Lancer en local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Site statique (Vite), déployé sur Vercel. Aucune clé, aucun backend : les tournois perso et classements vivent dans le localStorage du navigateur.
