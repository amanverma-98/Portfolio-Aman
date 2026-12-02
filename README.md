# Aman Verma | AI Engineer

Personal portfolio and project showcase for my work in AI and machine learning.
It brings together selected projects, experience, skills, writing, achievements,
and résumé in a responsive, single-page website.

> "Building intelligent agents, designing RAG pipelines, connecting tools, and
> making multiple agents work together to solve real problems — that's what I
> find interesting."

At the Machine Learning Centre of Excellence (MLCoE), I'm building Recruit.AI,
an agentic recruitment and assessment platform. My work spans machine learning,
deep learning, NLP, generative AI, and agentic systems. Away from projects,
I'm usually solving LeetCode problems (500+), exploring research papers, or
following cricket, especially Virat Kohli and RCB. I'm pursuing a B.Tech. in
Computer Science Engineering (AI/ML); the site also highlights an 8.87 CGPA
and five hackathon honors.

## What's on the site

- About, experience, education, and selected achievements
- Six projects: Talk2, YouTube Chatbot, RecruitAI Agent, AyushCare, OrbionX,
  and AwadhLease
- Technical skills, writing, résumé, and contact links
- Light and dark themes with the selected preference saved in the browser

## Technology

- **Site:** Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion
- **AI/ML:** Python, PyTorch, scikit-learn, LangChain, LangGraph, FastAPI
- **Data and tooling:** PostgreSQL, MongoDB, FAISS, Docker, GitHub Actions
- **Hosting:** Static export deployed to GitHub Pages

## Run locally

Requires Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000/Portfolio-Aman/](http://localhost:3000/Portfolio-Aman/).

## Validate and build

```bash
npm run lint
npm run typecheck
npm test
```

`npm test` creates the static export and runs the portfolio tests. The exported
site is written to `out/`.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` runs on pushes to `main` and can
also be started manually from the Actions tab. It installs dependencies, runs
linting and type-checking, builds the static site through `npm test`, and
deploys the `out/` directory.

1. Keep the repository name as `Portfolio-Aman`, or change `basePath` in
   `next.config.ts` to match the repository name.
2. In GitHub, open **Settings → Pages** and set the deployment source to
   **GitHub Actions**.
3. Push to `main` and follow the workflow in the Actions tab.

With the repository named `Portfolio-Aman`, the site is published at
[amanverma-98.github.io/Portfolio-Aman](https://amanverma-98.github.io/Portfolio-Aman/).

## Assets

Original résumé and profile-photo files are in `assets/`. Their served copies,
along with optimized image previews, are in `public/assets/`. The public copies
are used by the static export.

## Project structure

```text
.
├── .github/workflows/  GitHub Pages deployment
├── assets/             Original résumé and profile photo
├── public/assets/      Assets served by the site
├── src/
│   ├── app/            Portfolio page, styles, and layout
│   └── components/     Reusable interface components
└── tests/              Static-export tests
```

## Profiles

- [GitHub](https://github.com/amanverma-98)
- [LinkedIn](https://www.linkedin.com/in/aman-verma-8126b7324)
- [Medium](https://medium.com/@coderaman18)
