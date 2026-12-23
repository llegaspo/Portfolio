# 👨‍💻 Jed Lordy S. Legaspo - Personal Portfolio

> **A personal portfolio website showcasing my journey as a hackathon competitor, and full-stack developer.**

![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 📖 Overview

This repository houses the source code for my personal portfolio. It is designed to be fast, type-safe, and responsive.

It serves as a central hub for my professional history, hackathon achievements, and technical projects. The live site at [me.fedder.dev](https://me.fedder.dev) is a set of plain files on my own server.

## 📂 Project Structure

* **`Portfolio/`**: The website, built with **Vite**, **React** and **TypeScript**.
* **`backend/`**: An early server. The live site doesn't use it.
* **`.github/workflows/site.yml`**: Tests the site and publishes it.

## 🚀 Tech Stack

* **Build Tool:** [Vite](https://vitejs.dev/) (for lightning-fast HMR and bundling)
* **Language:** [TypeScript](https://www.typescriptlang.org/) (for robust type safety)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/) (utility-first styling)
* **Hosting:** My VPS, with [Caddy](https://caddyserver.com/)

## 📦 Publishing

Each merge into `main` is tested, built and sent to the VPS. The server keeps the last five releases, so an update can be undone.

The GitHub page reads `github.json`. The workflow makes that file from my public GitHub profile, and refreshes it once a day.

## 🌟 Portfolio Sections

### 💼 Professional Experience
A timeline of my industry contributions and career growth:
* **Software Engineering:** Professional contributions to scalable software systems.
* **Internship:** Practical application of academic concepts in a real-world enterprise environment.
* **Freelance Full Stack Developer:** extensive experience delivering custom web solutions for clients, managing the full lifecycle from design to deployment.

### 🏆 Competitions & Hackathons
A showcase of my participation and wins in the tech scene, including:
* **Ceb-i Hacks 2025 (MCIA):** Top 25 Finalist (Suroy App)
* **Philippine Startup Challenge (PSC) X:** Top 25 Finalist (Panday)
* **IBPAP Hackathon:** Participant (PALengke)
* **Notion Hackathon:** Team Leader (EduRoad)

### 💻 Projects
Detailed case studies of my development work, ranging from academic capstones to rapid hackathon prototypes using React Native, Flutter, and Next.js.

### 🎓 Education
* **University of the Philippines Cebu:** Computer Science / Software Engineering coursework and academic milestones.

## 🛠️ Local Development

You need Node 24 and pnpm.

```bash
git clone https://github.com/llegaspo/Portfolio.git
cd Portfolio/Portfolio
pnpm install
pnpm dev
```

To see the GitHub page with real activity, save it first:

```bash
GITHUB_TOKEN=$(gh auth token) node scripts/save-github.mjs public/github.json
```

## 📬 Contact

Feel free to reach out for collaborations or opportunities!

* **Email:** [jed.lordy123@gmail.com](mailto:jed.lordy123@gmail.com)
* **LinkedIn:** [linkedin.com/in/jed-lordy-legaspo-9a55041a0](https://linkedin.com/in/jed-lordy-legaspo-9a55041a0)
* **GitHub:** [github.com/llegaspo](https://github.com/llegaspo)

---
*©2026 Jed Lordy S. Legaspo. Built with Vite & TypeScript.*
