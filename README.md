# 🧬 Coach SVT - Préparation Brevet

Application d'entraînement au Brevet SVT avec IA (Gemini + Mistral) pour analyser des annales PDF et accompagner les élèves.

## 🚀 Fonctionnalités

- **Analyse de PDF** : Importe des annales du Brevet et génère automatiquement des QCM et questions de rédaction
- **Coach IA** : Évalue les réponses des élèves avec feedback personnalisé et grille DNB
- **Mode entraînement** : Interface adaptée aux collégiens de 3ème

## 📋 Prérequis

- Node.js 18+ 
- npm ou yarn
- Clés API (voir configuration)

## ⚙️ Configuration

### 1. Variables d'environnement

Copie le fichier `.env.example` en `.env.local` :

```bash
cp .env.example .env.local
```

Puis renseigne tes clés API :

```bash
# Google Gemini API (pour l'analyse PDF)
# Obtenir sur https://aistudio.google.com/apikey
GEMINI_API_KEY=ta_cle_gemini

# Mistral API (pour le coach IA)
# Obtenir sur https://console.mistral.ai/api-keys
MISTRAL_API_KEY=ta_cle_mistral
```

### 2. Installation

```bash
npm install
```

### 3. Lancement en développement

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur.

## 🌐 Déploiement sur Vercel

### Étape 1 : Importer le projet

1. Connecte-toi à [Vercel](https://vercel.com)
2. Clique sur **"New Project"**
3. Importe ton repo GitHub

### Étape 2 : Configurer les variables d'environnement

Dans **Settings → Environment Variables**, ajoute :

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Ta clé API Google Gemini |
| `MISTRAL_API_KEY` | Ta clé API Mistral |

> ⚠️ **Important** : Ne jamais commiter de clés API dans le code !

### Étape 3 : Déployer

Vercel déploiera automatiquement à chaque push sur `main`.

## 🔒 Sécurité

- Les clés API sont stockées uniquement côté serveur
- Le fichier `.env.local` est ignoré par git (voir `.gitignore`)
- Utilise `.env.example` comme modèle pour les contributeurs

## 📁 Structure du projet

```
app/
├── actions/          # Server Actions (API calls)
│   ├── analyze-pdf.ts   # Analyse PDF avec Gemini
│   └── coach.ts         # Évaluation avec Mistral
├── app/              # Pages Next.js
├── components/       # Composants React
├── store/            # État global (Zustand)
└── public/           # Assets statiques
```

## 📄 Licence

Projet éducatif - Usage libre pour l'enseignement.
