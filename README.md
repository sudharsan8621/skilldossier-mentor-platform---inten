
# SkillDossier.io — Mentorship & Career Growth (Frontend)

A responsive, modern React + Vite + Tailwind app that showcases a **mentor–mentee platform**.  
Built for the *Frontend / Website Developer Internship – Assignment*.

## ✨ Highlights
- Clean, minimal UI with **TailwindCSS**
- **Responsive** across devices
- **Mentor profiles**, search & skill filter
- **Dashboard-style UI** for mentor–mentee connections (frontend only)
- **Framer Motion** animations & **Dark/Light** theme
- **Accessible**: keyboard-friendly, ARIA labels, focus styles
- Deployed easily to **Netlify/Vercel/GitHub Pages**

## 🧱 Tech Stack
- React + Vite
- TailwindCSS
- React Router
- Framer Motion

## 📂 Project Structure
```
skilldossier-mentor-platform/
├─ public/
│  └─ logo.svg
├─ src/
│  ├─ assets/
│  ├─ components/
│  │  ├─ MentorCard.jsx
│  │  └─ Stat.jsx
│  ├─ contexts/
│  │  └─ ThemeContext.jsx
│  ├─ data/
│  │  └─ mentors.json
│  ├─ pages/
│  │  ├─ Auth.jsx
│  │  ├─ Dashboard.jsx
│  │  ├─ Home.jsx
│  │  ├─ Mentors.jsx
│  │  └─ NotFound.jsx
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
└─ vite.config.js
```

## ▶️ Setup & Run
```bash
# 1) Install deps
npm install

# 2) Start dev server
npm run dev

# 3) Build for production
npm run build && npm run preview
```

## 🚀 Deployment

### Netlify
- New site → Import from Git → pick your repo
- Build command: `npm run build`
- Publish directory: `dist`

### Vercel
- New Project → Import from Git
- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

### GitHub Pages (Static Export)
- Build locally: `npm run build`
- Push to repo → Serve `dist/` via GitHub Pages (or use an action for Vite deploy).

> **Note:** React Router uses history API; for GitHub Pages, configure a 404 fallback. Netlify & Vercel handle this automatically.

## 🧪 Screenshots
Add these after running locally:
- Home page
- Mentors listing with filter
- Dashboard
- Dark mode

## ✅ Assignment Mapping (SkillDossier.io)
- **Mentor profiles & skill-development sections:** `/mentors` with filtering and profiles
- **Dashboard-style UI:** `/dashboard` with stats, upcoming sessions, quick actions
- **Minimal, responsive, learner-focused design:** Tailwind utility classes, semantic HTML
- **Bonus:**
  - Smooth animations (Framer Motion)
  - Theme switcher (Light/Dark)
  - Accessibility features (labels, focus rings, aria attributes)

## 📌 Notes
- This is a **frontend-only** demo; forms show alerts instead of real network requests.
- Dummy mentor data is in `src/data/mentors.json`.

---

**Author:** Your Name  
**License:** MIT
