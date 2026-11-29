import { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, Minus, Plus, RotateCcw } from 'lucide-react';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function midpoint(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export default function ImagePanZoom({
  src,
  alt,
  onError,
  onLoad,
  fullScreen = false,
  hotspots = [],
  coordinateWidth,
  coordinateHeight,
  onSelectHotspot,
  selectedHotspotId
}) {
  const viewportRef = useRef(null);
  const pointers = useRef(new Map());
  const gesture = useRef(null);
  const hotspotGesture = useRef(null);
  const lastViewport = useRef(null);
  const current = useRef({
    zoom: 1,
    offset: { x: 0, y: 0 },
    fitScale: 1,
    initialized: false
  });

  const [imageSize, setImageSize] = useState(null);
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });
  const [fitScale, setFitScale] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const fit = useCallback((size = imageSize, viewport = viewportSize) => {
    if (!size?.width || !size?.height || !viewport.width || !viewport.height) return;

    const nextFit = Math.min(viewport.width / size.width, viewport.height / size.height);
    const renderedWidth = size.width * nextFit;
    const renderedHeight = size.height * nextFit;
    const nextOffset = {
      x: (viewport.width - renderedWidth) / 2,
      y: (viewport.height - renderedHeight) / 2
    };

    current.current = {
      zoom: 1,
      offset: nextOffset,
      fitScale: nextFit,
      initialized: true
    };
    lastViewport.current = { ...viewport };
    setFitScale(nextFit);
    setZoom(1);
    setOffset(nextOffset);
  }, [imageSize, viewportSize]);

  // Only update the observed dimensions when they actually change.
  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return undefined;

    const measure = () => {
      const next = { width: element.clientWidth, height: element.clientHeight };
      setViewportSize((previous) => (
        previous.width === next.width && previous.height === next.height ? previous : next
      ));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Initial sizing fits the image once. Later resizes preserve the current
  // image scale and the point located at the center of the viewport.
  useEffect(() => {
    if (!imageSize?.width || !imageSize?.height || !viewportSize.width || !viewportSize.height) return;

    const nextFit = Math.min(
      viewportSize.width / imageSize.width,
      viewportSize.height / imageSize.height
    );

    if (!current.current.initialized) {
      fit(imageSize, viewportSize);
      return;
    }

    const previousViewport = lastViewport.current;
    if (
      previousViewport &&
      previousViewport.width === viewportSize.width &&
      previousViewport.height === viewportSize.height
    ) {
      return;
    }

    const oldState = current.current;
    const oldAbsoluteScale = oldState.fitScale * oldState.zoom;
    const oldCenter = previousViewport
      ? { x: previousViewport.width / 2, y: previousViewport.height / 2 }
      : { x: viewportSize.width / 2, y: viewportSize.height / 2 };
    const imagePointAtCenter = {
      x: (oldCenter.x - oldState.offset.x) / oldAbsoluteScale,
      y: (oldCenter.y - oldState.offset.y) / oldAbsoluteScale
    };

    // Preserve the actual zoom in screen pixels instead of resetting to fit.
    const nextZoom = clamp(oldAbsoluteScale / nextFit, 0.25, 12);
    const nextAbsoluteScale = nextFit * nextZoom;
    const nextOffset = {
      x: viewportSize.width / 2 - imagePointAtCenter.x * nextAbsoluteScale,
      y: viewportSize.height / 2 - imagePointAtCenter.y * nextAbsoluteScale
    };

    current.current = {
      zoom: nextZoom,
      offset: nextOffset,
      fitScale: nextFit,
      initialized: true
    };
    lastViewport.current = { ...viewportSize };
    setFitScale(nextFit);
    setZoom(nextZoom);
    setOffset(nextOffset);
  }, [fit, imageSize, viewportSize]);

  const setView = (nextZoom, nextOffset) => {
    const safeZoom = clamp(nextZoom, 0.25, 12);
    current.current = {
      ...current.current,
      zoom: safeZoom,
      offset: nextOffset
    };
    setZoom(safeZoom);
    setOffset(nextOffset);
  };

  const zoomAt = (factor, point) => {
    const old = current.current;
    const nextZoom = clamp(old.zoom * factor, 0.25, 12);
    const ratio = nextZoom / old.zoom;
    const nextOffset = {
      x: point.x - (point.x - old.offset.x) * ratio,
      y: point.y - (point.y - old.offset.y) * ratio
    };
    setView(nextZoom, nextOffset);
  };

  const zoomFromCenter = (factor) => {
    const element = viewportRef.current;
    if (!element) return;
    zoomAt(factor, { x: element.clientWidth / 2, y: element.clientHeight / 2 });
  };

  const pointerPosition = (event) => {
    const rect = viewportRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);

    const point = pointerPosition(event);
    pointers.current.set(event.pointerId, point);

    if (pointers.current.size >= 2) {
      hotspotGesture.current = null;
      const points = [...pointers.current.values()].slice(0, 2);
      gesture.current = {
        type: 'pinch',
        distance: Math.max(1, distance(points[0], points[1])),
        midpoint: midpoint(points[0], points[1]),
        zoom: current.current.zoom,
        offset: { ...current.current.offset }
      };
    } else {
      gesture.current = {
        type: 'drag',
        point,
        offset: { ...current.current.offset }
      };
    }
  };

  const handlePointerMove = (event) => {
    if (!pointers.current.has(event.pointerId)) return;
    event.preventDefault();

    const point = pointerPosition(event);
    pointers.current.set(event.pointerId, point);
    if (hotspotGesture.current?.pointerId === event.pointerId) {
      if (distance(point, hotspotGesture.current.start) > 8) hotspotGesture.current.moved = true;
    }

    if (pointers.current.size >= 2 && gesture.current?.type === 'pinch') {
      const points = [...pointers.current.values()].slice(0, 2);
      const nextDistance = Math.max(1, distance(points[0], points[1]));
      const nextMidpoint = midpoint(points[0], points[1]);
      const nextZoom = clamp(
        gesture.current.zoom * (nextDistance / gesture.current.distance),
        0.25,
        12
      );
      const ratio = nextZoom / gesture.current.zoom;
      const nextOffset = {
        x: nextMidpoint.x - (gesture.current.midpoint.x - gesture.current.offset.x) * ratio,
        y: nextMidpoint.y - (gesture.current.midpoint.y - gesture.current.offset.y) * ratio
      };
      setView(nextZoom, nextOffset);
      return;
    }

    if (gesture.current?.type === 'drag') {
      const nextOffset = {
        x: gesture.current.offset.x + point.x - gesture.current.point.x,
        y: gesture.current.offset.y + point.y - gesture.current.point.y
      };
      setView(current.current.zoom, nextOffset);
    }
  };

  const handlePointerEnd = (event) => {
    const pendingHotspot = hotspotGesture.current;
    if (pendingHotspot?.pointerId === event.pointerId) {
      if (!pendingHotspot.moved) onSelectHotspot?.(pendingHotspot.nodeId);
      hotspotGesture.current = null;
    }
    pointers.current.delete(event.pointerId);
    const remaining = [...pointers.current.values()];

    if (remaining.length === 1) {
      gesture.current = {
        type: 'drag',
        point: remaining[0],
        offset: { ...current.current.offset }
      };
    } else {
      gesture.current = null;
    }
  };

  const handleWheel = (event) => {
    event.preventDefault();
    const factor = Math.exp(-event.deltaY * 0.0014);
    zoomAt(factor, pointerPosition(event));
  };

  const renderedWidth = imageSize ? imageSize.width * fitScale : 0;
  const renderedHeight = imageSize ? imageSize.height * fitScale : 0;
  const transform = 'translate3d(' + offset.x + 'px, ' + offset.y + 'px, 0) scale(' + zoom + ')';

  return (
    <div className={'image-panzoom' + (fullScreen ? ' image-panzoom-fullscreen' : '')}>
      <div
        className="image-panzoom-viewport"
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onWheel={handleWheel}
        onDoubleClick={() => fit()}
        role="region"
        aria-label={alt + '. Use the mouse wheel or pinch to zoom, drag to pan, or select a node for its explanation.'}
      >
        <div
          className="image-panzoom-artwork"
          style={imageSize ? {
            width: renderedWidth,
            height: renderedHeight,
            transform
          } : undefined}
        >
          <img
            src={src}
            alt={alt}
            draggable="false"
            loading="eager"
            decoding="async"
            onLoad={(event) => {
              const size = {
                width: event.currentTarget.naturalWidth,
                height: event.currentTarget.naturalHeight
              };
              setImageSize(size);
              onLoad?.(event);
            }}
            onError={onError}
          />
          {imageSize && coordinateWidth && coordinateHeight && hotspots.length > 0 && (
            <svg
              className="image-panzoom-hotspot-layer"
              width="100%"
              height="100%"
              viewBox={'0 0 ' + coordinateWidth + ' ' + coordinateHeight}
              preserveAspectRatio="none"
              aria-label="Clickable regions for the original FigJam nodes"
            >
              {hotspots.map((hotspot) => (
                <rect
                  key={hotspot.nodeId}
                  className={'image-panzoom-hotspot' + (selectedHotspotId === hotspot.nodeId ? ' hotspot-selected' : '')}
                  x={hotspot.x}
                  y={hotspot.y}
                  width={hotspot.width}
                  height={hotspot.height}
                  role="button"
                  tabIndex="0"
                  aria-label={'Open explanation: ' + (hotspot.label || hotspot.nodeId)}
                  onPointerDown={(event) => {
                    hotspotGesture.current = {
                      pointerId: event.pointerId,
                      nodeId: hotspot.nodeId,
                      start: { x: event.clientX, y: event.clientY },
                      moved: false
                    };
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      onSelectHotspot?.(hotspot.nodeId);
                    }
                  }}
                >
                  <title>{hotspot.label || hotspot.nodeId}</title>
                </rect>
              ))}
            </svg>
          )}
        </div>
        {!imageSize && <div className="image-panzoom-loading">Loading original board image…</div>}
      </div>
      <div className="image-panzoom-controls" role="group" aria-label="Image zoom controls">
        <button type="button" onClick={() => zoomFromCenter(1.25)} aria-label="Zoom in" title="Zoom in"><Plus size={16}/></button>
        <span>{Math.round(zoom * 100)}%</span>
        <button type="button" onClick={() => zoomFromCenter(0.8)} aria-label="Zoom out" title="Zoom out"><Minus size={16}/></button>
        <i/>
        <button type="button" onClick={() => fit()} aria-label="Fit image to screen" title="Fit image to screen"><Maximize2 size={15}/></button>
        <button type="button" onClick={() => fit()} aria-label="Reset zoom" title="Reset zoom"><RotateCcw size={15}/></button>
      </div>
      <div className="image-panzoom-hint">Select a node for its explanation · Scroll or pinch to zoom · Drag to move · Double-click to fit</div>
    </div>
  );
}
