🎮 Tetris Arena – API Backend
📌 Vision du projet

Tetris Arena est une application full-stack développée dans un cadre académique.

L’objectif de ce backend est de fournir :

La persistance des parties de Tetris

La récupération de l’historique d’un joueur

Un système de classement (meilleur score par joueur)

Une architecture propre et scalable (MVC + Service + Repository + DTO)

Le backend a été conçu pour être facilement analysé en termes de :

Convention de nommage

Séparation des responsabilités

Architecture en couches

Validation et gestion des erreurs

🏗️ Architecture

Le backend suit une architecture en couches, inspirée du pattern MVC.

Structure du projet
src/
 ├── config/
 ├── modules/
 │    ├── game/
 │    │     ├── game.controller.ts
 │    │     ├── game.service.ts
 │    │     ├── game.repository.ts
 │    │     ├── game.dto.ts
 │    │     └── game.routes.ts
 │    ├── leaderboard/
 │
 ├── shared/
 │    ├── errors/
 │    └── middlewares/
 ├── app.ts
 └── server.ts

🧱 Responsabilités des couches
Controller

Gère la couche HTTP

Récupère les requêtes

Retourne les réponses HTTP

Ne contient aucune logique métier

Service

Contient la logique métier

Applique les règles du domaine

Transforme les entités en DTO

Repository

Responsable uniquement de l’accès à la base de données

Utilise Prisma ORM

Ne contient aucune logique métier

DTO (Data Transfer Objects)

Définit la structure des données en entrée et sortie

Utilisé pour la validation

Empêche d’exposer directement le modèle de base de données

🛠️ Stack technique

Node.js

Express

TypeScript

Prisma ORM (v7)

SQLite (développement local)

Zod (validation)

dotenv (variables d’environnement)

🗄️ Modèle de base de données
Game
Champ	Type
id	String
playerName	String
score	Int
lines	Int
level	Int
durationMs	Int
createdAt	DateTime

Des index sont appliqués sur :

playerName

score

createdAt

🚀 Endpoints API
Vérification de l’état du serveur
GET /health


Réponse :

{ "status": "ok" }

Créer une partie
POST /api/games


Body :

{
  "playerName": "Smail",
  "score": 1200,
  "lines": 10,
  "level": 3,
  "durationMs": 180000
}


Réponse :

{
  "id": "...",
  "playerName": "Smail",
  "score": 1200,
  "lines": 10,
  "level": 3,
  "durationMs": 180000,
  "createdAt": "2026-02-16T..."
}


Les erreurs de validation retournent :

400 Bad Request

Récupérer les parties d’un joueur
GET /api/games?player=Smail&limit=10


Réponse :

{
  "items": [...]
}

Classement (Leaderboard)
GET /api/leaderboard?limit=10


Retourne le meilleur score par joueur.

Réponse :

{
  "items": [
    {
      "playerName": "Smail",
      "bestScore": 2000,
      "lastPlayedAt": "..."
    }
  ]
}

🔎 Validation et gestion des erreurs

Zod est utilisé pour valider les requêtes entrantes

Une classe HttpError permet de gérer les erreurs contrôlées

Un middleware centralise la gestion des erreurs

Les erreurs de validation retournent HTTP 400

Les erreurs inattendues retournent HTTP 500

🧪 Lancer le projet
npm install
npx prisma migrate dev
npm run dev


Le serveur démarre sur :

http://localhost:4000

📐 Choix de conception

SQLite a été choisi pour sa simplicité et sa portabilité.

Prisma ORM a été sélectionné pour la sécurité de typage et la maintenabilité.

Les DTO évitent d’exposer directement les modèles de base de données.

La logique métier est isolée dans les Services.

Les Repositories abstraient la persistance des données.

Cette conception rend le projet :

Scalable

Testable

Facile à analyser

Facile à faire évoluer

🎯 Améliorations futures

Système d’authentification

WebSocket pour classement en temps réel

Tests unitaires (couche Service)

Support Docker

Pagination avec total count

✅ État actuel du backend

Validation fonctionnelle

Persistance en base fonctionnelle

Logique de classement fonctionnelle

Architecture propre respectée
