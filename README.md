# CapyBarena 🦫⚔️

TierMaker rencontre CapyBeats : au lieu de glisser-déposer des éléments dans des lignes S/A/B/C/D, deux éléments s'affrontent en duel, tu tapes sur ton préféré, et la tier list se génère toute seule à la fin du tournoi.

## Fonctionnalités

- **10 thèmes prêts à jouer** : Ma collection de jeux de société (62 jeux), Rock/Metal, Variété française, Rap FR, Rap US, Années 80, Pop, Électro, Mangas cultes, Films cultes.
- **Taille de bracket** au choix : 8, 16, 32 ou tous les éléments.
- **Duels** : tape sur ton préféré, bouton **Annuler** pour revenir en arrière.
- **Tier list S → D** générée selon le tour d'élimination (champion en S, finaliste en A, demi-finalistes en B, quarts en C, le reste en D).
- **Mes tier lists** : enregistre tes résultats (stockés dans le navigateur, localStorage).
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

Site statique (Vite), déployé sur Vercel. Aucune clé, aucun backend : les tournois perso et tier lists vivent dans le localStorage du navigateur.
