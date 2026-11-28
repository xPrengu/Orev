import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Background, Controls, Handle, MarkerType, MiniMap, Position, ReactFlow
} from '@xyflow/react';
import {
  ExternalLink, Image as ImageIcon, Info, Maximize2, Minimize2,
  Network, Search, X
} from 'lucide-react';
import { getMapGroup, getMapNode, pathophysiologyMaps } from '../data/pathophysiology.js';

const kindLabels = {
  risk: 'Risk factor',
  path: 'Main pathway',
  cell: 'Cellular / physiologic change',
  mi: 'Disease outcome',
  clinical: 'Clinical effect',
  diagnostic: 'Diagnostic link',
  medication: 'Treatment link',
  response: 'Compensatory response',
  complication: 'Complication',
  ncp: 'NCP priority link'
};

const nodeStyles = {
  risk: { fill: '#fffdf5', stroke: '#d6c17f', text: '#6d5a2c' },
  path: { fill: '#fff9fa', stroke: '#d6a9b0', text: '#65434a' },
  cell: { fill: '#f8f9ff', stroke: '#b8c4e0', text: '#445575' },
  mi: { fill: '#c94550', stroke: '#ae3945', text: '#ffffff' },
  clinical: { fill: '#f7fbff', stroke: '#b7cde4', text: '#476682' },
  diagnostic: { fill: '#f5faff', stroke: '#b7cde4', text: '#476682' },
  medication: { fill: '#f5fbf8', stroke: '#b6d8c9', text: '#426c5b' },
  response: { fill: '#faf7ff', stroke: '#c8b6df', text: '#654f82' },
  complication: { fill: '#fffaf1', stroke: '#e3c58e', text: '#775a2b' },
  ncp: { fill: '#f7f5ff', stroke: '#c8c0ed', text: '#63569b' }
};

