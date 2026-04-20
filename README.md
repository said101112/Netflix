<a name="top"></a>

<h1 align="center">🎬 Vimo Platform — Cloud-Native Streaming Platform</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/Ansible-EE0000?style=for-the-badge&logo=ansible&logoColor=white" />
  <img src="https://img.shields.io/badge/Prometheus-E6522C?style=for-the-badge&logo=prometheus&logoColor=white" />
  <img src="https://img.shields.io/badge/Grafana-F46800?style=for-the-badge&logo=grafana&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white" />
  <img src="https://img.shields.io/badge/MinIO-C72E49?style=for-the-badge&logo=minio&logoColor=white" />
  <img src="https://img.shields.io/badge/Vagrant-1868F2?style=for-the-badge&logo=vagrant&logoColor=white" />
  <img src="https://img.shields.io/badge/VMware-607078?style=for-the-badge&logo=vmware&logoColor=white" />
</p>

<p align="center">
  Une plateforme de streaming vidéo complète, conteneurisée et déployée sur une infrastructure multi-VM avec monitoring en temps réel.
</p>

---

## 📸 Aperçu de l'Application

<table>
  <tr>
    <td><img src="./preview/home-screen.png" alt="Home Screen" width="400"/></td>
    <td><img src="./preview/login-screen.png" alt="Login Screen" width="400"/></td>
  </tr>
  <tr>
    <td align="center"><b>🏠 Page d'accueil</b></td>
    <td align="center"><b>🔐 Page de connexion</b></td>
  </tr>
  <tr>
    <td><img src="./preview/search-page.png" alt="Search Page" width="400"/></td>
    <td><img src="./preview/watch-trailers.png" alt="Watch Page" width="400"/></td>
  </tr>
  <tr>
    <td align="center"><b>🔍 Recherche</b></td>
    <td align="center"><b>🎥 Lecture vidéo</b></td>
  </tr>
</table>

---

## 📋 Table des Matières

