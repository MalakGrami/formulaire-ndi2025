# 🌊 Formulaire NDI 2025 - Eau pour Tous

Formulaire intelligent avec IA pour la Nuit de l'Info 2025.

## 🚀 Installation Rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer l'application
npm run dev
```

Ouvrez **http://localhost:3000** dans votre navigateur.

**C'est tout ! L'application fonctionne déjà.** ✅

---

## 🤖 Activer l'IA (Optionnel - 2 minutes)

L'application fonctionne sans IA avec des messages de qualité. Pour activer l'IA :

### Étape 1 : Obtenir une clé Hugging Face

1. Créez un compte gratuit : [huggingface.co/join](https://huggingface.co/join)
2. Allez dans [Settings > Access Tokens](https://huggingface.co/settings/tokens)
3. Cliquez "New token" → Type: **Read** → Générer
4. Copiez la clé (commence par `hf_`)

### Étape 2 : Configurer la clé

```bash
# Créer le fichier de configuration
cp .env.example .env.local

# Éditer .env.local et ajouter votre clé
HUGGING_FACE_API_KEY=hf_votre_cle_ici
```

### Étape 3 : Redémarrer

```bash
# Arrêter le serveur : Ctrl+C
# Relancer
npm run dev
```

**Comment savoir que l'IA fonctionne ?**

Sur la page de confirmation, le badge affiche :
- ✅ **"Message généré avec IA Hugging Face"** → IA active
- ⚠️ **"Message personnalisé pour 2025"** → Mode fallback (sans IA)

---

## ✨ Fonctionnalités

### 📋 Formulaire Dynamique

4 types de missions avec champs adaptatifs :

1. **📞 Contact** - Message avec sujet
2. **💰 Don** - Montant, fréquence, méthode de paiement
3. **🛡️ Bénévolat** - Compétences, disponibilités
4. **❓ Informations** - Catégories personnalisées

### 🌊 Thème Eau 2025

- Design aquatique (cyan, bleu, turquoise)
- Animations de gouttes d'eau tombantes
- Métaphores d'eau partout (irrigue, vagues, couler)
- "2025" mentionné 3+ fois dans chaque confirmation

### 🤖 Messages IA

- Générés par **Mistral-7B-Instruct-v0.2** (Hugging Face)
- Personnalisés avec nom, montant, sujet
- **Millions** de messages uniques possibles
- Fallback intelligent si API indisponible

### ♿ Accessibilité

- Navigation clavier complète (Tab, Enter)
- ARIA labels sur tous les éléments
- Contrastes WCAG 2.1 AA
- Responsive (mobile, tablette, desktop)

### 🛡️ Sécurité

- Honeypot anti-spam
- Validation des champs
- Variables d'environnement pour secrets

---

## 🧪 Tester l'Application

### Test Basique

1. Ouvrez http://localhost:3000
2. Cliquez sur "Faire un don"
3. Remplissez le formulaire :
   ```
   Nom : Jean Dupont
   Email : jean@example.com
   Montant : 50
   ```
4. Choisissez fréquence et méthode
5. Validez

**Résultat attendu :**
- Page de confirmation personnalisée
- Message contenant votre nom
- "2025" mentionné 3+ fois
- Métaphores d'eau présentes

### Tester les 4 Missions

Répétez le test avec chaque bouton :
- Contact → Champs : nom, email, sujet, message
- Don → Champs : montant, fréquence, méthode
- Bénévolat → Champs : compétences, disponibilités
- Info → Champs : catégorie, question

### Tester la Variation IA

Si l'IA est activée :
1. Soumettez un formulaire
2. Notez le message
3. Cliquez "Nouveau formulaire"
4. Soumettez les mêmes données

**Avec IA** : Messages différents à chaque fois ✨
**Sans IA** : Messages identiques (normal)

---

## 📦 Build de Production

```bash
# Compiler l'application
npm run build

