# Pranav Tapdiya — Portfolio

> **Data Science Student · AI Developer · App Builder**  
> 3rd-year DS @ RCOEM Nagpur · Founder @ aakaraistudios

A clean, modern, and professional personal portfolio website built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

🌐 **Live Site:** [pranavtapdiya.vercel.app](https://pranavtapdiya.vercel.app)

---

## ✨ Features

- 🌑 **Dark Theme** — sleek dark UI with purple/teal gradient accents
- 📱 **Fully Responsive** — mobile, tablet, and desktop layouts
- 🎞️ **Smooth Animations** — Framer Motion scroll reveal & entrance animations
- 🔍 **SEO Optimised** — full metadata, Open Graph, and Twitter cards
- 📩 **Contact Form** — client-side validation built in
- ⚡ **Vercel Ready** — `vercel.json` included for instant deploy

---

## 🏗️ Tech Stack

| Layer      | Technology             |
|------------|------------------------|
| Framework  | Next.js 14 (App Router)|
| Language   | TypeScript             |
| Styling    | Tailwind CSS           |
| Animations | Framer Motion          |
| Fonts      | Inter · JetBrains Mono |
| Deploy     | Vercel                 |

---

## 📂 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx        # Root layout with SEO metadata & fonts
│   ├── page.tsx          # Main page (composes all sections)
│   └── globals.css       # Global styles & custom design tokens
├── components/
│   ├── Navbar.tsx        # Sticky nav with mobile hamburger menu
│   ├── Hero.tsx          # Full-viewport hero with animated blobs
│   ├── About.tsx         # Two-column about section
│   ├── Skills.tsx        # Grouped skill cards
│   ├── Projects.tsx      # Project grid with hover overlays
│   ├── Experience.tsx    # Timeline-style experience section
│   ├── Contact.tsx       # Contact form + social links
│   └── Footer.tsx        # Dark footer
├── public/               # Static assets & OG image
├── tailwind.config.ts    # Custom design tokens & theme
├── next.config.js
├── vercel.json
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** (or yarn / pnpm)

### Install & Run

```bash
# Clone the repo
git clone https://github.com/pranavtapdiya/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

---

## 🛠️ Sections

| Section    | Description                                      |
|------------|--------------------------------------------------|
| **Hero**   | Full-screen intro with animated gradient blobs   |
| **About**  | Background, education, and what I do             |
| **Skills** | Grouped tech skills with category labels         |
| **Projects** | Cards for key projects with tech badges        |
| **Experience** | Timeline of roles and achievements          |
| **Contact** | Email form + GitHub / LinkedIn links            |

---

## ☁️ Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Vercel auto-detects Next.js and deploys instantly — no config needed.

Or deploy via CLI:

```bash
npx vercel
```

---

## 📫 Contact

| Platform | Link |
|----------|------|
| GitHub   | [github.com/pranavtapdiya](https://github.com/pranavtapdiya) |
| Email    | Available via the contact form on the site |

---

© 2026 Pranav Tapdiya — All rights reserved.
