<div align="center">

# ✨ Muhammad Mubashar — Personal Portfolio

<img src="https://readme-typing-svg.demolab.com?font=Outfit&weight=700&size=28&pause=1000&color=00D4FF&center=true&vCenter=true&width=600&lines=Frontend+Developer+%F0%9F%9A%80;Network+%26+Telecom+Student+%F0%9F%93%A1;UI%2FUX+Enthusiast+%F0%9F%8E%A8;Tech+Explorer+%F0%9F%94%AD" alt="Typing SVG" />

<br/>

[![Portfolio](https://img.shields.io/badge/🌐_Live_Portfolio-00d4ff?style=for-the-badge&logoColor=white)](https://muhammad-mubashar.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Muhammad-Mubashar)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/muhammad-mubashar)

<br/>

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)

</div>

---

## 🎯 About This Portfolio

A **modern, fully-responsive personal portfolio** built from the ground up with a premium cyber aesthetic. Showcasing projects, skills, and experience through smooth animations, glassmorphism UI, and an eye-catching tri-color design system.

### 🎨 Design System
| Role | Color | Hex |
|---|---|---|
| ⚡ Primary | Cyber Cyan | `#00d4ff` |
| 💜 Secondary | Electric Violet | `#7b2ff7` |
| 🔥 Accent | Neon Orange | `#ff6b35` |

---

## 🚀 Features

| Feature | Description |
|---|---|
| 🎬 **Hero Section** | Animated Lottie developer illustration with typewriter effect |
| 👤 **About Me** | Profile photo with animated ring glow + stats cards |
| 💼 **Projects** | Cards with Live Demo, GitHub & YouTube demo links |
| 🏆 **Certificates** | Visual certificate gallery |
| 🛠️ **Tech Stack** | Icon grid of all technologies used |
| 📬 **Contact** | FormSubmit-powered contact form + LocalStorage guestbook |
| ✨ **Animations** | AOS scroll animations + Framer Motion transitions |
| 📱 **Responsive** | Mobile-first design, works on all screen sizes |
| 🌟 **Welcome Screen** | Premium animated loading screen |

---

## 🛠️ Tech Stack

### Frontend
- **React 18** — Component-based UI
- **Vite** — Lightning-fast build tool
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Page transitions & animations
- **AOS** — Scroll-triggered animations
- **Lottie React** — Animated SVG illustrations

### UI Components
- **Material UI (MUI)** — Icon components
- **Lucide React** — Icon library
- **SweetAlert2** — Beautiful alert dialogs

### Form / Contact
- **FormSubmit** — No-backend contact form
- **LocalStorage** — Client-side guestbook

---

## 📁 Project Structure

```
📦 Muhammad Mubashar Portfolio
├── 📂 public/
│   ├── 🖼️  MubasharPhoto.jpg     # Profile photo
│   ├── 🎨 *.svg                  # Tech stack icons
│   └── 📄 index.html
├── 📂 src/
│   ├── 📂 Pages/
│   │   ├── 🏠 Home.jsx           # Hero section
│   │   ├── 👤 About.jsx          # About + stats
│   │   ├── 💼 Portofolio.jsx     # Projects, certs, tech
│   │   ├── 📬 Contact.jsx        # Contact form
│   │   └── 🌟 WelcomeScreen.jsx  # Loading screen
│   ├── 📂 components/
│   │   ├── 🧭 Navbar.jsx         # Fixed navigation
│   │   ├── 🃏 CardProject.jsx    # Project cards
│   │   ├── 💬 Commentar.jsx      # Guestbook (localStorage)
│   │   └── 🎨 Background.jsx     # Animated background
│   ├── 🎨 index.css              # Global styles
│   └── ⚙️  App.jsx               # Root component
├── 📄 vite.config.js
├── 📄 tailwind.config.js
└── 📄 package.json
```

---

## ⚡ Getting Started

### Prerequisites
- Node.js `>= 18.x`
- npm `>= 9.x`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Muhammad-Mubashar/portfolio.git

# 2. Navigate into the directory
cd portfolio

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. 🎉

### Build for Production

```bash
npm run build
```

---

## 📂 Adding Your Projects

Projects are defined locally in [`src/Pages/Portofolio.jsx`](./src/Pages/Portofolio.jsx) in the `LOCAL_PROJECTS` array. To add a new project:

```js
{
  id: "7",
  Title: "Your Project Name",
  Description: "Short description of what the project does.",
  Img: "https://your-image-url.com/screenshot.jpg",
  Link: "https://your-live-demo.com",        // Live demo URL
  Github: "https://github.com/you/project",  // GitHub repo URL
  Youtube: "https://youtube.com/watch?v=...", // Demo video URL
  TechStack: ["React", "Node.js"],
}
```

---

## 📬 Contact Form Setup

The contact form uses [FormSubmit](https://formsubmit.co/) — no backend required!

Update the email in `src/Pages/Contact.jsx`:
```jsx
action="https://formsubmit.co/YOUR_EMAIL@gmail.com"
```

---

## 🌐 Deployment

This portfolio is optimized for deployment on:

[![Vercel](https://img.shields.io/badge/Deploy_on_Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)
[![Netlify](https://img.shields.io/badge/Deploy_on_Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://netlify.com)

```bash
# Build command
npm run build

# Output directory
dist/
```

---

## 📸 Screenshots

> _Coming soon — deploy to see it live!_

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Made with ❤️ by Muhammad Mubashar**

<img src="https://readme-typing-svg.demolab.com?font=Outfit&size=16&pause=2000&color=7B2FF7&center=true&vCenter=true&width=400&lines=Thanks+for+visiting+my+portfolio+✨;Let's+build+something+amazing+together+🚀" alt="Footer" />

</div>
