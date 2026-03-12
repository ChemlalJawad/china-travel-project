import { useRef, useCallback, useEffect } from 'react';

// OpenStreetMap France - labels en français
const TILE_URL = (z, x, y) => `https://a.tile.openstreetmap.fr/osmfr/${z}/${x}/${y}.png`;

export function useTokyoMap(canvasRef, containerRef, filteredPoints, onPointClick) {
  const stateRef = useRef({
    zoom: 13,
    centerLat: 35.692,
    centerLng: 139.703,
    tileCache: {},
    isDragging: false,
    dragStart: { x: 0, y: 0 },
    centerStart: { lat: 0, lng: 0 },
    lastTouchDist: 0,
    pendingRender: false,
    hoveredPoint: null,
    ctx: null,
  });

  const ll2Px = useCallback((lat, lng, z) => {
    const n = Math.pow(2, z);
    const x = (lng + 180) / 360 * n * 256;
    const latR = lat * Math.PI / 180;
    const y = (1 - Math.log(Math.tan(latR) + 1 / Math.cos(latR)) / Math.PI) / 2 * n * 256;
    return { x, y };
  }, []);

  const pxToLL = useCallback((dx, dy) => {
    const state = stateRef.current;
    const n = Math.pow(2, state.zoom);
    const dLng = dx / (256 * n) * 360;
    const cp = ll2Px(state.centerLat, state.centerLng, state.zoom);
    const newY = cp.y - dy;
    const lat2 = Math.atan(Math.sinh(Math.PI * (1 - 2 * newY / (256 * n)))) * 180 / Math.PI;
    return { dlat: lat2 - state.centerLat, dlng: -dLng };
  }, [ll2Px]);

  const scheduleRender = useCallback(() => {
    const state = stateRef.current;
    if (!state.pendingRender) {
      state.pendingRender = true;
      requestAnimationFrame(() => {
        state.pendingRender = false;
        renderMap();
      });
    }
  }, []);

  const loadTile = useCallback((z, x, y) => {
    const state = stateRef.current;
    const key = `${z}/${x}/${y}`;
    if (state.tileCache[key]) return state.tileCache[key];

    const img = new Image();
    img.crossOrigin = 'anonymous';
    state.tileCache[key] = { img, loaded: false };
    img.onload = () => {
      state.tileCache[key].loaded = true;
      scheduleRender();
    };
    img.onerror = () => {
      state.tileCache[key].error = true;
    };
    img.src = TILE_URL(z, x, y);
    return state.tileCache[key];
  }, [scheduleRender]);

  const renderMap = useCallback(() => {
    const state = stateRef.current;
    const canvas = canvasRef.current;
    if (!canvas || !state.ctx) return;

    const ctx = state.ctx;
    const W = canvas.width;
    const H = canvas.height;

    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, W, H);

    const cp = ll2Px(state.centerLat, state.centerLng, state.zoom);
    const ox = W / 2 - cp.x;
    const oy = H / 2 - cp.y;
    const TSIZE = 256;
    const n = Math.pow(2, state.zoom);

    const txMin = Math.floor(-ox / TSIZE) - 1;
    const txMax = Math.ceil((W - ox) / TSIZE) + 1;
    const tyMin = Math.floor(-oy / TSIZE) - 1;
    const tyMax = Math.ceil((H - oy) / TSIZE) + 1;

    for (let tx = txMin; tx <= txMax; tx++) {
      for (let ty = tyMin; ty <= tyMax; ty++) {
        const validX = ((tx % n) + n) % n;
        if (ty < 0 || ty >= n) continue;
        const tile = loadTile(state.zoom, validX, ty);
        const px = tx * TSIZE + ox;
        const py = ty * TSIZE + oy;
        if (tile.loaded) {
          ctx.drawImage(tile.img, px, py, TSIZE, TSIZE);
        } else {
          ctx.fillStyle = '#252530';
          ctx.fillRect(px, py, TSIZE, TSIZE);
        }
      }
    }

    // Render points
    const folderColors = {
      "Restaurant Japonais": "#ef4444",
      "Autre cuisine": "#6366f1",
      "Tabearuki sale": "#eab308",
      "Tabearuki sucre": "#eab308",
      "Restaurants 100% Halal": "#f97316",
      "Cafe moderne": "#3b82f6",
      "Dessert": "#a855f7",
      "Kissaten": "#14b8a6",
      "100% Vegan": "#22c55e"
    };

    filteredPoints.forEach(p => {
      const pp = ll2Px(p.lat, p.lng, state.zoom);
      const px = pp.x + ox;
      const py = pp.y + oy;
      if (px < -20 || px > W + 20 || py < -20 || py > H + 20) return;

      const color = folderColors[p.folder] || "#ef4444";
      const isHovered = state.hoveredPoint === p;
      const radius = isHovered ? 10 : 7;

      ctx.beginPath();
      ctx.arc(px, py, radius + 4, 0, Math.PI * 2);
      ctx.fillStyle = color + '40';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  }, [canvasRef, filteredPoints, ll2Px, loadTile]);

  const hitTest = useCallback((cx, cy) => {
    const state = stateRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const r = canvas.getBoundingClientRect();
    const px = cx - r.left;
    const py = cy - r.top;
    const W = canvas.width;
    const H = canvas.height;
    const cp = ll2Px(state.centerLat, state.centerLng, state.zoom);
    const ox = W / 2 - cp.x;
    const oy = H / 2 - cp.y;

    let best = null;
    let bestD = Infinity;

    filteredPoints.forEach(p => {
      const pp = ll2Px(p.lat, p.lng, state.zoom);
      const dpx = pp.x + ox;
      const dpy = pp.y + oy;
      const d = Math.sqrt((px - dpx) ** 2 + (py - dpy) ** 2);
      if (d < bestD) {
        bestD = d;
        best = p;
      }
    });

    if (best && bestD < 20) {
      state.hoveredPoint = best;
      onPointClick(best, cx, cy);
    } else {
      state.hoveredPoint = null;
      onPointClick(null);
    }
    scheduleRender();
  }, [canvasRef, filteredPoints, ll2Px, onPointClick, scheduleRender]);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const r = container.getBoundingClientRect();
    canvas.width = r.width;
    canvas.height = r.height;
    canvas.style.width = r.width + 'px';
    canvas.style.height = r.height + 'px';
    renderMap();
  }, [canvasRef, containerRef, renderMap]);

  const doZoom = useCallback((delta) => {
    const state = stateRef.current;
    state.zoom = Math.max(10, Math.min(17, state.zoom + delta));
    scheduleRender();
  }, [scheduleRender]);

  const resetView = useCallback(() => {
    const state = stateRef.current;
    state.centerLat = 35.692;
    state.centerLng = 139.703;
    state.zoom = 13;
    scheduleRender();
  }, [scheduleRender]);

  const jumpToPoint = useCallback((lat, lng) => {
    const state = stateRef.current;
    state.centerLat = lat;
    state.centerLng = lng;
    state.zoom = 16;
    scheduleRender();
  }, [scheduleRender]);

  // Initialize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const state = stateRef.current;
    state.ctx = canvas.getContext('2d');

    const handleResize = () => resizeCanvas();
    window.addEventListener('resize', handleResize);
    resizeCanvas();

    // Mouse events
    const onMD = (e) => {
      state.isDragging = true;
      state.dragStart = { x: e.clientX, y: e.clientY };
      state.centerStart = { lat: state.centerLat, lng: state.centerLng };
      onPointClick(null);
    };

    const onMM = (e) => {
      if (state.isDragging) {
        const dx = e.clientX - state.dragStart.x;
        const dy = e.clientY - state.dragStart.y;
        const d = pxToLL(dx, dy);
        state.centerLat = state.centerStart.lat + d.dlat;
        state.centerLng = state.centerStart.lng + d.dlng;
        scheduleRender();
      }
    };

    const onMU = () => {
      state.isDragging = false;
    };

    const onClick = (e) => {
      const dx = e.clientX - state.dragStart.x;
      const dy = e.clientY - state.dragStart.y;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) return;
      hitTest(e.clientX, e.clientY);
    };

    const onWheel = (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -1 : 1;
      const newZ = Math.max(10, Math.min(17, state.zoom + delta));
      if (newZ !== state.zoom) {
        state.zoom = newZ;
        scheduleRender();
      }
    };

    // Touch events
    const onTS = (e) => {
      if (e.touches.length === 1) {
        state.isDragging = true;
        state.dragStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        state.centerStart = { lat: state.centerLat, lng: state.centerLng };
        onPointClick(null);
      } else if (e.touches.length === 2) {
        state.isDragging = false;
        state.lastTouchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    };

    const onTM = (e) => {
      e.preventDefault();
      if (e.touches.length === 1 && state.isDragging) {
        const dx = e.touches[0].clientX - state.dragStart.x;
        const dy = e.touches[0].clientY - state.dragStart.y;
        const d = pxToLL(dx, dy);
        state.centerLat = state.centerStart.lat + d.dlat;
        state.centerLng = state.centerStart.lng + d.dlng;
        scheduleRender();
      } else if (e.touches.length === 2) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        if (state.lastTouchDist > 0) {
          const ratio = dist / state.lastTouchDist;
          if (ratio > 1.15 && state.zoom < 17) {
            state.zoom++;
            scheduleRender();
          } else if (ratio < 0.85 && state.zoom > 10) {
            state.zoom--;
            scheduleRender();
          }
        }
        state.lastTouchDist = dist;
      }
    };

    const onTE = (e) => {
      if (e.changedTouches.length === 1) {
        const dx = e.changedTouches[0].clientX - state.dragStart.x;
        const dy = e.changedTouches[0].clientY - state.dragStart.y;
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
          hitTest(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        }
      }
      state.isDragging = false;
    };

    canvas.addEventListener('mousedown', onMD);
    canvas.addEventListener('mousemove', onMM);
    window.addEventListener('mouseup', onMU);
    canvas.addEventListener('click', onClick);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('touchstart', onTS, { passive: true });
    canvas.addEventListener('touchmove', onTM, { passive: false });
    canvas.addEventListener('touchend', onTE, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousedown', onMD);
      canvas.removeEventListener('mousemove', onMM);
      window.removeEventListener('mouseup', onMU);
      canvas.removeEventListener('click', onClick);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('touchstart', onTS);
      canvas.removeEventListener('touchmove', onTM);
      canvas.removeEventListener('touchend', onTE);
    };
  }, [canvasRef, containerRef, filteredPoints, hitTest, onPointClick, pxToLL, resizeCanvas, scheduleRender]);

  // Re-render when filteredPoints changes
  useEffect(() => {
    scheduleRender();
  }, [filteredPoints, scheduleRender]);

  return {
    doZoom,
    resetView,
    resizeCanvas,
    jumpToPoint,
  };
}
