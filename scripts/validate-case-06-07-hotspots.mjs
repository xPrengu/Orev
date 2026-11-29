import { ckdPdfHotspots } from '../src/data/pdfHotspots/ckd.js';
import { tbiPdfHotspots } from '../src/data/pdfHotspots/tbi.js';
import { ckdCausalExplanations } from '../src/data/pdfHotspots/ckdExplanations.js';
import { tbiCausalExplanations } from '../src/data/pdfHotspots/tbiExplanations.js';

const cases = [
  {
    name: 'Case 06 — CKD',
    map: ckdPdfHotspots,
    explanations: ckdCausalExplanations,
    pdf: { width: 8501.904296875, height: 7040.00537109375 }
  },
  {
    name: 'Case 07 — Severe TBI / MODS / ARDS',
    map: tbiPdfHotspots,
    explanations: tbiCausalExplanations,
    pdf: { width: 5668.69140625, height: 8299.5234375 }
  }
];

let failures = 0;
for (const item of cases) {
  const { name, map, explanations, pdf } = item;
  const ids = map.hotspots.map((node) => node[0]);
  const uniqueIds = new Set(ids);
  const problems = [];

  if (Math.abs(map.width - pdf.width) > 0.001 || Math.abs(map.height - pdf.height) > 0.001) {
    problems.push('coordinate dimensions do not match the source PDF page');
  }
  if (uniqueIds.size !== ids.length) problems.push('duplicate hotspot IDs');

  for (const [id, x, y, width, height, title] of map.hotspots) {
    if (!title || !Number.isFinite(x) || !Number.isFinite(y) ||
        !Number.isFinite(width) || !Number.isFinite(height) ||
        width <= 0 || height <= 0 || x < 0 || y < 0 ||
        x + width > map.width || y + height > map.height) {
      problems.push(id + ': invalid or out-of-bounds PDF hotspot rectangle');
    }
    const explanation = explanations[id];
    if (!explanation || !explanation.why?.trim() || !explanation.leadsTo?.trim()) {
      problems.push(id + ': missing cause-and-effect explanation');
    }
  }

  const orphaned = Object.keys(explanations).filter((id) => !uniqueIds.has(id));
  if (orphaned.length) problems.push('orphaned explanation IDs: ' + orphaned.join(', '));

  if (problems.length) {
    failures += problems.length;
    console.error('FAIL ' + name + ':');
    for (const problem of problems) console.error('  - ' + problem);
  } else {
    console.log('PASS ' + name + ': ' + ids.length + ' PDF-aligned hotspots; every node has a complete causal explanation.');
  }
}

if (failures) process.exitCode = 1;
