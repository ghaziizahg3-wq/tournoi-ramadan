# 🏆 Guide de déploiement - Tournoi Foot Ramadan 2026
## Étape par étape

---

## 📋 ÉTAPE 1 : Créer le projet React sur ton PC

Ouvre ton **terminal** (CMD, PowerShell, ou Terminal Mac) et tape :

```bash
# 1. Créer le projet avec Vite
npm create vite@latest tournoi-ramadan -- --template react

# 2. Entrer dans le dossier
cd tournoi-ramadan

# 3. Installer les dépendances
npm install

# 4. Installer Supabase
npm install @supabase/supabase-js

# 5. Installer React Router (pour la navigation)
npm install react-router-dom
```

Vérifie que ça marche :
```bash
npm run dev
```
→ Tu devrais voir une URL comme `http://localhost:5173`

---

## 📋 ÉTAPE 2 : Créer la base de données Supabase

### 2.1 - Créer un compte
1. Va sur **https://supabase.com**
2. Clique **"Start your project"**
3. Connecte-toi avec **GitHub** (ou email)
4. Clique **"New project"**
5. Remplis :
   - **Name** : `tournoi-ramadan`
   - **Database Password** : choisis un mot de passe (note-le !)
   - **Region** : `West EU (Ireland)` (le plus proche du Maroc)
6. Clique **"Create new project"** et attends ~2 minutes

### 2.2 - Créer les tables
1. Dans Supabase, va dans **SQL Editor** (menu à gauche)
2. Clique **"New query"**
3. **Copie-colle** tout le SQL que je vais te donner (fichier `supabase-schema.sql`)
4. Clique **"Run"**

### 2.3 - Récupérer tes clés API
1. Va dans **Settings** → **API** (menu à gauche)
2. Note ces 2 valeurs :
   - **Project URL** : `https://xxxxx.supabase.co`
   - **anon public key** : `eyJhbGci...` (la clé publique)

---

## 📋 ÉTAPE 3 : Configurer le projet

1. Dans ton projet, crée un fichier `.env` à la racine :

```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...votre_cle_ici
```

2. Remplace les fichiers du projet avec ceux que je te donne

---

## 📋 ÉTAPE 4 : Tester en local

```bash
npm run dev
```

Vérifie que :
- ✅ La popup des règles s'affiche
- ✅ Les matchs s'affichent
- ✅ L'admin fonctionne (mot de passe: ramadan2025)
- ✅ Les modifications se sauvegardent (recharge la page)

---

## 📋 ÉTAPE 5 : Déployer sur Vercel (gratuit)

### 5.1 - Mettre le code sur GitHub
```bash
# Dans ton dossier projet
git init
git add .
git commit -m "Tournoi Ramadan 2026"
git branch -M main
git remote add origin https://github.com/TON_USERNAME/tournoi-ramadan.git
git push -u origin main
```
(Crée d'abord le repo sur github.com si tu n'en as pas)

### 5.2 - Déployer sur Vercel
1. Va sur **https://vercel.com**
2. Connecte-toi avec **GitHub**
3. Clique **"Add New" → "Project"**
4. Sélectionne ton repo **tournoi-ramadan**
5. Dans **Environment Variables**, ajoute :
   - `VITE_SUPABASE_URL` → ton URL Supabase
   - `VITE_SUPABASE_ANON_KEY` → ta clé Supabase
6. Clique **"Deploy"**
7. En ~1 minute tu auras ton URL : `https://tournoi-ramadan.vercel.app` 🎉

---

## 📋 ÉTAPE 6 : Partager

Partage le lien avec tout le monde ! 
- Les visiteurs voient les matchs, classement, équipes
- Toi (admin) tu gères tout depuis la page 🔐

---

## ⚡ Résumé des commandes
```bash
npm create vite@latest tournoi-ramadan -- --template react
cd tournoi-ramadan
npm install
npm install @supabase/supabase-js react-router-dom
# ... ajouter les fichiers ...
npm run dev          # tester en local
npm run build        # construire pour production
```
