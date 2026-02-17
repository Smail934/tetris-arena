🎮 Tetris Arena – Frontend (React)
📌 Présentation

Le frontend de Tetris Arena est une application React développée en TypeScript.

Il permet :

De jouer à une partie de Tetris directement dans le navigateur

D’enregistrer les scores en base de données via l’API backend

De consulter l’historique des parties

D’afficher un classement des meilleurs scores

Le frontend est conçu pour être :

Modulaire

Lisible

Typé strictement

Séparé de la logique métier backend

🏗️ Architecture Frontend

Le projet suit une organisation orientée feature-based structure :

src/
 ├── app/
 │    └── router.tsx
 │
 ├── pages/
 │    ├── PlayPage.tsx
 │    ├── LeaderboardPage.tsx
 │    └── GamesHistoryPage.tsx
 │
 ├── features/
 │    ├── api/
 │    │     ├── httpClient.ts
 │    │     └── gameApi.ts
 │    │
 │    └── tetris/
 │          ├── domain/
 │          │     ├── grid.ts
 │          │     └── tetromino.ts
 │          │
 │          ├── hooks/
 │          │     └── useTetrisGame.ts
 │          │
 │          └── components/
 │                ├── TetrisBoard.tsx
 │                ├── NextPiece.tsx
 │                └── TetrominoPreview.tsx
 │
 ├── shared/
 │    └── Nav.tsx
 │
 ├── main.tsx
 └── index.css

🧠 Séparation des responsabilités
📦 Domain (Logique métier du jeu)

Contient :

Les définitions des pièces (SHAPES)

Les couleurs des tetrominos

La logique de collision

La gestion de la grille

La suppression des lignes

⚠️ Aucun code React dans cette couche.

🔁 Hook useTetrisGame

Ce hook encapsule :

L’état du jeu (grid, active piece, score, level, lines)

La gestion des mouvements

La rotation

La gravité (tick)

Le game over

Le calcul de la durée

Cela permet :

De séparer la logique du rendu UI

De rendre le moteur testable et indépendant

D’avoir un composant PlayPage plus lisible

🎨 Components

Les composants sont responsables uniquement de l’affichage :

TetrisBoard → affiche la grille

TetrominoPreview → rend une pièce dans une mini-grille

NextPiece → affiche la prochaine pièce

Nav → navigation principale

Ils ne contiennent pas de logique métier.

🌐 API Layer

features/api/ contient :

httpClient.ts → gestion centralisée des requêtes fetch

gameApi.ts → fonctions typées :

createGame

getLeaderboard

getGamesByPlayer

Avantages :

Séparation claire API / UI

Typage strict des DTO

Gestion centralisée des erreurs HTTP

🎮 Fonctionnalités du jeu

Grille 10x20

7 Tetrominos (I, O, T, S, Z, J, L)

Rotation

Déplacement gauche / droite

Soft drop

Hard drop

Suppression des lignes

Système de score

Gestion du niveau

Game Over

Enregistrement du score via API

Preview de la prochaine pièce

🎨 Gestion des styles

Le projet utilise :

CSS global (index.css)

Styles inline typés via React.CSSProperties

Design dark mode cohérent

Le layout est full-screen et responsive.

🔌 Intégration Backend

Le frontend communique avec le backend via :

/api/games
/api/leaderboard


Un proxy Vite est configuré :

server: {
  proxy: {
    "/api": "http://localhost:4000"
  }
}


Cela évite les problèmes de CORS en développement.

🛠️ Stack Technique

React 18

TypeScript strict

Vite

React Router

Fetch API

Architecture feature-based

🚀 Lancer le projet
npm install
npm run dev


Application disponible sur :

http://localhost:5173


⚠️ Le backend doit être lancé sur le port 4000.

📐 Choix de conception

Séparation Domain / UI pour isoler la logique du jeu

Hook personnalisé pour centraliser l’état

Typage strict pour éviter les erreurs runtime

Structure par features pour scalabilité

Composants réutilisables pour la preview des pièces

🎯 Améliorations possibles

Pause

Ghost piece

Hold piece

Animations de ligne

Sons

Tests unitaires du moteur

Mode multijoueur

✅ État actuel

Jeu jouable

Sauvegarde fonctionnelle

Leaderboard fonctionnel

Architecture propre

Code typé strictement
