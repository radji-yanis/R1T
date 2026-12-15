# ADR 007 : Conteneurisation de l'application

## Statut

Proposé

## Contexte

La base de données PostgreSQL est déjà conteneurisée
(ADR 002). Le frontend et le backend nécessitent
cependant une installation locale de Node.js et
de leurs dépendances.

L'objectif est de simplifier l'installation et le
lancement du projet, tout en conservant la possibilité
de développer en local.

## Décision

- Conteneuriser le frontend React et le backend Express
  avec un Dockerfile pour chacun.
- Utiliser Node.js 24 pour les deux services.
- Centraliser les services dans un fichier
  `docker-compose.yml` à la racine du projet.
- Ajouter des healthchecks pour vérifier l'état
  des services et gérer leur ordre de démarrage.
- Conserver les variables d'environnement dans `back/.env`.
- Corriger le montage du volume PostgreSQL pour assurer
  la persistance des données.
- Conserver le mode hybride pour le développement local.

## Alternatives écartées

- **Conserver uniquement PostgreSQL dans Docker** :
  ne permet pas de simplifier l'installation complète
  de l'application.
- **Imposer Docker à tous les développeurs** :
  limite la liberté de chacun dans son environnement
  de développement.

## Conséquences

**Avantages**

- Installation et lancement simplifiés.
- Environnement homogène pour toute l'équipe.
- Gestion centralisée des services.
- Vérification automatique de l'état des services.
- Conservation des données PostgreSQL.

**Contraintes**

- Docker Desktop doit être installé et démarré.
- Les images doivent être reconstruites après une
  modification du code en mode entièrement conteneurisé.
- Les anciennes installations peuvent nécessiter
  une migration des données PostgreSQL.
- Cette configuration est destinée au développement
  local et non à la production.
