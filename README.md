# Mohana Mahalakshmi S — Portfolio

Modern, responsive personal developer portfolio built with **Vite**, **React**, **TypeScript**, **Tailwind CSS v4**, **Three.js**, and **Framer Motion**.

## Quick Commands

```powershell
npm install
npm run dev      # Start local dev server
npm run build    # Typecheck & build production bundle to dist/
npm run preview  # Serve production build locally at http://127.0.0.1:4173
```

## Document Structure

All portfolio content and document mappings live in `src/data/portfolio.ts`.

```text
public/
  certificates/
    technical/           # Sri Kalki Python & Java Diploma PDFs + previews
    ai-technology/       # UiPath, IBM SkillsBuild, P2E Skills certificates
    french/
      french-a1/         # Le Triomphe Institut Français — Niveau A1
      french-a2/         # Le Triomphe Institut Français — Niveau A2
    other/               # Reserve folder for additional professional certificates
  research/
    published/           # ICAISDA 2026 Certificate of Appreciation PDF
  project-reports/
    codeshield-ai/       # codeshield_ai_report.pdf
    gestureos/           # gestureos_report.pdf
    datasentinel-ai/     # datasentinel_ai_inspection_summary.pdf
```

To enable any pending PDF button, drop the real file into the matching folder above and set its path (`reportPdfUrl` or `publishedPdfUrl`) in `src/data/portfolio.ts`, then run `npm run build`.