function LearningNode({ data, selected }) {
  return (
    <div className={'learning-node node-' + (data.kind || 'path') + (selected ? ' node-selected' : '')}>
      <Handle type="target" position={Position.Top} />
      <div className="learning-node-kicker">{kindLabels[data.kind] || 'Pathway step'}</div>
      <div className="learning-node-title">{data.title}</div>
      {data.subtitle && <div className="learning-node-subtitle">{data.subtitle}</div>}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

const nodeTypes = { learning: LearningNode };

const minimapColor = (node) => {
  const kind = node.data?.kind;
  return ({
    risk: '#ead9a1', path: '#e7b9bf', cell: '#c8d0e8', mi: '#cc565e',
    clinical: '#c8d9eb', diagnostic: '#b7d4ee', medication: '#c9e5db',
    response: '#d8cbed', complication: '#f0d2a3', ncp: '#cfc7ed'
  })[kind] || '#d8dce4';
};

function escapeXml(value = '') {
  return String(value).replace(/[<>&'"]/g, (character) => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;'
  })[character]);
}

function splitLines(value, maxChars = 38) {
  const words = String(value || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  words.forEach((word) => {
    const candidate = line ? line + ' ' + word : word;
    if (candidate.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

function createStaticMapSvg(map) {
  const nodes = map.nodes;
  const edges = map.edges;
  const boxW = 285;
  const boxH = 112;
  const pad = 90;
  const minX = Math.min(...nodes.map((node) => node.position.x));
  const minY = Math.min(...nodes.map((node) => node.position.y));
  const maxX = Math.max(...nodes.map((node) => node.position.x + boxW));
  const maxY = Math.max(...nodes.map((node) => node.position.y + boxH));
  const width = maxX - minX + pad * 2;
  const height = maxY - minY + pad * 2;
  const nodeById = new Map(nodes.map((node) => [node.id, node]));

  const edgeMarkup = edges.map((edge) => {
    const from = nodeById.get(edge.source);
    const to = nodeById.get(edge.target);
    if (!from || !to) return '';
    const x1 = from.position.x - minX + pad + boxW / 2;
    const y1 = from.position.y - minY + pad + boxH;
    const x2 = to.position.x - minX + pad + boxW / 2;
    const y2 = to.position.y - minY + pad;
    const bend = Math.max(24, Math.abs(y2 - y1) * 0.42);
    return '<path d="M ' + x1 + ' ' + y1 + ' C ' + x1 + ' ' + (y1 + bend) + ', ' + x2 + ' ' + (y2 - bend) + ', ' + x2 + ' ' + y2 + '" fill="none" stroke="#a9a6b5" stroke-width="2" opacity=".82" marker-end="url(#arrow)"/>';
  }).join('');

  const nodeMarkup = nodes.map((node) => {
    const x = node.position.x - minX + pad;
    const y = node.position.y - minY + pad;
    const style = nodeStyles[node.data.kind] || nodeStyles.path;
    const titleLines = splitLines(node.data.title, 36);
    const subtitleLines = splitLines(node.data.subtitle, 43);
    const kicker = kindLabels[node.data.kind] || 'Pathway step';
    const titleText = titleLines.map((line, i) =>
      '<text x="' + (x + 16) + '" y="' + (y + 43 + i * 18) + '" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="' + style.text + '">' + escapeXml(line) + '</text>'
    ).join('');
    const subtitleStart = y + 49 + titleLines.length * 18;
    const subtitleText = subtitleLines.map((line, i) =>
      '<text x="' + (x + 16) + '" y="' + (subtitleStart + i * 14) + '" font-family="Arial,sans-serif" font-size="10.5" fill="' + style.text + '" opacity=".8">' + escapeXml(line) + '</text>'
    ).join('');
    return '<g><rect x="' + x + '" y="' + y + '" width="' + boxW + '" height="' + boxH + '" rx="13" fill="' + style.fill + '" stroke="' + style.stroke + '" stroke-width="2"/>' +
      '<text x="' + (x + 16) + '" y="' + (y + 23) + '" font-family="Arial,sans-serif" font-size="9" font-weight="700" letter-spacing="1" fill="' + style.text + '" opacity=".78">' + escapeXml(kicker.toUpperCase()) + '</text>' +
      titleText + subtitleText + '</g>';
  }).join('');

  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '">' +
    '<defs><marker id="arrow" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#a9a6b5"/></marker></defs>' +
    '<rect width="100%" height="100%" fill="#fbfcfe"/>' +
    '<g opacity=".32">' +
    Array.from({length:Math.floor(width / 80)}, (_,i)=>'<path d="M '+(i*80)+' 0 V '+height+'" stroke="#e8eaf0" stroke-width="1"/>').join('') +
    Array.from({length:Math.floor(height / 80)}, (_,i)=>'<path d="M 0 '+(i*80)+' H '+width+'" stroke="#e8eaf0" stroke-width="1"/>').join('') +
    '</g>' + edgeMarkup + nodeMarkup + '</svg>';
}

function toJpeg(svgText, maxDimension = 2600) {
  return new Promise((resolve, reject) => {
    const blobUrl = URL.createObjectURL(new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' }));
    const image = new Image();
    image.onload = () => {
      try {
        const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Could not create the image canvas.');
        context.fillStyle = '#fbfcfe';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.92));
      } catch (error) {
        reject(error);
      } finally {
        URL.revokeObjectURL(blobUrl);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(blobUrl);
      reject(new Error('Could not render the static map image.'));
    };
    image.src = blobUrl;
  });
}

export default function PathophysiologyViewer({ caseId, sourceUrl, defaultDisplayMode = 'interactive' }) {
  const map = pathophysiologyMaps[caseId];
  const workspaceRef = useRef(null);
  const [groupId, setGroupId] = useState(map?.defaultGroup || 'all');
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState('');
  const [displayMode, setDisplayMode] = useState(defaultDisplayMode);
  const [staticJpg, setStaticJpg] = useState('');
  const [imageError, setImageError] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [fallbackFullScreen, setFallbackFullScreen] = useState(false);

  useEffect(() => {
    setGroupId(map?.defaultGroup || 'all');
    setSearch('');
    setSelectedId(null);
    setDisplayMode(defaultDisplayMode);
  }, [caseId, defaultDisplayMode]);

  const staticSvg = useMemo(() => map ? createStaticMapSvg(map) : '', [map]);
  useEffect(() => {
    let active = true;
    setStaticJpg('');
    setImageError(false);
    toJpeg(staticSvg).then((image) => {
      if (active) setStaticJpg(image);
    }).catch(() => {
      if (active) setImageError(true);
    });
    return () => { active = false; };
  }, [staticSvg]);

  useEffect(() => {
    const onFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullScreen(active || fallbackFullScreen);
      if (!active) setFallbackFullScreen(false);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, [fallbackFullScreen]);

  const toggleFullScreen = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen?.();
      setIsFullScreen(false);
      return;
    }
    if (fallbackFullScreen) {
      setFallbackFullScreen(false);
      setIsFullScreen(false);
      return;
    }
    const element = workspaceRef.current;
    if (element?.requestFullscreen) {
      try {
        await element.requestFullscreen();
        setIsFullScreen(true);
        return;
      } catch {
        setFallbackFullScreen(true);
        setIsFullScreen(true);
        return;
      }
    }
    setFallbackFullScreen(true);
    setIsFullScreen(true);
  };

  const { group, nodes: originalNodes, edges: originalEdges } = useMemo(
    () => getMapGroup(caseId, groupId),
    [caseId, groupId]
  );

  const filteredNodes = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return originalNodes;
    return originalNodes.filter((node) =>
      (node.data.title + ' ' + node.data.subtitle + ' ' + node.data.kind).toLowerCase().includes(q)
    );
  }, [originalNodes, search]);

  const visibleIds = useMemo(() => new Set(filteredNodes.map((node) => node.id)), [filteredNodes]);
  const nodes = useMemo(
    () => filteredNodes.map((node) => ({ ...node, selected: node.id === selectedId })),
    [filteredNodes, selectedId]
  );
  const edges = useMemo(
    () => originalEdges
      .filter((edge) => visibleIds.has(edge.source) && visibleIds.has(edge.target))
      .map((edge) => ({
        ...edge,
        type: 'smoothstep',
        markerEnd: { type: MarkerType.ArrowClosed, color: '#aaa6b8' },
        style: { stroke: '#aaa6b8', strokeWidth: 1.35 },
        labelStyle: { fill: '#817d91', fontSize: 10 },
        labelBgStyle: { fill: '#ffffff', fillOpacity: 0.92 }
      })),
    [originalEdges, visibleIds]
  );

  useEffect(() => {
    if (!visibleIds.has(selectedId)) {
      const preferred = filteredNodes.find((node) => node.id === (caseId === 'mi' ? 'ISCHEMIA' : 'EXACERBATION'));
      setSelectedId(preferred?.id || filteredNodes[0]?.id || null);
    }
  }, [caseId, filteredNodes, selectedId, visibleIds]);

  const selectedNode = selectedId ? getMapNode(caseId, selectedId) : null;
  const groups = map?.groups || [];
  if (!map) return <div className="content-note">No pathophysiology map is available for this case yet.</div>;

  return (
    <div ref={workspaceRef} className={'patho-workspace' + (fallbackFullScreen ? ' patho-fullscreen-fallback' : '')}>
      <div className="patho-toolbar">
        <div className="patho-group-picker">
          <label htmlFor="patho-group">Map view</label>
          <select id="patho-group" value={groupId} onChange={(event) => setGroupId(event.target.value)}>
            {groups.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </div>
        <label className="patho-search">
          <Search size={15} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a step..." aria-label="Find a pathway step" />
          {search && <button type="button" onClick={() => setSearch('')} aria-label="Clear search"><X size={13}/></button>}
        </label>
        <div className="patho-display-switch" role="group" aria-label="Diagram display">
          <button type="button" className={displayMode === 'interactive' ? 'active' : ''} onClick={() => setDisplayMode('interactive')}><Network size={14}/>Interactive</button>
          <button type="button" className={displayMode === 'image' ? 'active' : ''} onClick={() => setDisplayMode('image')}><ImageIcon size={14}/>Static JPG</button>
        </div>
        <a className="patho-source-link" href={sourceUrl} target="_blank" rel="noreferrer">Public FigJam <ExternalLink size={13}/></a>
        <button className="patho-fullscreen-btn" type="button" onClick={toggleFullScreen}>{isFullScreen ? <Minimize2 size={15}/> : <Maximize2 size={15}/>}<span>{isFullScreen ? 'Exit full screen' : 'Full screen'}</span></button>
      </div>
      {displayMode === 'interactive' ? (
        <>
          <div className="patho-view-tabs" aria-label="Pathway views">
            {groups.filter((item) => item.id !== 'all').map((item) => (
              <button type="button" key={item.id} className={groupId === item.id ? 'active' : ''} onClick={() => setGroupId(item.id)}>{item.label}</button>
            ))}
            <button type="button" className={groupId === 'all' ? 'active' : ''} onClick={() => setGroupId('all')}>Full map</button>
          </div>
          <div className="patho-map-caption">
            <div><Network size={15}/><b>{group?.label || 'Pathway view'}</b><span>{filteredNodes.length} nodes</span></div>
            <p>{group?.description}</p>
          </div>
          <div className="patho-map-frame">
            {filteredNodes.length ? (
              <ReactFlow
                key={caseId + '-' + groupId}
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{ padding: 0.18, minZoom: 0.12, maxZoom: 0.95 }}
                minZoom={0.08}
                maxZoom={1.6}
                nodesDraggable={false}
                nodesConnectable={false}
                elementsSelectable={false}
                panOnDrag
                zoomOnScroll
                zoomOnPinch
                colorMode="light"
                onNodeClick={(_, node) => setSelectedId(node.id)}
                proOptions={{ hideAttribution: false }}
                defaultEdgeOptions={{ type: 'smoothstep' }}
              >
                <Background color="#e7e8ed" gap={22} size={1} />
                <Controls showInteractive={false} position="bottom-left" />
                <MiniMap pannable zoomable nodeColor={minimapColor} position="bottom-right" />
              </ReactFlow>
            ) : (
              <div className="patho-no-results"><Search size={20}/><b>No matching pathway steps</b><span>Try another search term or change the map view.</span></div>
            )}
          </div>
          <div className="patho-interaction-hint"><Info size={14}/>Select a node to read its explanation. Drag the canvas to pan and use the controls to zoom.</div>
          {selectedNode && (
            <section className="node-explanation" aria-live="polite">
              <div className="node-explanation-heading">
                <div><span className={'node-type-badge badge-' + selectedNode.kind}>{kindLabels[selectedNode.kind] || 'Pathway step'}</span><h3>{selectedNode.title}</h3></div>
                <button type="button" className="icon-btn" onClick={() => setSelectedId(null)} aria-label="Close explanation"><X size={17}/></button>
              </div>
              {selectedNode.subtitle && <p className="node-explanation-subtitle">{selectedNode.subtitle}</p>}
              <div className="node-explanation-grid">
                <div><span>WHY THIS HAPPENS</span><p>{selectedNode.why}</p></div>
                <div><span>WHAT IT LEADS TO</span><p>{selectedNode.leadsTo}</p></div>
              </div>
              {selectedNode.source && <div className="node-source"><b>Source</b><span>{selectedNode.source}</span></div>}
            </section>
          )}
        </>
      ) : (
        <section className="patho-static-image-view">
          <div className="patho-static-image-header"><div><b>Static JPG map</b><span>Full-map overview generated from the reviewed pathway nodes and connections.</span></div><a href={sourceUrl} target="_blank" rel="noreferrer">Open public FigJam board <ExternalLink size={13}/></a></div>
          {staticJpg ? <img src={staticJpg} className="patho-static-jpg" alt={map.title + ' full pathophysiology map, static JPG view'}/> : imageError ? <div className="patho-no-results"><Info size={20}/><b>Static image could not be prepared</b><span>Use the public FigJam link to view the source map.</span></div> : <div className="patho-static-loading">Preparing the JPG preview…</div>}
          {staticJpg && <a className="patho-download-jpg" href={staticJpg} download={caseId + '-pathophysiology.jpg'}>Open / save JPG image <ExternalLink size={13}/></a>}
        </section>
      )}
      <div className="patho-bottom-links"><a href={sourceUrl} target="_blank" rel="noreferrer">Open the public Figma FigJam board <ExternalLink size={13}/></a><span>Static JPG is a clean site preview; the linked FigJam board remains the original editable source.</span></div>
      <div className="patho-legend">
        {Object.entries(kindLabels).map(([kind, label]) => <span key={kind}><i className={'legend-' + kind}/>{label}</span>)}
      </div>
    </div>
  );
}
