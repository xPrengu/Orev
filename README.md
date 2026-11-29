# OREV Nursing Reviewer

A public, mobile-friendly learning library for the 13 OREV medical-surgical nursing cases.

## Current learning features

- **Pathophysiology:** MI and COPD have interactive, grouped diagrams with PDF-coordinate clickable overlays. Cases 03–07 display their original case-map exports with pan / zoom support; their interactive node explanations remain separate from the source-image view.
- **Diagnostics:** expandable, case-specific test summaries for Cases 01–07 describing purpose, important findings, and interpretation.
- **Medications and treatment:** expandable, case-specific study notes for Cases 01–07 explaining treatment targets, examples from the reviewed case maps, and important monitoring points. This is not a prescription or dosing guide.
- **Nursing Care Plan:** case-specific general study plans for Cases 01–07, displayed in the seven-column format: Assessment, Nursing Diagnosis, Scientific Explanation, Planning, Intervention, Rationale, and Evaluation. Interventions are grouped into Independent, Dependent, and Collaborative, with paired rationales. Priorities explicitly numbered in a source map are distinguished from suggested study priorities.
- **Case library:** all 13 OREV cases are catalogued. Cases 01–07 currently have learning content; Cases 08–13 remain planned.
- **Build validation:** GitHub Actions runs dependency installation and a production Vite build on pushes to `main` and on pull requests.

There is deliberately **no quiz section**. OREV is designed as a learning and concept-review resource.

## Run in StackBlitz

Open the public repository: https://stackblitz.com/github/xPrengu/Orev

The project uses Vite and React. Run `npm install` then `npm run dev` in the StackBlitz terminal.

## Deploy

The production branch is `main`. Cloudflare should rebuild and publish each new commit using the connected Git integration.

For a Vite build, use:
- Build command: `npm run build`
- Output directory: `dist`

## Reference and development notes

- The MI and COPD pathway nodes and links are transcribed from the reviewed FigJam source boards and expanded with node explanations. Clickable image regions are mapped from the uploaded one-page FigJam PDF exports. Original board JPGs are served from `public/maps/mi-pathophysiology.jpg` and `public/maps/copd-pathophysiology.jpg`; hotspot geometry is stored in `src/data/figjamHotspots.js`.
- Case learning content for Cases 03–07 is based on the supplied OREV case-map PDFs and Brunner & Suddarth, 15th edition chapter references shown in those maps.
- The NCP reference library follows the seven-column organization in the supplied NCP PDF and contains prewritten general study plans.
- General NCPs are learning references and must be individualized to the actual patient assessment and current orders. Do not enter names, birth dates, hospital numbers, or other identifiable details in the public website.
- Light, dark, and system appearance choices are available in Settings; the preferred pathophysiology display and reduced-motion option are stored in the browser.

## Academic and privacy note

This is an educational study aid, not a clinical decision-support tool. Check course content against the assigned reference, current institutional guidance, and instructor requirements. Medication content is for study and must not be treated as a patient-specific order. Do not publish identifiable patient information.
