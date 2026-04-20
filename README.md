# Netflix Clone — Production-Ready Streaming Platform 🎬

[![Docker](https://img.shields.io/badge/Docker-Enabled-blue?logo=docker)](https://www.docker.com/)
[![Ansible](https://img.shields.io/badge/Ansible-Deployed-red?logo=ansible)](https://www.ansible.com/)
[![Prometheus](https://img.shields.io/badge/Prometheus-Monitoring-orange?logo=prometheus)](https://prometheus.io/)
[![Grafana](https://img.shields.io/badge/Grafana-Observability-yellow?logo=grafana)](https://grafana.com/)

Une plateforme de streaming vidéo complète, conteneurisée et monitorée, conçue pour être déployée sur une infrastructure multi-VM (4 machines virtuelles).

---

## 🌟 Points Forts du Projet

- **Architecture Multi-VM** : Déploiement distribué sur 4 serveurs (Frontend, Backend, Database, Monitoring/Storage).
- **Conteneurisation Complète** : Chaque service tourne dans un conteneur Docker optimisé (images multi-stage).
- **Observabilité Totale** : Monitoring en temps réel avec Prometheus et Grafana. Plus de 10 métriques métier personnalisées.
- **Automatisation Ansible** : Provisioning et déploiement automatisés pour une gestion d'infrastructure simplifiée.
- **Stockage Hybride** : Utilisation de MongoDB pour les données et MinIO (S3-compatible) pour les fichiers vidéo volumineux.

---

## 🏗️ Architecture du Système

Le projet est divisé en 4 unités logiques pour simuler un environnement de production réel :

1.  **VM1 (Frontend)** : Nginx servant l'application React (Vite).
2.  **VM2 (Backend)** : API Node.js/Express instrumentée pour Prometheus.
3.  **VM3 (Database)** : Cluster MongoDB avec exportateur de métriques.
4.  **VM4 (Monitoring & Storage)** : Stockage MinIO + Prometheus + Grafana.

---

## 🚀 Guide de Déploiement Rapide

Pour un guide détaillé étape par étape, consultez le [Documentation de Déploiement Complète](./DEPLOYMENT_GUIDE.md).

### 1. Développement Local (Docker Compose)
```bash
# Lancer toute la stack (App + Monitoring)
docker compose up -d --build

# Créer l'administrateur par défaut
docker exec netflix-backend-dev node create_admin.js
```
Accès : `http://localhost:5173`

### 2. Déploiement Production (Ansible)
```bash
# 1. Build et Push des images
cd deployment
.\build-and-push.ps1 -DockerHubUser "votre_user"

# 2. Déploiement via Ansible (depuis WSL)
cd ansible/
ansible-playbook -i inventory.ini 01-install-docker.yml
ansible-playbook -i inventory.ini 02-deploy.yml
```

---

## 📊 Monitoring & Tableaux de Bord

L'application expose des métriques détaillées accessibles via Grafana (port 3000) :

- **Métriques Système** : CPU, RAM, Disque et charge réseau de chaque VM.
- **Métriques API** : Temps de réponse, taux d'erreur, débit de requêtes.
- **Métriques Métier** :
    - Inscriptions et Logins en temps réel.
    - Nombre de streams vidéo actifs.
    - Volume de données transférées (Bytes).
    - Statistiques de recherche utilisateur.

---

## 🛠️ Stack Technologique

- **Frontend** : React, Vite, Tailwind CSS, Zustand, GSAP.
- **Backend** : Node.js, Express, MongoDB (Mongoose).
- **DevOps** : Docker, Docker Compose, Ansible, Vagrant, VMware.
- **Monitoring** : Prometheus, Grafana, Node Exporter, MongoDB Exporter.
- **Stockage** : MinIO (S3 compatible).

---

## 📖 Documentation Additionnelle

- [Guide de Déploiement & Architecture](./DEPLOYMENT_GUIDE.md) : Instructions détaillées pour les 4 VMs.
- [Procédure de Production](./deployment/README.md) : Détails sur les scripts de build.

---

Auteur : **Said Nichan**  
Projet académique — 2026
