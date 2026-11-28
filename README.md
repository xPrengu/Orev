# OREV Nursing Reviewer

A public, mobile-friendly learning library for the 13 OREV medical-surgical nursing cases.

## Current learning features

- **MI and COPD pathophysiology maps:** interactive, grouped diagrams based on the reviewed FigJam nodes and links. The original FigJam JPGs have PDF-coordinate hotspot overlays, so students can click the actual board nodes to open explanations. Both image and interactive views support zooming and panning; in full-screen mode, the selected explanation remains docked over the map.
- **Diagnostics:** expandable test summaries describing purpose, important findings, and interpretation.
- **Medications and treatment:** expandable study notes explaining treatment targets, examples from the reviewed case maps, and important monitoring points. This is not a prescription or dosing guide.
- **Nursing Care Plan:** a prewritten general care-plan library displayed in the seven-column format from the supplied NCP template: Assessment, Nursing Diagnosis, Scientific Explanation, Planning, Intervention, Rationale, and Evaluation. Interventions are grouped into Independent, Dependent, and Collaborative, with paired rationales.
- **Case library:** 13 OREV cases are catalogued. MI and COPD have learning content; the other 11 are marked as awaiting content.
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
- Case learning content is based on the assigned Brunner & Suddarth, 15th edition excerpts and the reviewed case maps.
- The NCP reference library follows the seven-column organization in the supplied NCP PDF and contains prewritten general study plans.
- General NCPs are learning references and must be individualized to the actual patient assessment and current orders. Do not enter names, birth dates, hospital numbers, or other identifiable details in the public website.
- Light, dark, and system appearance choices are available in Settings; the preferred pathophysiology display and reduced-motion option are stored in the browser.

## Academic and privacy note

This is an educational study aid, not a clinical decision-support tool. Check course content against the assigned reference, current institutional guidance, and instructor requirements. Medication content is for study and must not be treated as a patient-specific order. Do not publish identifiable patient information.
