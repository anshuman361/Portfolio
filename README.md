# Anshuman Pandey — Full-Stack & AI Developer Portfolio

A hand-drawn sketch & neobrutalist portfolio website cloned and enhanced from [devansh-ai.vercel.app](https://devansh-ai.vercel.app/), customized for **Anshuman Pandey** (B.Tech at MANIT Bhopal, Full-Stack & AI Developer).

Includes a **Fully Functional Admin CMS Dashboard** (`/admin`) to modify, customize, export/import, and save any detail on the website in real time.

---

## ✨ Features

- **Exact Hand-Drawn Notebook / Sketch Aesthetic**:
  - Handwritten Google typography pairing (`Patrick Hand` for main body text, `Kalam` for bold headings).
  - Wobbly hand-drawn border shapes, taped photo cards, hard drop shadows, and subtle dot-grid paper background.
  - Sinuous milestone timeline connected with dashed hand-drawn SVG curves.
  - Interactive hover tilts, wavy scribble underlines, and sketch button press effects.
- **Customized for Anshuman Pandey (Resume Integrated)**:
  - **Identity**: B.Tech in Electrical Engineering (Minor in Computer Science) at MANIT Bhopal (CGPA: 8.12).
  - **Key Projects**: AI Meeting Intelligence Platform (Mistral AI, Faster-Whisper, ChromaDB, LangChain LCEL), BikeLo (MERN Bike Rental with Hourly Conflict Resolution & Razorpay), Ishori E-Commerce Platform.
  - **Experience**: Full-Stack Developer Intern @ Ishori E-commerce (Next.js 15, React 19, JWT RBAC, Razorpay).
  - **Achievements**: 1,000+ DSA Solved (LeetCode/GfG), Global Rank 186 in CodeChef Starters 254 (among 15K+), Smart India Hackathon (SIH) Grand Finale Finalist, Core Member at Zenith (MANIT Programming Club), JEE Mains Top 1.69%ile (98.31%ile).
- **Functional Admin CMS Dashboard (`/admin`)**:
  - **Profile & Hero Editor**: Modify name, tagline, hero headline, quote, availability status, target roles, email, phone, and social links.
  - **Projects CMS**: Full CRUD to add, reorder, edit, or delete projects with Problem, Solution, Impact, Metrics, and Tech Stack pills.
  - **Skills Editor**: Add custom skill categories and manage interactive pill tags.
  - **Journey Milestones**: Add, reorder, or edit milestone numbers, titles, and subtexts.
  - **Experience & Internships**: Manage past work experiences and bullet points.
  - **Achievements**: Add/edit hackathon and coding achievements.
  - **Services & Proof**: Edit 4 metric counter cards and service offerings.
  - **Raw JSON Editor**: Advanced direct JSON editor for power users.
  - **Data Persistence & Backups**: Changes persist to local file (`data/portfolio.json`) and `localStorage`, with one-click **JSON Export**, **JSON Import**, and **Reset to Resume Defaults**.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

### 3. Open Admin CMS Dashboard
Visit [http://localhost:3000/admin](http://localhost:3000/admin) or click the **Admin** badge in the navbar to open the editor.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```
anshuman-portfolio/
├── app/
│   ├── layout.tsx                # Root layout with fonts & toast provider
│   ├── page.tsx                  # Main portfolio homepage
│   ├── admin/
│   │   └── page.tsx              # Admin CMS dashboard
│   ├── api/
│   │   └── portfolio/
│   │       └── route.ts          # API endpoint for data persistence
│   └── globals.css               # Hand-drawn sketch styling & CSS variables
├── components/
│   ├── Navbar.tsx                # Sticky sketch navigation with mobile drawer
│   ├── Hero.tsx                  # Hero section with wobbly card & tape detail
│   ├── Journey.tsx               # Milestone timeline with curved dashed line
│   ├── Skills.tsx                # Categorized skills cards with pill tags
│   ├── Projects.tsx              # Featured build & Case studies
│   ├── Proof.tsx                 # Credibility metric counter cards
│   ├── Experience.tsx            # Work history & internship cards
│   ├── Achievements.tsx          # Hackathons & competitive coding
│   ├── Services.tsx              # Service offerings & capabilities
│   ├── About.tsx                 # Builder mindset & core values
│   ├── Contact.tsx               # Contact channels & interactive message form
│   ├── Footer.tsx                # Hand-drawn footer with links
│   ├── NotificationToast.tsx     # Toast notifications for save/reset actions
│   ├── icons/
│   │   └── SocialIcons.tsx       # Custom SVG icons (GitHub, LinkedIn, LeetCode)
│   └── admin/
│       ├── ProfileEditor.tsx     # Profile, hero, and bio editor
│       ├── ProjectsEditor.tsx    # Project CRUD editor
│       ├── SkillsEditor.tsx      # Skills & categories editor
│       ├── JourneyEditor.tsx     # Timeline milestone editor
│       ├── ExperienceEditor.tsx  # Work history editor
│       ├── AchievementsEditor.tsx# Achievements editor
│       └── ServicesEditor.tsx    # Services & proof metrics editor
├── context/
│   └── PortfolioContext.tsx      # State management, local storage, API sync
├── data/
│   ├── defaultPortfolio.ts       # Anshuman Pandey's default resume data
│   └── portfolio.json            # Dynamic persisted data store
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚢 Deploying to Vercel

1. Push this repository to your GitHub account.
2. Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Select your repository and click **Deploy**. Next.js App Router will be detected automatically!
