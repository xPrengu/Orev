# OREV Nursing Reviewer — Foundation

A public, mobile-first React website foundation for the 13-case OREV nursing reviewer.

## Included in this starter

- Dashboard and 13-case catalog (MI and COPD are seeded; remaining cases are marked Not added yet).
- Individual case pages with Overview, Pathophysiology, Diagnostics, Medications, and NCP sections.
- Links to the current FigJam source maps for MI and COPD.
- Dedicated future pathophysiology diagram workspace. The diagrams are intentionally not yet rebuilt as interactive nodes.
- NCP workspace placeholder that preserves the supplied seven-column structure without inventing patient data.
- Responsive desktop/mobile navigation and search.

## Run locally or in StackBlitz

1. Open the public GitHub repository in StackBlitz: https://stackblitz.com/github/xPrengu/Orev
2. Run `npm install` then `npm run dev` in the StackBlitz terminal.

StackBlitz Personal is designed for public projects/repositories. Do not place private information or identifiable patient data in this public repository.

## Deploy on Cloudflare Pages

1. In Cloudflare, open Workers & Pages and create a Pages project connected to this GitHub repository.
2. Framework preset: **Vite**.
3. Production branch: **main**.
4. Build command: `npm run build`.
5. Build output directory: `dist`.
6. Deploy. Subsequent pushes to the production branch trigger a new deployment.

## Adding content

- Edit `src/cases.js` to add or update case metadata and section content.
- Put future diagram data/assets in a dedicated `src/diagrams/` or `public/diagrams/` folder.
- Add React Flow (`@xyflow/react`) only when the FigJam master diagrams are finalized and ready to be rebuilt as interactive node maps.
- Keep patient-specific case details synthetic or properly de-identified before publishing.

## Academic and privacy note

This is an educational study aid, not a clinical decision-support tool. Medication and nursing content must be checked against the assigned reference, current institutional guidance, and instructor requirements. Never publish identifiable patient information.
