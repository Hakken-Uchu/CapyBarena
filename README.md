# CapyBarena 🦫⚔️

Deux éléments s'affrontent en duel, tu tapes sur ton préféré, et le classement complet se génère tout seul à la fin du tournoi, du 1er au dernier, avec podium pour les trois premiers.

## Fonctionnalités

- **Thèmes basiques grand public** : Jeux de société, Musique, Bouffe, Boissons, Fast-food, Films, Séries, Mangas, Jeux vidéo, Sports, Animaux, Desserts, plus Ma collection de jeux de société (62 jeux) en bonus.
- **DA arène antique / spartiate** : bronze, rouge sombre, pierre et sable, mascotte capybara spartiate (casque à crête, cape rouge, bouclier et lance, orange sur la tête).
- **Taille de bracket** au choix : 8, 16, 32 ou tous les éléments.
- **Duels** : tape sur ton préféré, bouton **Annuler** pour revenir en arrière.
- **Classement classique** du 1er au dernier, podium pour les trois premiers, généré selon le tour d'élimination puis le nombre de victoires.
- **Mes classements** : enregistre tes résultats (stockés dans le navigateur, localStorage).
- **Créer ton tournoi** : titre + éléments en texte en masse (un par ligne) ou un par un, avec image optionnelle par élément. Tes tournois sont stockés localement et supprimables.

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
