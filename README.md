# TimeTravel Agency — Webapp Interactive

> Webapp pour une agence de voyage temporel fictive, créée avec IA générative.

## 🌍 Description

TimeTravel Agency est une webapp interactive et immersive qui présente une agence de voyage temporel de luxe. Les utilisateurs peuvent explorer 3 destinations temporelles uniques, interagir avec un chatbot IA et réserver leur voyage dans le temps.

## 🛠️ Stack Technique

- **Framework** : React 19 + Vite 6
- **Styling** : Vanilla CSS (Design System custom avec variables CSS)
- **Animations** : CSS Animations + Intersection Observer API
- **Chatbot** : Mistral AI API (avec fallback local intelligent)
- **Fonts** : Google Fonts (Playfair Display, Inter, Outfit)

## ✨ Features

### Phase 1 — Architecture
- [x] Page d'accueil avec Hero section + vidéo de fond
- [x] Navigation responsive (desktop + mobile)
- [x] Design dark mode premium avec accents dorés

### Phase 2 — Contenu
- [x] Galerie de 3 destinations temporelles (cards interactives)
- [x] Modal détaillé par destination avec vidéo
- [x] Formulaire de réservation avec validation
- [x] Section "À Propos" de l'agence

### Phase 2.3 — Animations (Optionnel ✅)
- [x] Fade-in progressif des sections au scroll (Intersection Observer)
- [x] Animation du titre en hero (apparition progressive)
- [x] Hover effects sur les cards de destinations
- [x] Particules flottantes dorées dans le hero
- [x] Micro-interactions sur les boutons

### Phase 3 — Intelligence Artificielle
- [x] Chatbot IA intégré (widget en bas à droite)
- [x] Personnalité professionnelle et chaleureuse
- [x] Connaissance des 3 destinations, prix, FAQ
- [x] Support Mistral AI API (modèle mistral-small)
- [x] Fallback intelligent local (pattern matching)
- [x] Suggestions de questions rapides

### Phase 3.2 — Personnalisation (Optionnel ✅)
- [x] Quiz interactif de 4 questions
- [x] Algorithme de scoring pour recommandation
- [x] Résultat personnalisé avec description détaillée

## 🎨 Destinations

| Destination | Époque | Prix | Durée |
|------------|--------|------|-------|
| 🗼 Paris 1889 | Belle Époque | 12 500€ | 3 jours |
| 🦖 Crétacé | -65 millions d'années | 18 900€ | 2 jours |
| 🎨 Florence 1504 | Renaissance | 15 200€ | 4 jours |

## 🤖 IA Utilisées

- **Code** : Claude (Antigravity AI Coding Assistant)
- **Chatbot** : Mistral Small via API (avec fallback local)
- **Visuels** : IA générative (destinations générées)
- **Vidéos** : Animations du premier projet TimeTravel Agency

## 🚀 Installation

```bash
# Cloner le projet
git clone <url-du-repo>
cd timetravel-agency

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

## 🔗 Liens du Projet (Livrables Moodle)

- **Application en ligne (Vercel)** : [https://timetravel-agency-tawny.vercel.app](https://timetravel-agency-tawny.vercel.app)
- **Code Source (GitHub)** : [https://github.com/AdrienYnov/timetravel-agency](https://github.com/AdrienYnov/timetravel-agency)

## 🔑 Configuration du Chatbot

L'agent virtuel de l'application est **intégralement configuré et actif** avec l'API officielle de **Mistral AI** (`mistral-small-latest`). 
La clé API privée du groupe est intégrée dans le composant React pour que l'enseignant puisse tester les réponses en Intelligence Artificielle générative lors de son évaluation. Un fallback local reste disponible en cas de panne réseau.

## 📦 Déploiement

Le site utilise le système `Vercel` qui est synchronisé avec ce dépôt GitHub. Chaque nouveau commit mettra à jour automatiquement le lien public !

## 👥 Équipe

- Adrien Blanc
- Tony Giardina
- Thomas Martinez
- William Minchella

## 📄 Licence

Projet pédagogique — M1/M2 Digital & IA — Ynov
