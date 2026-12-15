# ⚽ R1T — Le foot simple, rapide et efficace

> **R1T** est une plateforme mobile-first conçue pour la communauté du football amateur (street football, city-stades, Five). Elle permet de trouver, rejoindre et organiser des matchs en un clin d’œil, sans les tracas de logistique habituels.

[![CI](https://github.com/radji-yanis/R1T/actions/workflows/ci.yml/badge.svg)](https://github.com/radji-yanis/R1T/actions/workflows/ci.yml)

---

## Contexte & Objectif

### Le problème actuel

Organiser une session de football amateur relève souvent du parcours du combattant :

- **Désorganisation :** Groupes de messagerie saturés, informations perdues et manque de suivi.
- **Imprévus :** Les désistements de dernière minute qui font annuler les matchs faute de joueurs.
- **Isolement :** Difficulté pour un joueur seul de s'intégrer ou de trouver des sessions disponibles près de chez lui.

### La solution R1T

L’objectif est de centraliser et de fluidifier le processus en proposant une expérience dédiée à la pratique :

- Permettre aux joueurs de trouver instantanément une session locale.
- Offrir aux organisateurs un outil clé en main pour gérer les inscriptions et la complétude de leurs matchs.
- Créer une identité communautaire forte via des profils personnalisés.

---

## Fonctionnalités de la V1

L'ensemble de ces fonctionnalités a été pensé pour répondre au cycle naturel d'une session, de la création à la composition des équipes :

### 1. Identification & Communauté

- **Authentification sécurisée :** Inscription et connexion via un formulaire épuré.
- **Profil de joueur unique :**
  - Personnalisation grâce à une galerie d’avatars illustrés de style urbain.
  - Renseignements essentiels : Pseudo, email et **style de jeu/poste de prédilection** (ex: _Dernier rempart_, pivot, etc.).
  - Édition rapide du profil et déconnexion sécurisée.

### 2. Recherche & Géolocalisation

- **Feed des matchs ouverts :** Liste de l'ensemble des sessions disponibles présentées sous forme de cartes d'information claires (titre, lieu, créneau horaire, jauge de places).
- **Filtres rapides :** Recherche temporelle (_Cette semaine_) et par format (_Type de match_).
- **Rayon de recherche :** Système d'ajustement du périmètre de recherche (rayon en km) autour d'une adresse pour ne manquer aucune opportunité locale.

### 3. Gestion des Matchs ("Mes Matchs")

- **Tableau de bord scindé :**
  - **"J'organise"** : Centralise tous les matchs créés par le joueur, avec la possibilité de gérer l'organisation ou d'annuler une partie.
  - **"Je joue"** : Permet de suivre les matchs rejoints et de s'y préparer.
- **Nouveau Match :** Formulaire de création rapide incluant : titre de la session, lieu (adresse), format (ex: _5 contre 5_), date, heure de début et description libre.

### 4. Détail du Match & Matchmaking

- **Fiche de match détaillée :** Centralise toutes les informations clés de l'événement (date, heure, lieu précis, description).
- **Visualisation d'effectif :** Affichage d'une jauge en temps réel (ex: `7/10` inscrits) avec un trombinoscope affichant la photo et le pseudo de chaque joueur inscrit.
- **Engagement flexible :** Inscription en un clic ou possibilité de se désister instantanément pour libérer sa place et permettre à un autre joueur de s'inscrire.

## Installation

R1T peut être lancé de deux manières :

- **Mode Docker** : l'ensemble de l'application est conteneurisé.
- **Mode hybride** : PostgreSQL dans Docker, le frontend et le backend en local.

### Démarrage rapide avec Docker

Après avoir configuré le fichier `back/.env`, exécute la commande suivante depuis la racine du projet :

```bash
# Construire et démarrer l'application
docker compose --env-file back/.env up -d --build --wait front
```

L'application est accessible sur http://localhost:5173.

Pour connaître les prérequis, configurer l'environnement et découvrir les différents modes de lancement, réfère-toi à notre guide détaillé :

👉 [Guide d'installation de R1T](docs/INSTALL.md)
