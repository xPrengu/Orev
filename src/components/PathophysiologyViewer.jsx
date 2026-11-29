import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Background, Controls, Handle, MarkerType, MiniMap, Position, ReactFlow
} from '@xyflow/react';
import {
  ExternalLink, Image as ImageIcon, Info, Maximize2, Minimize2,
  Network, Search, X
} from 'lucide-react';
import { getMapGroup, getMapNode, pathophysiologyMaps } from '../data/pathophysiology.js';
import { figjamHotspots } from '../data/figjamHotspots.js';
import ImagePanZoom from './ImagePanZoom.jsx';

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

const staticImageByCase = {
  mi: '/maps/mi-pathophysiology.jpg',
  copd: '/maps/copd-pathophysiology.jpg',
  chf: '/maps/chf-pathophysiology.jpg?v=20261130',
  dka: '/maps/dka-pathophysiology.jpg?v=20261130',
  hhs: '/maps/hhs-pathophysiology.jpg?v=20261130',
  ckd: '/maps/chronic-renal-failure-pathophysiology.jpg?v=20261130',
  tbi: '/maps/severe-tbi-mof-ards-pathophysiology.jpg?v=20261130'
};

export default function PathophysiologyViewer({ caseId, sourceUrl, defaultDisplayMode = 'interactive' }) {
  const pdfMap = figjamHotspots[caseId];
  const baseMap = pathophysiologyMaps[caseId];
  const caseNumbers = { chf: '03', dka: '04', hhs: '05', ckd: '06', tbi: '07' };
  const map = baseMap || (pdfMap ? {
    title: caseId.toUpperCase(),
    overlayOnly: true,
    defaultGroup: 'all',
    groups: [{
      id: 'all',
      label: 'Original case map',
      description: 'Select any node on the original case map to read its PDF-derived explanation. The clickable regions are aligned to the uploaded one-page PDF.'
    }],
    nodes: pdfMap.hotspots.map((hotspot) => ({
      id: hotspot.nodeId,
      data: {
        title: hotspot.title || hotspot.label || hotspot.nodeId,
        subtitle: '',
        kind: hotspot.kind || 'path',
        why: hotspot.why || hotspot.description || 'The source map identifies this step; follow the connected arrows to understand its place in the pathway.',
        leadsTo: hotspot.leadsTo || '',
        source: 'OREV Case ' + (caseNumbers[caseId] || '') + ' pathophysiology PDF, page 1.'
      }
    })),
    edges: []
  } : null);
  const workspaceRef = useRef(null);
  const [groupId, setGroupId] = useState(map?.defaultGroup || 'all');
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState('');
  const [displayMode, setDisplayMode] = useState(map?.overlayOnly ? 'image' : defaultDisplayMode);
  const [imageError, setImageError] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [fallbackFullScreen, setFallbackFullScreen] = useState(false);

  const staticImageUrl = staticImageByCase[caseId];
  const imageMap = pdfMap;
  const imageHotspots = useMemo(() => (imageMap?.hotspots || []).map((hotspot) => ({
    ...hotspot,
    label: getMapNode(caseId, hotspot.nodeId)?.title || hotspot.title || hotspot.label || hotspot.nodeId
  })), [caseId, imageMap]);

  useEffect(() => {
    setGroupId(map?.defaultGroup || 'all');
    setSearch('');
    setSelectedId(null);
    setDisplayMode(map?.overlayOnly ? 'image' : defaultDisplayMode);
    setImageError(false);
  }, [caseId, defaultDisplayMode]);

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
    () => map?.overlayOnly
      ? { group: map.groups[0], nodes: [], edges: [] }
      : getMapGroup(caseId, groupId),
    [caseId, groupId, map]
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
    if (displayMode === 'interactive' && !visibleIds.has(selectedId)) {
      const preferred = filteredNodes.find((node) => node.id === (caseId === 'mi' ? 'ISCHEMIA' : 'EXACERBATION'));
      setSelectedId(preferred?.id || filteredNodes[0]?.id || null);
    }
  }, [caseId, displayMode, filteredNodes, selectedId, visibleIds]);

  const selectedNode = selectedId
    ? (map?.overlayOnly
      ? map.nodes.find((node) => node.id === selectedId)?.data || null
      : getMapNode(caseId, selectedId))
    : null;
  const groups = map?.groups || [];
  if (!map) return (
    <div className="patho-workspace patho-original-only">
      <div className="patho-map-caption">
        <div><ImageIcon size={15}/><b>Original case concept map</b><span>Source document view</span></div>
        <p>This case map is available as an original image. Interactive node explanations will be added in a later pass.</p>
      </div>
      {!imageError && staticImageUrl ? (
        <ImagePanZoom
          key={caseId}
          src={staticImageUrl}
          alt={caseId.toUpperCase() + ' original pathophysiology concept map'}
          onLoad={() => setImageError(false)}
          onError={() => setImageError(true)}
          fullScreen={false}
        />
      ) : (
        <div className="patho-image-needed">
          <ImageIcon size={25}/>
          <b>The original case map could not be loaded</b>
          <p>Check that the production site can serve this repository asset:</p>
          <code>public/maps/{staticImageUrl?.replace('/maps/', '') || caseId + '-pathophysiology.jpg'}</code>
          {staticImageUrl && <a href={staticImageUrl} target="_blank" rel="noreferrer">Open the image file directly <ExternalLink size={13}/></a>}
        </div>
      )}
    </div>
  );

  return (
    <div
      ref={workspaceRef}
      className={
        'patho-workspace' +
        (fallbackFullScreen ? ' patho-fullscreen-fallback' : '') +
        (isFullScreen ? ' patho-fullscreen-active' : '')
      }
    >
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
          <button type="button" className={displayMode === 'image' ? 'active' : ''} onClick={() => { setSelectedId(null); setDisplayMode('image'); }}><ImageIcon size={14}/>Original JPG</button>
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

        </>
      ) : (
        <section className="patho-static-image-view">
          <div className="patho-static-image-header">
            <div>
              <b>{map.overlayOnly ? 'Original case map with clickable PDF nodes' : 'Original FigJam board image'}</b>
              <span>{map.overlayOnly ? 'Every clickable region is positioned from the matching one-page PDF; select a node to view its explanation.' : 'This view displays the actual JPG exported from the public FigJam board, not a recreated diagram.'}</span>
            </div>
            <a href={sourceUrl} target="_blank" rel="noreferrer">Open public FigJam board <ExternalLink size={13}/></a>
          </div>
          {!imageError && staticImageUrl ? (
            <ImagePanZoom
              key={caseId}
              src={staticImageUrl}
              alt={map.title + ' original FigJam board export with clickable nodes'}
              onLoad={() => setImageError(false)}
              onError={() => setImageError(true)}
              fullScreen={isFullScreen}
              hotspots={imageHotspots}
              coordinateWidth={imageMap?.width}
              coordinateHeight={imageMap?.height}
              onSelectHotspot={(nodeId) => setSelectedId(nodeId)}
              selectedHotspotId={selectedId}
            />
          ) : (
            <div className="patho-image-needed">
              <ImageIcon size={25}/>
              <b>The original case map could not be loaded</b>
              <p>Check that the production site can serve this repository asset:</p>
              <code>public/maps/{staticImageUrl?.replace('/maps/', '') || caseId + '-pathophysiology.jpg'}</code>
              {staticImageUrl && <a href={staticImageUrl} target="_blank" rel="noreferrer">Open the image file directly <ExternalLink size={13}/></a>}
            </div>
          )}
        </section>
      )}
      {selectedNode && (
        <section className={'node-explanation' + (isFullScreen ? ' node-explanation-docked' : '')} aria-live="polite">
          <div className="node-explanation-heading">
            <div>
              <span className={'node-type-badge badge-' + selectedNode.kind}>{kindLabels[selectedNode.kind] || 'Pathway step'}</span>
              <h3>{selectedNode.title}</h3>
            </div>
            <button type="button" className="icon-btn" onClick={() => setSelectedId(null)} aria-label="Close explanation"><X size={17}/></button>
          </div>
          {selectedNode.subtitle && <p className="node-explanation-subtitle">{selectedNode.subtitle}</p>}
          <div className={'node-explanation-grid' + (map.overlayOnly ? ' node-explanation-single' : '')}>
            {selectedNode.why && <div><span>WHY THIS HAPPENS</span><p>{selectedNode.why}</p></div>}
            {selectedNode.leadsTo && <div><span>WHAT IT LEADS TO</span><p>{selectedNode.leadsTo}</p></div>}
          </div>
          {selectedNode.source && <div className="node-source"><b>Source</b><span>{selectedNode.source}</span></div>}
        </section>
      )}
      <div className="patho-bottom-links">
        <a href={sourceUrl} target="_blank" rel="noreferrer">Open the public Figma FigJam board <ExternalLink size={13}/></a>
        <span>{map.overlayOnly ? 'PDF-derived hotspot positions stay aligned during zooming, panning and resizing.' : 'Original JPG view uses the exported FigJam image; the interactive view is the separate website map.'}</span>
      </div>
      <div className="patho-legend">
        {Object.entries(kindLabels).map(([kind, label]) => <span key={kind}><i className={'legend-' + kind}/>{label}</span>)}
      </div>
    </div>
  );
}
