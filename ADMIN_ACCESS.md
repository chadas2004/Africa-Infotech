# 🚀 Africa Infotech Innovation - Documentation

## 📋 Table des Matières
- [Accès au Dashboard Admin](#-accès-au-dashboard-admin)
- [Identifiants de Démo](#-identifiants-de-démo)
- [Fonctionnalités](#-fonctionnalités)
- [Déploiement](#-déploiement)

---

## 🔐 Accès au Dashboard Admin

### URL de Connexion
```
http://localhost:5173/login
```

### Étapes d'Accès
1. Lancez le projet en local avec `npm run dev`
2. Ouvrez votre navigateur sur `http://localhost:5173/login`
3. Entrez les identifiants ci-dessous
4. Cliquez sur "Connexion"
5. Vous serez redirigé vers le dashboard `/admin`

---

## 🔑 Identifiants de Démo

| Champ | Valeur |
|-------|--------|
| **Username** | `admin` |
| **Password** | `Africa@2024!` |

---

## ✨ Fonctionnalités du Dashboard

### 📊 Vue d'ensemble
- Statistiques en temps réel
- Messages récents
- Actions rapides

### 📁 Gestion des Services
- Ajouter de nouveaux services
- Modifier les services existants
- Supprimer des services
- Gérer les descriptions et features

### 🚀 Gestion des Projets
- Ajouter des réalisations
- Modifier les projets
- Supprimer des projets
- Gérer les images et technologies

### 👥 Gestion de l'Équipe
- Ajouter des membres
- Modifier les profils
- Supprimer des membres
- Gérer les biographies et compétences

### 📩 Inbox
- Lire les messages de contact
- Gérer les demandes de devis
- Marquer comme lu/non lu

---

## 🌐 Déploiement

### Développement Local
```bash
npm install
npm run dev
```
Ouvrez `http://localhost:5173`

### Build de Production
```bash
npm run build
npm run preview
```
Ouvrez `http://localhost:4173`

### Déploiement Vercel
```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel deploy --prod
```

---

## 🎨 Design System

### Couleurs Principales
- **Bleu Principal**: `#1e40af` (blue-700)
- **Bleu Foncé**: `#1e3a8a` (blue-900)
- **Vert Success**: `#16a34a` (green-600)
- **Orange Accent**: `#f97316` (orange-500)

### Typographie
- Police: **Inter** (400 à 900)
- Tailles: `text-sm` à `text-6xl`

### Composants
- Cartes avec élévation au survol (`hover-elevate`)
- Boutons avec micro-interactions
- Animations Framer Motion

---

## 📱 Pages Disponibles

### Public
- **Accueil** (`/`) - Hero, services, stats, projets
- **Services** (`/services`) - Catalogue complet des services
- **Portfolio** (`/realisations`) - Grille de projets avec filtre
- **Détail Projet** (`/realisations/:slug`) - Page individuelle
- **Équipe** (`/equipe`) - Présentation des membres
- **À Propos** (`/about`) - Histoire, mission, valeurs
- **Contact** (`/contact`) - Formulaire de contact
- **Devis** (`/devis`) - Demande de devis détaillée

### Admin (Protégé)
- **Login** (`/login`) - Page de connexion
- **Dashboard** (`/admin`) - Interface d'administration

---

## 🛠️ Technologies

### Frontend
- **React** 18+ avec TypeScript
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router** - Navigation
- **Lucide Icons** - Icones

### Backend (Simulé)
- **Context API** - State management
- **localStorage** - Persistance des données
- **Zod** - Validation des formulaires

---

## 📞 Support

Pour toute question ou assistance :
- Email: contact@africa-infotech.com
- WhatsApp: +221 77 000 00 00

---

**© 2024 Africa Infotech Innovation. Tous droits réservés.**
