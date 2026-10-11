# Prashant Patole — Personal Developer Portfolio

> Personal developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

A sleek, responsive, and high-performance personal developer portfolio showcasing projects, technical skills, academic background, and professional experience of **Prashant Patole** (Java Developer & Aspiring Full Stack Developer).

---

## 🚀 Live Demo

- **Live URL**: [Deploying to Vercel]
- **GitHub Repository**: [https://github.com/Prashant1213/prashant-portfolio](https://github.com/Prashant1213/prashant-portfolio)

---

## 🛠️ Technology Stack

- **Core**: React 19, JavaScript (ES Modules), Vite 8
- **Styling**: Tailwind CSS v4, Custom CSS tokens, Glassmorphism
- **Animations**: Framer Motion
- **Icons**: Lucide React & Custom SVG brand components
- **Deployment**: Vercel

---

## ✨ Features

- **Hero Section**: Dynamic typewriter animation displaying target roles, quick action CTAs, and technology highlight pills.
- **About Me**: Academic summary (B.Tech CSE from SKN Sinhgad College of Engineering, CGPA: 9.59), core strengths, career focus, and profile photo.
- **Technical Skills**: Categorized skills (Programming, Database, Frontend, Tools) with interactive cards.
- **Project Showcase**: Detailed cards for key projects including:
  - **Smart SpeakUp Application** (AI/NLP & Speech-to-Text Android app)
  - **Smart Farm Management System** (Flutter agricultural management app with offline CRUD & PDF export)
  - **Food Appointment System** (Full-stack Spring Boot & React web app with Razorpay & JWT)
  - **HelpHub** (Community assistance frontend platform)
- **Experience**: Full Stack Java Developer Intern at QSpiders (Wakad, Pune).
- **Education**: B.Tech CSE degree details, CGPA callout, and academic highlights.
- **Coding Profiles**: Quick links to verified GitHub and LeetCode profiles.
- **Contact**: Direct email and LinkedIn connection cards plus interactive client-side inquiry form.
- **Smooth Navigation**: Sticky glassmorphic navbar with active section indicators and responsive mobile drawer.

---

## 📂 Project Structure

```text
my-portfolio/
├── public/
│   ├── favicon.svg             # Website favicon
│   ├── profile.jpg             # Profile photo (with profil.jpeg alias)
│   └── PrashantCV.pdf          # Resume document
├── src/
│   ├── assets/                 # Static asset imports
│   ├── components/             # Reusable UI components
│   │   ├── icons.jsx           # Custom SVG icons (GitHub, LinkedIn)
│   │   ├── Navbar.jsx          # Sticky navbar & mobile navigation drawer
│   │   ├── Hero.jsx            # Hero section with typewriter effect
│   │   ├── About.jsx           # About section with photo & highlights
│   │   ├── Skills.jsx          # Categorized technical skill matrix
│   │   ├── Projects.jsx        # Project gallery with filters & links
│   │   ├── Experience.jsx      # Work experience timeline
│   │   ├── Education.jsx       # Academic credentials
│   │   ├── CodingProfiles.jsx  # GitHub & LeetCode profile links
│   │   ├── Contact.jsx         # Contact cards & message form
│   │   └── Footer.jsx          # Footer & scroll-to-top button
│   ├── data/
│   │   └── portfolioData.js    # Single source of truth for all content
│   ├── App.jsx                 # Root layout & animated gradient background
│   ├── index.css               # Global theme tokens, utilities & reset
│   └── main.jsx                # Application entry point
├── index.html                  # HTML template with SEO meta tags
├── package.json                # Project dependencies & scripts
├── vite.config.js              # Vite configuration with Tailwind CSS plugin
└── eslint.config.js            # ESLint rules configuration
```

---

## ⚙️ Local Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18+ recommended)
- [npm](https://www.npmjs.com/) (version 9+ recommended)
- [Git](https://git-scm.com/)

### 1. Clone the repository
```bash
git clone https://github.com/Prashant1213/prashant-portfolio.git
cd prashant-portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser.

---

## 📜 Development & Build Commands

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite local development server with HMR |
| `npm run build` | Bundles and optimizes the production build into `/dist` |
| `npm run lint` | Runs ESLint to check for code quality and hook rules |
| `npm run preview` | Serves the production `/dist` directory locally |

---

## 📝 Customizing Your Content

All personal content is centralized in **`src/data/portfolioData.js`**. You can easily modify:

1. **Profile Info & Links**:
   - `name`, `initials`, `profileImage`: Name and photo paths
   - `email`: Contact email address
   - `linkedIn`, `github`, `leetcode`: Profile URLs
   - `resumePath`: Path to your resume PDF in `/public`
2. **Projects**:
   - Add, edit, or reorder projects in `projectsData`
   - Update repository (`github`) and live demo (`liveDemo`) URLs
3. **Experience & Education**:
   - Adjust dates, roles, institution names, or achievements in `experienceData` and `educationData`
4. **Skills**:
   - Update technologies, categories, and icon names in `skillsData`

---

## 🌐 Deployment Information (Vercel)

This project is optimized for zero-configuration deployment on **Vercel**:
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

Whenever changes are pushed to the `main` branch on GitHub, Vercel will automatically trigger a production redeployment.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
