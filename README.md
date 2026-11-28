# OREV Nursing Reviewer

A public, mobile-friendly learning library for the 13 OREV medical-surgical nursing cases.

## Current learning features

- **MI and COPD pathophysiology maps:** interactive, grouped diagrams based on the reviewed FigJam maps. Pan and zoom across the concept map, select a node for its explanation, and switch between focused pathway views and the full map.
- **Diagnostics:** expandable test summaries describing purpose, important findings, and interpretation.
- **Medications and treatment:** expandable study notes explaining treatment targets, examples from the reviewed case maps, and important monitoring points. This is not a prescription or dosing guide.
- **Nursing Care Plan:** an editable seven-column workspace matching the supplied NCP template: Assessment, Nursing Diagnosis, Scientific Explanation, Planning, Intervention, Rationale, and Evaluation. Interventions are separated into Independent, Dependent, and Collaborative, with corresponding rationale fields.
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

- The MI and COPD pathway nodes and links are transcribed from the reviewed FigJam source boards and expanded with node explanations.
- Case learning content is based on the assigned Brunner & Suddarth, 15th edition excerpts and the reviewed case maps.
- The NCP builder follows the seven-column organization in the supplied NCP PDF. It does not seed patient information or pre-complete a diagnosis.
- Patient-specific data must come from the actual case assessment. Do not enter names, birth dates, hospital numbers, or other identifiable details in the public website.

## Academic and privacy note

This is an educational study aid, not a clinical decision-support tool. Check course content against the assigned reference, current institutional guidance, and instructor requirements. Medication content is for study and must not be treated as a patient-specific order. Do not publish identifiable patient information.
