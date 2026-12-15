## Prérequis

- Git
- Docker Desktop avec Docker Compose 2.24 ou supérieur
- Node.js 24 avec npm uniquement pour le développement en mode hybride

Docker Desktop doit être démarré avant de lancer l'application.

Deux modes d'installation sont possibles :

- **Mode entièrement conteneurisé (recommandé pour découvrir et tester R1T)** :
  le frontend, le backend et PostgreSQL fonctionnent dans Docker.
- **Mode hybride (recommandé pour le développement)** :
  le frontend et le backend fonctionnent en local, tandis que PostgreSQL fonctionne dans Docker.

Il n'est pas nécessaire d'installer PostgreSQL localement, quel que soit le mode choisi.

En mode entièrement conteneurisé, il n'est pas nécessaire d'installer
Node.js, npm ou les dépendances du projet sur ta machine.

## 1. Cloner et configurer le projet

Ouvre un terminal (Git Bash sous Windows, par exemple).

```bash
# Cloner le dépôt
git clone https://github.com/radji-yanis/R1T.git
cd R1T

# Créer le fichier d'environnement sans écraser un fichier existant
cp -n back/.env.example back/.env
```

Ouvre le fichier `back/.env` avec un éditeur de texte et adapte les valeurs suivantes :

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=r1t
DB_PASSWORD=r1t_dev
DB_NAME=r1t
JWT_SECRET=change_me
CLIENT_URL=http://localhost:5173
```

- Choisis un mot de passe pour PostgreSQL : c'est une valeur locale.

- `JWT_SECRET` est la clé qui signe les tokens de connexion. Il est recommandé de générer une clé robuste :

  ```bash
  # Générer une clé JWT avec Docker
  docker run --rm node:24-bookworm-slim node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```

  Remplace `change_me` dans `back/.env` par la clé générée.

- Si le port **5432 est déjà utilisé** sur ta machine, modifie `DB_PORT` dans `back/.env`, par exemple avec `5434`,
  si ce port est disponible.

- Le port `5433` est utilisé par défaut pour la base de données de test.

- Conserve `PORT=3000` pour le backend.

- En mode hybride, conserve `DB_HOST=localhost`.

- En mode entièrement conteneurisé, Docker Compose configure automatiquement la connexion du backend à PostgreSQL.

- Si tu disposes déjà d'une installation de R1T, conserve tes identifiants PostgreSQL actuels.

Le fichier `back/.env` sert au backend **et** à Docker Compose. Il est exclu de Git et des images Docker.
Ne partage jamais son contenu.

Le fichier `docker-compose.yml` se trouve à la racine du projet. Les commandes Docker Compose utilisent l'option `--env-file back/.env` pour charger les variables d'environnement nécessaires.

## 2. Lancer l'application avec Docker

Cette méthode est recommandée si tu souhaites découvrir, tester ou utiliser R1T en local.

Toutes les commandes Docker Compose de ce guide se lancent **depuis la racine du projet R1T**.

Si tu disposes déjà d'une installation de R1T avec l'ancienne configuration Docker, consulte la section consacrée à la migration des données avant de poursuivre.

```bash
# Construire les images et démarrer l'application
docker compose --env-file back/.env up -d --build --wait front

# Vérifier l'état des conteneurs
docker compose --env-file back/.env ps
```

Le premier démarrage peut prendre quelques minutes, notamment pour télécharger les images Docker et installer les dépendances.

Les trois services démarrent automatiquement :

- PostgreSQL : port 5432 par défaut
- Backend Express : http://localhost:3000
- Frontend React : http://localhost:5173

Le backend attend que PostgreSQL soit opérationnel, puis le frontend attend que le backend soit opérationnel.

Les trois conteneurs doivent afficher le statut `healthy`.

Lors de la première initialisation de la base de données, PostgreSQL exécute automatiquement
les scripts SQL présents dans `back/db/`.

Les données sont conservées dans le volume Docker `r1t-pgdata` entre les redémarrages.

La base de données de test (`db-test`) n'est pas démarrée avec cette commande.

Il n'est pas nécessaire d'exécuter `npm install` ou `npm run dev` avec cette méthode.

Pour accéder à R1T, ouvre http://localhost:5173 dans ton navigateur.

### Après une modification du code

```bash
# Reconstruire les images et redémarrer les services
docker compose --env-file back/.env up -d --build --wait front
```

Le rechargement automatique du code local dans les conteneurs n'est pas encore configuré.

## 3. Lancer l'application en mode hybride

Cette méthode est recommandée si tu souhaites modifier le code de R1T et bénéficier du rechargement
automatique pendant le développement.

Elle nécessite Node.js 24 et npm sur ta machine.

Depuis la racine du projet :

```bash
# Arrêter le frontend et le backend Docker s'ils sont déjà démarrés
docker compose --env-file back/.env stop front back

# Démarrer uniquement PostgreSQL
docker compose --env-file back/.env up -d --wait db