- [Fonctionnalités](#-fonctionnalités)
- [Architecture du Système](#-architecture-du-système)
- [Stack Technologique](#-stack-technologique)
- [Structure du Projet](#-structure-du-projet)
- [Développement Local](#-développement-local-docker-compose)
- [Monitoring et Observabilité](#-monitoring--observabilité)
- [Déploiement en Production](#-déploiement-en-production-4-vms)
- [Opérations Quotidiennes](#-opérations-quotidiennes)
- [Membres du Groupe](#-membres-du-groupe)

---

## ✨ Fonctionnalités

### 🔧 Backend (Node.js + Express)
| Fonctionnalité | Description |
|---|---|
| 🔐 Authentification JWT | Inscription, connexion, tokens sécurisés |
| 🔄 Mot de passe oublié | Réinitialisation par email (Mailtrap) |
| 🎬 Catalogue TMDB | Films et séries via l'API TMDB |
| 🔎 Recherche avancée | Recherche de films, séries et acteurs |
| 📤 Upload vidéo | Upload vers MinIO (stockage S3-compatible) |
| 🎥 Streaming vidéo | Lecture en streaming avec support des ranges HTTP |
| 👤 Panel Admin | Gestion du contenu (upload vidéos et thumbnails) |
| 📊 Métriques Prometheus | Instrumentation complète de l'API |

### 🌐 Frontend (React + Vite)
| Fonctionnalité | Description |
|---|---|
| 💙 Landing Page | Page d'accueil Vimo-like |
| 📱 Design Responsive | Compatible mobile, tablette et desktop |
| 🎥 Lecteur vidéo HTML5 | Lecteur personnalisé sans dépendance externe |
| 🔥 Historique | Historique de recherche sauvegardé |
| 🗂️ Catégories | Navigation par genre et type de contenu |

### 🛡️ DevOps & Infrastructure
| Fonctionnalité | Description |
|---|---|
| 🐳 Docker Multi-Stage | Images optimisées (dev et production) |
| 📦 Docker Compose | Orchestration des services |
| 🤖 Ansible | Automatisation du déploiement sur 4 VMs |
| 📊 Prometheus + Grafana | Monitoring et dashboards en temps réel |
| 🖥️ Node Exporter | Métriques système (CPU, RAM, disque) |
| 🗄️ MongoDB Exporter | Métriques de la base de données |
| ☁️ MinIO | Stockage objet S3-compatible pour les vidéos |
| 🌐 Nginx | Reverse proxy et serveur de fichiers statiques |

---

## 🏗️ Architecture du Système

### Diagramme d'Architecture (4 VMs)

```
┌───────────────────────────────────────────────────────────────────┐
│                    RÉSEAU LOCAL 192.168.11.0/24                    │
│                                                                   │
│  ┌─────────────────────┐          ┌─────────────────────┐        │
│  │   VM1 — Frontend     │          │   VM4 — Monitoring   │        │
│  │   192.168.11.211     │          │   192.168.11.210     │        │
│  │                      │          │                      │        │
│  │  ┌────────────────┐  │          │  ┌────────────────┐  │        │
│  │  │ Nginx + React  │  │          │  │     MinIO      │  │        │
│  │  │   Port 80      │  │          │  │  Port 9000     │  │        │
│  │  └────────────────┘  │          │  └────────────────┘  │        │
│  │  ┌────────────────┐  │          │  ┌────────────────┐  │        │
│  │  │ Node Exporter  │  │          │  │  Prometheus    │  │        │
│  │  │   Port 9100    │  │          │  │  Port 9090     │  │        │
│  │  └────────────────┘  │          │  └────────────────┘  │        │
│  └─────────────────────┘          │  ┌────────────────┐  │        │
│                                    │  │   Grafana      │  │        │
│  ┌─────────────────────┐          │  │  Port 3000     │  │        │
│  │   VM2 — Backend      │          │  └────────────────┘  │        │
│  │   192.168.11.220     │          └─────────────────────┘        │
│  │                      │                                         │
│  │  ┌────────────────┐  │          ┌─────────────────────┐        │
│  │  │  Node.js API   │  │          │   VM3 — Database     │        │
│  │  │  Port 8000     │  │          │   192.168.11.221     │        │
│  │  └────────────────┘  │          │                      │        │
│  │  ┌────────────────┐  │          │  ┌────────────────┐  │        │
│  │  │ Node Exporter  │  │          │  │    MongoDB     │  │        │
│  │  │   Port 9100    │  │          │  │  Port 27017    │  │        │
│  │  └────────────────┘  │          │  └────────────────┘  │        │
│  └─────────────────────┘          │  ┌────────────────┐  │        │
│                                    │  │MongoDB Exporter│  │        │
│                                    │  │  Port 9216     │  │        │
│                                    │  └────────────────┘  │        │
│                                    │  ┌────────────────┐  │        │
│                                    │  │ Node Exporter  │  │        │
│                                    │  │   Port 9100    │  │        │
│                                    │  └────────────────┘  │        │
│                                    └─────────────────────┘        │
└───────────────────────────────────────────────────────────────────┘
```

### Flux de Communication

```
Utilisateur ──► VM1 (Nginx :80)
                  │
                  ├── Fichiers statiques React (HTML/CSS/JS)
                  │
                  └── Proxy /api/* ──► VM2 (Node.js :8000)
                                         │
                                         ├──► VM3 (MongoDB :27017)
                                         │    Données utilisateurs, métadonnées
                                         │
                                         └──► VM4 (MinIO :9000)
                                              Fichiers vidéo & thumbnails

VM4 (Prometheus :9090) ──scrape──► VM1 :9100 (Node Exporter)
                       ──scrape──► VM2 :8000 (API Metrics)
                       ──scrape──► VM2 :9100 (Node Exporter)
                       ──scrape──► VM3 :9100 (Node Exporter)
                       ──scrape──► VM3 :9216 (MongoDB Exporter)
                       ──scrape──► VM4 :9100 (Node Exporter)
                       ──scrape──► VM4 :9000 (MinIO Metrics)
```

---

## 🛠️ Stack Technologique

### Application

| Couche | Technologie | Version | Rôle |
|--------|-------------|---------|------|
| Frontend | React + Vite | 18.x | Interface utilisateur SPA |
| Styling | Tailwind CSS | 3.x | Framework CSS utility-first |
| State | Zustand | Latest | Gestion d'état globale |
| Backend | Node.js + Express | 20.x | API REST |
| Auth | JWT (jsonwebtoken) | Latest | Authentification stateless |
| BDD | MongoDB (Mongoose) | 6.x | Base de données NoSQL |
| Stockage | MinIO | Latest | Stockage objet S3-compatible |
| Reverse Proxy | Nginx | Alpine | Serveur web production |

### DevOps & Infrastructure

| Outil | Version | Rôle |
|-------|---------|------|
| Docker | 29.4.0 | Conteneurisation des services |
| Docker Compose | Plugin v2 | Orchestration multi-conteneurs |
| Ansible | 2.x | Automatisation du déploiement |
| Vagrant | 2.x | Provisioning des machines virtuelles |
| VMware Desktop | Pro | Hyperviseur pour les VMs |
| Ubuntu Server | 24.04 LTS | Système d'exploitation des VMs |
| Docker Hub | — | Registre d'images Docker |

### Monitoring & Observabilité

| Outil | Version | Port | Rôle |
|-------|---------|------|------|
| Prometheus | 2.51.0 | 9090 | Collecte et stockage des métriques |
| Grafana | 10.4.2 | 3000 | Tableaux de bord et visualisation |
| Node Exporter | 1.7.0 | 9100 | Métriques système (CPU, RAM, disque) |
| MongoDB Exporter | 0.40 | 9216 | Métriques base de données |
| express-prom-bundle | 8.0.0 | — | Instrumentation HTTP automatique |
| prom-client | 15.1.3 | — | Métriques métier personnalisées |

---

## 📁 Structure du Projet

```
vimo-platform/
│
├── backend/                          # API Node.js (Express)
│   ├── Dockerfile                    # Multi-stage (dev + prod)
│   ├── app.js                        # App Express + middleware Prometheus
│   ├── index.js                      # Point d'entrée (Node.js clustering)
│   ├── create_admin.js               # Script création compte admin
│   ├── config/
│   │   ├── db.config.js              # Connexion MongoDB
│   │   ├── minio.config.js           # Connexion MinIO
│   │   └── metrics.config.js         # Configuration Prometheus
│   ├── controllers/
│   │   ├── auth.controller.js        # Auth (instrumenté Prometheus)
│   │   ├── video.controller.js       # Upload/Stream (instrumenté)
│   │   └── search.controller.js      # Recherche (instrumenté)
│   ├── models/
│   │   └── user.model.js             # Modèle utilisateur (role: admin/user)
│   └── routes/
│
├── frontend/                         # Application React (Vite)
│   ├── Dockerfile                    # Dev Dockerfile
│   ├── src/
│   │   ├── components/               # Composants React réutilisables
│   │   ├── pages/                    # Pages de l'application
│   │   ├── store/                    # État global (Zustand)
│   │   └── hooks/                    # Custom hooks
│   └── vite.config.js
│
├── monitoring/                       # Configuration monitoring (dev)
│   ├── prometheus/
│   │   └── prometheus.yml            # Targets Prometheus
│   └── grafana/
│       ├── dashboards/
│       │   └── vimo-platform-dashboard.json
│       └── provisioning/
│           ├── datasources/          # Auto-config Prometheus
│           └── dashboards/           # Auto-chargement dashboard
│
├── deployment/                       # Déploiement production (4 VMs)
│   ├── .env.prod.example             # Template variables de production
│   ├── build-and-push.ps1            # Build & push Docker Hub (Windows)
│   ├── build-and-push.sh             # Build & push Docker Hub (Linux)
│   ├── vm1-frontend/                 # Docker Compose + Nginx conf
│   ├── vm2-backend/                  # Docker Compose backend
│   ├── vm3-database/                 # Docker Compose MongoDB
│   ├── vm4-monitoring/               # Docker Compose MinIO + Prometheus + Grafana
│   └── ansible/
│       ├── inventory.ini             # Inventaire des 4 VMs
│       ├── 01-install-docker.yml     # Playbook: installer Docker
│       └── 02-deploy.yml            # Playbook: déployer l'app
│
├── docker-compose.yml                # Développement local (tout-en-un)
├── DEPLOYMENT_GUIDE.md               # Guide de déploiement détaillé
└── README.md                         # Ce fichier
```

---

## 💻 Développement Local (Docker Compose)

### Prérequis
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installé
- Git

### Lancement rapide

```bash
# 1. Cloner le projet
git clone https://github.com/said101112/Vimo.git
cd vimo-platform

# 2. Configurer les variables d'environnement
cp .env.example .env
# Éditer .env avec vos clés API

# 3. Lancer toute la stack (App + Monitoring)
docker compose up -d --build

# 4. Créer un compte administrateur
docker exec vimo-backend-dev node create_admin.js
```

### Accès aux services (Développement)

| Service | URL | Identifiants |
|---------|-----|--------------|
| 🌐 Site Web | http://localhost:5173 | admin@vimo.com / admin123 |
| 🔧 API Backend | http://localhost:8000 | — |
| 📊 Grafana | http://localhost:3000 | admin / admin |
| 📈 Prometheus | http://localhost:9090 | — |
| ☁️ MinIO Console | http://localhost:9001 | minioadmin / minioadmin |
| 📉 Métriques API | http://localhost:8000/api/v1/metrics | — |

### Commandes utiles

```bash
# Voir les logs en temps réel
docker logs -f vimo-backend-dev

# Redémarrer un service
docker compose restart backend

# Arrêter sans supprimer les données
docker compose stop

# Tout supprimer (y compris les volumes)
docker compose down -v

# Reconstruire après un changement de code
docker compose up -d --build backend
```

---

## 📊 Monitoring & Observabilité

### Métriques collectées

Le backend Node.js est instrumenté avec `express-prom-bundle` et `prom-client` pour exposer des métriques automatiques et personnalisées.

#### Métriques HTTP (automatiques)
- `http_request_duration_seconds` — Temps de réponse par route
- `http_request_duration_seconds_count` — Nombre total de requêtes
- `nodejs_heap_size_used_bytes` — Mémoire utilisée par Node.js

#### Métriques Métier (personnalisées)

| Métrique | Type | Description |
|----------|------|-------------|
| `vimo_user_logins_total` | Counter | Connexions réussies/échouées |
| `vimo_user_signups_total` | Counter | Inscriptions réussies/échouées |
| `vimo_video_streams_total` | Counter | Nombre total de streams lancés |
| `vimo_active_streams` | Gauge | Streams vidéo actuellement actifs |
| `vimo_video_uploads_total` | Counter | Vidéos uploadées par les admins |
| `vimo_upload_file_size_bytes` | Histogram | Distribution de la taille des uploads |
| `vimo_stream_bytes_total` | Counter | Volume de données transférées en streaming |
| `vimo_search_queries_total` | Counter | Nombre de recherches (par type: movie/tv/person) |

### Dashboard Grafana

Le projet inclut un dashboard Grafana pré-configuré avec :
- **API Status** : Indicateur UP/DOWN du backend
- **Request Rate** : Débit de requêtes en temps réel (req/s)
- **Response Time** : Temps de réponse p50, p95, p99
- **Error Rate** : Taux d'erreurs 5xx par minute
- **HTTP Request Metrics** : Graphiques détaillés par route
- **System Metrics** : CPU, RAM, Disque de chaque VM

---

## 🚀 Déploiement en Production (4 VMs)

> 📖 Pour des instructions détaillées étape par étape, consultez le [**Guide de Déploiement Complet**](./DEPLOYMENT_GUIDE.md).

### Vue d'ensemble

```
Étape 1           Étape 2           Étape 3           Étape 4
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│ Configurer│ ──► │  Builder │ ──► │  Pusher  │ ──► │ Déployer │
│   les IPs │     │  Docker  │     │Docker Hub│     │  Ansible │
└──────────┘     └──────────┘     └──────────┘     └──────────┘
  .env.prod        Dockerfile       docker push      playbook
  inventory        build cmd                         deploy.yml
```

### Procédure résumée

```bash
# 1. Configurer les IPs dans deployment/.env.prod
cp deployment/.env.prod.example deployment/.env.prod
# Éditer avec vos IPs réelles

# 2. Démarrer les VMs
vagrant up

# 3. Build et push des images Docker (Windows PowerShell)
cd deployment
.\build-and-push.ps1 -DockerHubUser "saidnichan"

# 4. Déployer via Ansible (WSL / Linux)
cd deployment/ansible
export ANSIBLE_HOST_KEY_CHECKING=False
ansible-playbook -i inventory.ini 01-install-docker.yml
ansible-playbook -i inventory.ini 02-deploy.yml

# 5. Créer le compte admin en production
ansible backend -i inventory.ini -m shell -a "docker exec vimo-backend-prod node create_admin.js"
```

### Accès aux services (Production)

| Service | URL |
|---------|-----|
| 🌐 Frontend | http://192.168.11.211 |
| 🔧 Backend API | http://192.168.11.220:8000 |
| 🗄️ MongoDB | mongodb://192.168.11.221:27017 |
| ☁️ MinIO | http://192.168.11.210:9001 |
| 📈 Prometheus | http://192.168.11.210:9090 |
| 📊 Grafana | http://192.168.11.210:3000 |

---

## 🔄 Opérations Quotidiennes

### Arrêter l'environnement
```bash
# Arrêter les conteneurs sur les VMs
ansible database,backend -i inventory.ini -m shell -a "cd /opt/vimo-platform && docker compose stop"

# Éteindre les VMs
vagrant halt
```

### Relancer l'environnement
```bash
# Démarrer les VMs
vagrant up

# Relancer les conteneurs (ordre: DB → Backend)
ansible database -i inventory.ini -m shell -a "cd /opt/vimo-platform && docker compose start"
ansible backend -i inventory.ini -m shell -a "cd /opt/vimo-platform && docker compose start"
```

### Mettre à jour le code
```bash
# Re-builder et re-pusher les images
.\build-and-push.ps1 -DockerHubUser "saidnichan"

# Re-déployer
ansible-playbook -i inventory.ini 02-deploy.yml --limit backend
```

---

## 👤 Membres du Groupe

- **NICHAN SAID**
- **JAOUAD EL HAIL**
- **EL HAOUARY MOUHSSINE**
- **HAJAR KHOUKA**

Projet académique — Avril 2026

---

<p align="center">
  <a href="#top">⬆️ Retour en haut</a>
</p>
