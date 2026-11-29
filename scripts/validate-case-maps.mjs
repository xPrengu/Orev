import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { cases } from '../src/cases.js';
import { getMapNode, pathophysiologyMaps } from '../src/data/pathophysiology.js';
import { figjamHotspots } from '../src/data/figjamHotspots.js';

const caseSpecs = [
  { id: 'mi', image: 'mi-pathophysiology.jpg', pdf: [6542, 6961.348633], count: 78 },
  { id: 'copd', image: 'copd-pathophysiology.jpg', pdf: [4766, 6059.630859], count: 54 },
  { id: 'chf', image: 'chf-pathophysiology.jpg', pdf: [4992.399902, 6880.399902], count: 56 },
  { id: 'dka', image: 'dka-pathophysiology.jpg', pdf: [4289.581055, 8205.523438], count: 60 },
  { id: 'hhs', image: 'hhs-pathophysiology.jpg', pdf: [5632.399902, 6119.22168], count: 51 },
  { id: 'ckd', image: 'chronic-renal-failure-pathophysiology.jpg', pdf: [8501.904297, 7040.005371], count: 82 },
  { id: 'tbi', image: 'severe-tbi-mof-ards-pathophysiology.jpg', pdf: [5668.691406, 8299.523438], count: 85 }
];

const problems = [];
const notes = [];
const fail = (message) => problems.push(message);

function jpegDimensions(buffer, label) {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) {
    fail(label + ': asset is not a valid JPEG (missing SOI marker)');
    return null;
  }

  const frameMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
  let offset = 2;
  while (offset < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    while (buffer[offset] === 0xff) offset += 1;
    const marker = buffer[offset++];
    if (marker === 0xd9 || marker === 0xda) break;
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 1 >= buffer.length) break;

    const segmentLength = buffer.readUInt16BE(offset);
    if (segmentLength < 2 || offset + segmentLength > buffer.length) break;
    if (frameMarkers.has(marker)) {
      const height = buffer.readUInt16BE(offset + 3);
      const width = buffer.readUInt16BE(offset + 5);
      if (width > 0 && height > 0) return { width, height };
    }
    offset += segmentLength;
  }

  fail(label + ': JPEG dimensions could not be read');
  return null;
}

let totalHotspots = 0;
for (const spec of caseSpecs) {
  const label = 'Case ' + spec.id.toUpperCase();
  const map = figjamHotspots[spec.id];
  if (!cases.some((item) => item.id === spec.id)) fail(label + ': case is missing from src/cases.js');
  if (!map) {
    fail(label + ': hotspot map is not registered');
    continue;
  }

  const [pdfWidth, pdfHeight] = spec.pdf;
  if (Math.abs(map.width - pdfWidth) > 0.02 || Math.abs(map.height - pdfHeight) > 0.02) {
    fail(label + ': hotspot coordinate dimensions do not match the source PDF page');
  }

  if (!Array.isArray(map.hotspots) || map.hotspots.length !== spec.count) {
    fail(label + ': expected ' + spec.count + ' hotspots, found ' + (map.hotspots?.length ?? 0));
  }

  const seen = new Set();
  for (const hotspot of map.hotspots || []) {
    const id = hotspot.nodeId;
    if (!id || seen.has(id)) fail(label + ': missing or duplicate hotspot ID ' + String(id));
    seen.add(id);
    totalHotspots += 1;

    const values = [hotspot.x, hotspot.y, hotspot.width, hotspot.height];
    if (!values.every(Number.isFinite) || hotspot.width <= 0 || hotspot.height <= 0 ||
        hotspot.x < 0 || hotspot.y < 0 ||
        hotspot.x + hotspot.width > map.width + 0.02 ||
        hotspot.y + hotspot.height > map.height + 0.02) {
      fail(label + ' / ' + id + ': invalid or out-of-bounds hotspot rectangle');
    }
    if (spec.id === 'mi' || spec.id === 'copd') {
      const node = getMapNode(spec.id, id);
      if (!node) fail(label + ' / ' + id + ': clickable region has no interactive map node');
      else {
        if (!hotspot.title && !hotspot.label && !node.title?.trim()) {
          fail(label + ' / ' + id + ': missing accessible node label after viewer label resolution');
        }
        if (!node.why?.trim() || !node.leadsTo?.trim()) {
          fail(label + ' / ' + id + ': interactive map node is missing a causal explanation');
        }
      }
    } else {
      if (!hotspot.title && !hotspot.label) fail(label + ' / ' + id + ': missing accessible node label');
      if (!hotspot.why?.trim() || !hotspot.leadsTo?.trim()) {
        fail(label + ' / ' + id + ': PDF node is missing a causal explanation');
      }
    }
  }

  if (spec.id === 'mi' || spec.id === 'copd') {
    const mapNodes = pathophysiologyMaps[spec.id]?.nodes || [];
    const mapIds = new Set(mapNodes.map((node) => node.id));
    const unlinked = [...mapIds].filter((id) => !seen.has(id));
    const unknown = [...seen].filter((id) => !mapIds.has(id));
    if (unknown.length) fail(label + ': hotspots point to unknown interactive nodes: ' + unknown.join(', '));
    if (spec.id === 'mi' && unlinked.length) fail(label + ': map nodes lack clickable regions: ' + unlinked.join(', '));
    if (spec.id === 'copd' && unlinked.join(',') !== 'ATTACHMENTS') {
      fail(label + ': unexpected map-only nodes: ' + (unlinked.join(', ') || 'none'));
    }
    if (spec.id === 'copd' && unlinked.length) {
      notes.push('COPD: ATTACHMENTS is an additional interactive-map explanation node; it has no separate box in the original one-page PDF, so it is intentionally not assigned a JPG hotspot.');
    }
  }

  const assetPath = join(process.cwd(), 'public', 'maps', spec.image);
  if (!existsSync(assetPath)) {
    fail(label + ': missing image asset public/maps/' + spec.image);
    continue;
  }
  const stats = statSync(assetPath);
  if (stats.size < 100_000) fail(label + ': image asset is unexpectedly small (' + stats.size + ' bytes)');
  const dimensions = jpegDimensions(readFileSync(assetPath), label);
  if (dimensions) {
    const pdfRatio = pdfWidth / pdfHeight;
    const imageRatio = dimensions.width / dimensions.height;
    const ratioError = Math.abs(imageRatio / pdfRatio - 1);
    if (ratioError > 0.002) {
      fail(label + ': JPG aspect ratio differs from source PDF by ' + (ratioError * 100).toFixed(3) + '%');
    }
  }

  console.log('PASS ' + label + ': ' + (map.hotspots?.length || 0) +
    ' hotspots; PDF dimensions, bounds, explanations and JPG asset checked.');
}