# Vérifier l'état de la base de données
docker compose --env-file back/.env ps
```

Le conteneur PostgreSQL doit afficher le statut `healthy`.

Ouvre ensuite **deux terminaux** depuis la racine du projet :

```bash
# Terminal 1 : backend
cd back
npm ci
npm run dev
```

```bash
# Terminal 2 : frontend
cd front
npm ci
npm run dev
```

La commande `npm ci` est nécessaire lors de la première installation ou lorsque les dépendances du projet changent.

Les services sont accessibles aux adresses suivantes :

- Backend Express : http://localhost:3000
- Frontend React : http://localhost:5173

Pour accéder à R1T, ouvre http://localhost:5173 dans ton navigateur.

Pour arrêter les serveurs locaux, utilise `Ctrl+C` dans chacun des deux terminaux.

Avant de revenir au mode entièrement conteneurisé, assure-toi que les deux serveurs locaux
sont arrêtés afin d'éviter les conflits de ports.

## 4. Vérifier le fonctionnement de l'application

En mode entièrement conteneurisé, Docker vérifie automatiquement l'état de santé des trois services grâce aux healthchecks :

- PostgreSQL : vérifie que la base de données accepte les connexions.
- Backend : vérifie que le serveur répond et peut communiquer avec la base de données.
- Frontend : vérifie que le serveur web répond.

Depuis la racine du projet :

```bash
# Vérifier l'état des services
docker compose --env-file back/.env ps
```

Les différents états possibles sont :

- `starting` : le service est en cours de démarrage.
- `healthy` : le service répond correctement aux vérifications.
- `unhealthy` : le service rencontre un problème détecté par le healthcheck.

Tu peux également vérifier le fonctionnement du backend en ouvrant http://localhost:3000/health dans ton navigateur.

Si le backend fonctionne et communique avec PostgreSQL, la réponse attendue est :

```json
{ "status": "ok" }
```

Cette vérification est également disponible en mode hybride.

Les healthchecks permettent de vérifier la disponibilité des services, mais ne remplacent pas les tests fonctionnels de l'application.

## 5. Commandes utiles

Toutes les commandes suivantes se lancent depuis la racine du projet R1T.

```bash
# Démarrer l'application
docker compose --env-file back/.env up -d --wait front

# Vérifier l'état des conteneurs
docker compose --env-file back/.env ps

# Consulter les logs de l'application
docker compose --env-file back/.env logs

# Consulter les logs de PostgreSQL
docker compose --env-file back/.env logs db

# Consulter les logs du backend
docker compose --env-file back/.env logs back

# Consulter les logs du frontend
docker compose --env-file back/.env logs front

# Arrêter les conteneurs sans les supprimer
docker compose --env-file back/.env stop

# Arrêter et supprimer les conteneurs en conservant les données
docker compose --env-file back/.env down
```

Pour suivre les logs en temps réel, ajoute l'option `-f` à la commande `logs`. Utilise `Ctrl+C` pour quitter l'affichage des logs sans arrêter les conteneurs.

> Attention : la commande `docker compose down -v` supprime les volumes associés au projet, notamment celui contenant les données PostgreSQL. Ne l'utilise pas si tu souhaites conserver tes données.

## 6. Persistance et migration des données

### Persistance des données

Les données PostgreSQL sont stockées dans un volume Docker nommé `r1t-pgdata`.

Ce volume permet de conserver les données de l'application, notamment les comptes utilisateurs,
les rencontres et les inscriptions, même lorsque les conteneurs sont arrêtés ou supprimés.

Tu peux donc arrêter l'application avec les commandes `stop` ou `down` sans perdre les données de ta base.

Lors du prochain démarrage, PostgreSQL réutilise automatiquement les données existantes.

Les scripts SQL présents dans `back/db/` sont exécutés uniquement lors de l'initialisation d'une base de données vide.

> Attention : la suppression du volume PostgreSQL entraîne la perte des données qu'il contient.

### Migration d'une ancienne installation

Cette étape concerne uniquement les utilisateurs disposant d'une installation de R1T antérieure
à la nouvelle configuration Docker.

La configuration Docker a évolué :

- Le fichier `docker-compose.yml` a été déplacé à la racine du projet.
- Le volume PostgreSQL est désormais nommé `r1t-pgdata`.
- Le volume est monté directement dans `/var/lib/postgresql/data`.

Si tu disposes déjà de données, il est nécessaire de les sauvegarder avant de démarrer l'application avec la nouvelle configuration.

Les données de l'ancien volume ne sont pas automatiquement transférées vers le nouveau volume.

Ne supprime pas les anciens volumes Docker avant d'avoir effectué la migration et vérifié
que tes données sont correctement accessibles.

Si tu installes R1T pour la première fois, tu peux ignorer cette étape.

## 7. Problèmes fréquents

| Problème                                                | Solution                                                                           |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `Cannot connect to the Docker daemon`                   | Démarre Docker Desktop.                                                            |
| `port is already allocated` ou `address already in use` | Libère le port concerné.<br>Pour PostgreSQL, modifie `DB_PORT` dans `back/.env`.   |
| `The "DB_USER" variable is not set`                     | Vérifie la présence de `back/.env` et l'option `--env-file back/.env`.             |
| `container name "/r1t-db" is already in use`            | Identifie le conteneur avec `docker ps -a`.<br>Ne le supprime pas sans sauvegarde. |
| `password authentication failed`                        | Vérifie les identifiants PostgreSQL dans `back/.env`.                              |
| Conteneur `unhealthy`                                   | Consulte les logs du service concerné (section 5).                                 |
| Application inaccessible                                | Vérifie l'état des services et l'adresse http://localhost:5173.                    |
| Modifications du code non visibles                      | Reconstruis les images Docker (section 2).                                         |
| Anciennes données non visibles                          | Consulte la section 6.<br>Ne supprime pas les anciens volumes.                     |

En cas de problème, vérifie l'état des conteneurs et consulte leurs logs :

```bash
# Vérifier l'état des conteneurs
docker compose --env-file back/.env ps

# Consulter les derniers messages des services
docker compose --env-file back/.env logs --tail=50
```
