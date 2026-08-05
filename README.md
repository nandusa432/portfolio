# Nandu S A — Portfolio

Premium personal portfolio built with Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

## Features

- Dark/light theme with system preference detection
- Case studies for NDA/private projects (no fake demos or repos)
- MDX blog
- GitHub public profile integration (no env vars)
- Command palette (`Ctrl/Cmd + K`)
- Terminal mode + Konami easter egg
- Mailto contact form
- Resume download at `/resume/Nandu_SA_Resume.pdf`

## Local development

```bash
cd client
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Import this repository in Vercel
2. Set **Root Directory** to `client`
3. Framework preset: Next.js
4. No environment variables required
5. Deploy

Or from the `client` folder:

```bash
npx vercel
```

## Project structure

```
client/
  app/           # App Router pages & SEO routes
  components/    # UI, sections, motion, mockups
  content/       # Experience, skills, projects, blog MDX
  hooks/
  lib/
  public/resume/ # Resume PDF
  types/
```

## Contact

- Email: nandusa432@gmail.com
- GitHub: https://github.com/nandusa432
- LinkedIn: https://www.linkedin.com/in/nandu-s-a-18230b1b4/