if (totalHotspots !== 466) fail('Expected 466 total hotspots across Cases 01–07; found ' + totalHotspots);

const viewer = readFileSync(join(process.cwd(), 'src/components/PathophysiologyViewer.jsx'), 'utf8');
const panZoom = readFileSync(join(process.cwd(), 'src/components/ImagePanZoom.jsx'), 'utf8');
const css = readFileSync(join(process.cwd(), 'src/styles.css'), 'utf8');

for (const spec of caseSpecs) {
  const mapping = new RegExp(spec.id + ':\\s*[\'\"]/maps/' + spec.image.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[?\'\"]');
  if (!mapping.test(viewer)) fail('Viewer image source is missing or incorrect for Case ' + spec.id.toUpperCase());
}

const artworkStart = panZoom.indexOf('className="image-panzoom-artwork"');
const artworkEnd = panZoom.indexOf('className="image-panzoom-controls"', artworkStart);
const artwork = artworkStart >= 0 && artworkEnd > artworkStart ? panZoom.slice(artworkStart, artworkEnd) : '';
if (!artwork.includes('<img') || !artwork.includes('<svg')) fail('Image and SVG hotspot layer are not inside the shared transformable artwork container');
if (!artwork.includes('transform')) fail('Shared image/hotspot artwork transform is missing');
if (!artwork.includes('viewBox={')) fail('SVG hotspot layer is not using PDF coordinate dimensions');
if (!artwork.includes('preserveAspectRatio="none"')) fail('SVG hotspot layer is not filling the same image rectangle');
if (!panZoom.includes('onPointerDown') || !panZoom.includes('onPointerMove') ||
    !panZoom.includes('onPointerUp') || !panZoom.includes('onPointerCancel') ||
    !panZoom.includes('onWheel') || !panZoom.includes('onDoubleClick')) {
  fail('One or more pan, pinch, wheel-zoom or fit-to-view handlers are missing');
}
if (!panZoom.includes('role="button"') || !panZoom.includes('tabIndex="0"') ||
    !panZoom.includes("event.key === 'Enter'") || !panZoom.includes("event.key === ' '")) {
  fail('SVG hotspots are missing keyboard-accessible button behavior');
}
if (!viewer.includes('coordinateWidth={imageMap?.width}') ||
    !viewer.includes('coordinateHeight={imageMap?.height}') ||
    !viewer.includes('onSelectHotspot=') ||
    !viewer.includes('selectedHotspotId={selectedId}')) {
  fail('Viewer is not passing coordinate dimensions and selection state to ImagePanZoom');
}
if (!viewer.includes('WHY THIS HAPPENS') || !viewer.includes('WHAT IT LEADS TO')) {
  fail('Causal explanation panel is missing one of its explanation sections');
}
if (!css.includes('@media(max-width:760px)') || !css.includes('@media(max-width:430px)') ||
    !css.includes('100dvh') || !css.includes('env(safe-area-inset-bottom)') ||
    !css.includes('.node-explanation-docked')) {
  fail('Mobile or full-screen responsive rules are missing');
}

console.log('PASS shared viewer: transformed artwork, pointer/pinch/wheel controls, keyboard hotspot access, causal panels and mobile/full-screen rules checked.');
console.log('TOTAL: ' + totalHotspots + ' clickable PDF-map regions across seven cases.');
for (const note of notes) console.log('NOTE: ' + note);

if (problems.length) {
  console.error('FAILURES (' + problems.length + '):');
  for (const problem of problems) console.error(' - ' + problem);
  process.exitCode = 1;
}
