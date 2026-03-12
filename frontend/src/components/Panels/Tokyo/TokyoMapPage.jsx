import { useRef, useState, useEffect, useCallback } from 'react';
import { useTokyoMap } from '../../../hooks/useTokyoMap';
import { getColor, getIcon } from '../../../data/tokyoSpots';

const filters = [
  { id: 'all', label: 'Tous', count: 203 },
  { id: 'halal', label: '🕌 Halal', count: 14, className: 'f-halal' },
  { id: 'japonais', label: '🍱 Japonais', count: 71, className: 'f-japonais' },
  { id: 'dessert', label: '🍡 Dessert', count: 58, className: 'f-dessert' },
  { id: 'cafe', label: '☕ Cafe', count: 18, className: 'f-cafe' },
  { id: 'kissaten', label: '🫖 Kissaten', count: 20, className: 'f-kissaten' },
  { id: 'vegan', label: '🌿 Vegan', count: 6, className: 'f-vegan' },
  { id: 'street', label: '🥡 Street', count: 7, className: 'f-street' },
];

export default function TokyoMapPage({ isActive, filteredPoints, filter, onFilterChange }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const tooltipRef = useRef(null);
  const [tooltip, setTooltip] = useState(null);

  const handlePointClick = useCallback((point, cx, cy) => {
    if (point) {
      const container = containerRef.current;
      if (!container) return;

      const cr = container.getBoundingClientRect();
      let tx = cx - cr.left + 12;
      let ty = cy - cr.top - 180;
      if (tx + 260 > cr.width) tx = cx - cr.left - 260;
      if (ty < 10) ty = cy - cr.top + 20;

      setTooltip({ point, x: tx, y: ty });
    } else {
      setTooltip(null);
    }
  }, []);

  const { doZoom, resetView, resizeCanvas } = useTokyoMap(
    canvasRef,
    containerRef,
    filteredPoints,
    handlePointClick
  );

  useEffect(() => {
    if (isActive) {
      setTimeout(resizeCanvas, 50);
    }
  }, [isActive, resizeCanvas]);

  const color = tooltip ? getColor(tooltip.point.folder) : '';
  const icon = tooltip ? getIcon(tooltip.point.folder) : '';

  return (
    <>
      <div className="tk-filter-bar">
        {filters.map(f => (
          <button
            key={f.id}
            className={`tk-filter-chip ${f.className || ''} ${filter === f.id ? 'active' : ''}`}
            onClick={() => {
              onFilterChange(f.id);
              setTooltip(null);
            }}
          >
            <span>{f.label}</span>
            <span className="tk-count">{f.count}</span>
          </button>
        ))}
      </div>

      <div className="tk-map-wrapper" ref={containerRef}>
        <div className="tk-map-container">
          <canvas ref={canvasRef} />
        </div>

        <div className="tk-map-controls">
          <button className="tk-map-btn" onClick={() => doZoom(1)}>+</button>
          <button className="tk-map-btn" onClick={() => doZoom(-1)}>-</button>
          <button className="tk-map-btn" onClick={resetView}>⟲</button>
        </div>

        <div
          ref={tooltipRef}
          className={`tk-tooltip ${tooltip ? 'show' : ''}`}
          style={tooltip ? { left: tooltip.x, top: tooltip.y } : {}}
        >
          {tooltip && (
            <>
              <div className="tk-tt-header">
                <div
                  className="tk-tt-icon"
                  style={{ background: color + '30', color }}
                >
                  {icon}
                </div>
                <div>
                  <div className="tk-tt-name">{tooltip.point.name}</div>
                  <div className="tk-tt-cuisine">
                    {tooltip.point.cuisine || tooltip.point.folder}
                  </div>
                </div>
              </div>
              <div
                className="tk-tt-badge"
                style={{ background: color + '20', color }}
              >
                {tooltip.point.folder}
              </div>
              <div className="tk-tt-actions">
                <a
                  className="tk-tt-btn tk-tt-btn-primary"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(tooltip.point.name + ' Tokyo')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  📍 Maps
                </a>
                <a
                  className="tk-tt-btn tk-tt-btn-secondary"
                  href={`https://www.google.com/search?q=${encodeURIComponent(tooltip.point.name + ' Tokyo restaurant')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🔍 Web
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
