# Akshay Pratap Singh — Portfolio

Modern portfolio built with **React.js** — deployable on Vercel.

## Tech Stack Shown
- Frontend: React.js, Next.js, HTML5, CSS3, JavaScript, Bootstrap
- Backend: Java, Spring Boot, REST API
- Database: MySQL
- Tools: GitHub, DSA

## Setup & Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Add your photo
# Copy your photo to: src/assets/my-photo.jpg
# Then in App.jsx, replace the photo-initials div with:
# <img src={myPhoto} alt="Akshay" />
# And add at top: import myPhoto from "./assets/my-photo.jpg";

# 3. Start development server
npm start
```

## Deploy to Vercel (Free)

### Option 1 — Vercel CLI
```bash
npm install -g vercel
vercel login
vercel
# Follow prompts → your site is live!
```

### Option 2 — GitHub + Vercel Dashboard
1. Push this project to GitHub
2. Go to https://vercel.com → New Project
3. Import your GitHub repo
4. Framework: **Create React App**
5. Click Deploy → Done! 🚀

## Add Your Real Photo

In `src/App.jsx`, find this line:
```jsx
<div className="photo-initials">APS</div>
```

Replace with:
```jsx
import myPhoto from "./assets/my-photo.jpg";
// ...
<img src={myPhoto} alt="Akshay Pratap Singh" />
```

## Customize

- **Projects** → Edit `PROJECTS` array in `App.jsx`
- **Skills** → Edit `SKILLS` array in `App.jsx`  
- **Colors** → Edit CSS variables in `App.css` `:root`
- **Contact info** → Search for `ashusingh41537` and update

## File Structure
```
portfolio/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx        ← Main component (all sections)
│   ├── App.css        ← All styles
│   ├── index.js       ← Entry point
│   └── index.css      ← Global reset
└── package.json
```
Thank you