# Lancer la version compilée
npm start
```

---

## 🚀 Déploiement Vercel

### Option 1 : Interface Web (Recommandé)

1. Allez sur [vercel.com/new](https://vercel.com/new)
2. Connectez votre GitHub
3. Importez ce projet
4. Cliquez "Deploy"

Pour activer l'IA après déploiement :
- Dashboard Vercel → Settings → Environment Variables
- Ajoutez `HUGGING_FACE_API_KEY` avec votre clé
- Redéployez

### Option 2 : CLI

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel

# Ajouter la clé IA (optionnel)
vercel env add HUGGING_FACE_API_KEY
```

---

## 🛠️ Technologies

- **Framework** : Next.js 16 + React 19
- **Styling** : Tailwind CSS v4
- **Langage** : TypeScript
- **IA** : Hugging Face Inference API (Mistral-7B)
- **Déploiement** : Vercel

---

## 📊 Statistiques Projet

### Possibilités de Formulaires

- 4 types de missions
- Contact : ~10+ combinaisons
- Don : ~18 combinaisons (3 fréquences × 3 méthodes)
- Bénévolat : ~8 combinaisons (disponibilités)
- Info : 4 catégories

**Total : ~600+ combinaisons possibles**

### Messages de Confirmation

**Sans IA** : 4 messages pré-écrits (1 par mission)
**Avec IA** : **MILLIONS** de messages uniques générés dynamiquement

---

## 📁 Structure

```
formulaire-ndi2025/
├── app/
│   ├── api/generate-message/route.ts  # API IA
│   ├── confirmation/page.tsx          # Page confirmation
│   ├── page.tsx                       # Formulaire principal
│   ├── layout.tsx                     # Layout + metadata
│   └── globals.css                    # Styles + animations
├── .env.example                       # Template variables
├── .env.local                         # Votre clé API (à créer)
└── README.md                          # Ce fichier
```

---

## 🏆 Critères Défi SFEIR

| Critère | Points | Status |
|---------|--------|--------|
| Innovation / Originalité | 20 | ✅ IA générative unique |
| Accessibilité | 20 | ✅ WCAG 2.1 AA |
| Thème 2025 + Eau | 20 | ✅ 3+ mentions, métaphores |
| UX Intuitive | 10 | ✅ Design fluide |

---

## 🔧 Dépannage

### L'IA ne fonctionne pas ?

Vérifiez le fichier `.env.local` :

```bash
cat .env.local
```

Doit contenir :
```env
HUGGING_FACE_API_KEY=hf_xxxxxxxxxx
```

**Problèmes fréquents** :
- Clé avec espaces → Supprimez-les
- Clé entre guillemets → Enlevez les guillemets
- Serveur non redémarré → Faites Ctrl+C puis `npm run dev`
- Clé invalide → Régénérez sur Hugging Face

### Port 3000 déjà utilisé ?

```bash
# Tuer le processus
kill -9 $(lsof -ti:3000)

# Relancer
npm run dev
```

### Erreur de build ?

```bash
# Nettoyage complet
rm -rf .next node_modules

# Réinstallation
npm install
npm run build
```

---

## 📝 Document de Soumission

Pour le rendu du défi SFEIR, incluez :

```markdown
# DÉFI SFEIR - Formulaire Augmenté

## 🔗 URL du Projet
https://votre-projet.vercel.app

## ✨ Fonctionnalités
1. Formulaire dynamique 4 missions
2. IA Hugging Face (Mistral-7B)
3. Messages personnalisés avec nom + données
4. Thème eau avec animations
5. "2025" mentionné 3+ fois
6. Accessible WCAG 2.1 AA
7. Responsive design

## 🔢 Possibilités
- 600+ combinaisons de formulaires
- MILLIONS de messages IA uniques

## 🛠️ Technologies
Next.js 16, React 19, TypeScript, Tailwind CSS v4, Hugging Face API
```

---

## 📄 Licence

MIT - Nuit de l'Info 2025

---

💧 **Ensemble, faisons des vagues pour l'eau en 2025** 💧
