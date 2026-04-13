# Sitanshu Sarode — Personal Portfolio

A modern, premium personal portfolio website built with **React + Vite**, featuring smooth Framer Motion animations, glassmorphism design, and a fully centralized data layer.

## 🚀 Running Locally

```bash
npm install
npm run dev
```

## 📁 Folder Structure

```
src/
├── data/
│   └── portfolioData.js   ← ⭐ EDIT THIS FILE to update all content
├── components/
│   ├── Navbar.jsx          ← Responsive sticky nav with scroll-spy
│   ├── ProjectCard.jsx     ← Reusable project card
│   └── SectionHeading.jsx  ← Reusable animated section header
├── sections/
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Resume.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── hooks/
│   └── useScrollSpy.js
├── styles/
│   └── global.css
└── App.jsx
```

## ✏️ How to Edit Content

All personal content lives in **`src/data/portfolioData.js`**. You never need to touch UI code for content updates.

| What to change          | Where to change it                         |
|-------------------------|--------------------------------------------|
| Name, title, intro      | `personalInfo.name/title/tagline`          |
| About paragraph         | `personalInfo.about`                       |
| Email, phone, location  | `personalInfo.email/phone/location`        |
| LinkedIn / GitHub links | `personalInfo.linkedin/github`             |
| Resume PDF              | `personalInfo.resumeLink` → place PDF in `/public/` |
| Add / remove a skill    | `skills` array → add item to category      |
| Add a new project       | `projects` array → add new object          |
| Nav links               | `navLinks` array                           |

### Adding a New Project

```js
// In src/data/portfolioData.js → projects array
{
  id: 6,                          // unique id
  title: "My New Project",
  description: "Short description here.",
  tech: ["React", "Node.js"],
  category: "Full Stack",         // Web | Full Stack | AI/ML | Data
  github: "https://github.com/...",
  demo: "https://...",            // or null
  image: "/projects/my-project.png", // place image in /public/projects/ or use null
}
```

### Adding a Resume PDF

1. Name your PDF `resume.pdf`
2. Place it in the `/public/` folder
3. In `portfolioData.js`, set `resumeLink: "/resume.pdf"`

## 🚀 Deploying

### Vercel (recommended)
1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Framework: Vite — deploy!

### Netlify
1. Build command: `npm run build`
2. Publish directory: `dist`
