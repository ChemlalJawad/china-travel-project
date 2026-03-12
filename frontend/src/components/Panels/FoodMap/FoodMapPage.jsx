import { useRef, useState, useEffect, useCallback } from 'react';
import { useMapCanvas } from '../../../hooks/useMapCanvas';
import { getSpotColor, getSpotIcon } from '../../../data/spotsConfig';

export default function FoodMapPage({
  isActive,
  country,
  config,
  filteredSpots,
  folderFilter,
  cityFilter,
  onFolderFilterChange,
  onCityFilterChange,
  jumpTarget,
  onJumpComplete
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [tooltip, setTooltip] = useState(null);

  const handlePointClick = useCallback((point, cx, cy) => {
    if (point) {
      const container = containerRef.current;
      if (!container) return;

      const cr = container.getBoundingClientRect();
      let tx = cx - cr.left + 12;
      let ty = cy - cr.top - 180;
      if (tx + 280 > cr.width) tx = cx - cr.left - 280;
      if (ty < 10) ty = cy - cr.top + 20;

      setTooltip({ point, x: tx, y: ty });
    } else {
      setTooltip(null);
    }
  }, []);

  const { doZoom, resetView, resizeCanvas, setCenter, jumpToPoint } = useMapCanvas(
    canvasRef,
    containerRef,
    filteredSpots,
    country,
    config,
    handlePointClick
  );

  // Handle jump target from list
  useEffect(() => {
    if (jumpTarget && jumpToPoint) {
      jumpToPoint(jumpTarget.lat, jumpTarget.lng);
      onJumpComplete?.();
    }
  }, [jumpTarget, jumpToPoint, onJumpComplete]);

  // Reset view quand le pays change
  useEffect(() => {
    if (config) {
      setCenter(config.defaultCenter.lat, config.defaultCenter.lng, config.defaultZoom);
    }
  }, [country, config, setCenter]);

  useEffect(() => {
    if (isActive) {
      setTimeout(resizeCanvas, 50);
    }
  }, [isActive, resizeCanvas]);

  const color = tooltip ? getSpotColor(country, tooltip.point.folder) : '';
  const icon = tooltip ? getSpotIcon(country, tooltip.point.folder) : '';
  const cityColor = tooltip && config.cityColors ? config.cityColors[tooltip.point.city] : color;

  // Compter les spots par filtre
  const getCounts = () => {
    const counts = { all: config.spots.length };
    config.filters.forEach(f => {
      if (f.id !== 'all') {
        counts[f.id] = config.spots.filter(s => s.folder === f.id).length;
      }
    });
    return counts;
  };
  const counts = getCounts();

  return (
    <>
      {/* Filtres par ville */}
      <div className="fm-city-filter">
        {config.cityFilters.map(f => (
          <button
            key={f.id}
            className={`fm-city-chip ${cityFilter === f.id ? 'active' : ''}`}
            onClick={() => {
              onCityFilterChange(f.id);
              setTooltip(null);
            }}
            style={f.id !== 'all' && config.cityColors?.[f.id] ? {
              '--city-color': config.cityColors[f.id]
            } : {}}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Filtres par categorie */}
      <div className="fm-filter-bar">
        {config.filters.map(f => (
          <button
            key={f.id}
            className={`fm-filter-chip ${f.className || ''} ${folderFilter === f.id ? 'active' : ''}`}
            onClick={() => {
              onFolderFilterChange(f.id);
              setTooltip(null);
            }}
          >
            <span>{f.label}</span>
            <span className="fm-count">{counts[f.id] || 0}</span>
          </button>
        ))}
      </div>

      <div className="fm-map-wrapper" ref={containerRef}>
        <div className="fm-map-container">
          <canvas ref={canvasRef} />
        </div>

        <div className="fm-map-controls">
          <button className="fm-map-btn" onClick={() => doZoom(1)}>+</button>
          <button className="fm-map-btn" onClick={() => doZoom(-1)}>-</button>
          <button className="fm-map-btn" onClick={resetView}>⟲</button>
        </div>

        {/* Tooltip */}
        <div
          className={`fm-tooltip ${tooltip ? 'show' : ''}`}
          style={tooltip ? { left: tooltip.x, top: tooltip.y } : {}}
        >
          {tooltip && (
            <>
              <div className="fm-tt-header">
                <div
                  className="fm-tt-icon"
                  style={{ background: color + '30', color }}
                >
                  {icon}
                </div>
                <div>
                  <div className="fm-tt-name">
                    {tooltip.point.name}
                    {tooltip.point.isCustom && <span className="fm-custom-tag">perso</span>}
                  </div>
                  <div className="fm-tt-cuisine">
                    {tooltip.point.cuisine || tooltip.point.folder}
                  </div>
                </div>
              </div>

              <div className="fm-tt-badges">
                <span
                  className="fm-tt-badge"
                  style={{ background: color + '20', color }}
                >
                  {tooltip.point.folder}
                </span>
                {tooltip.point.city && config.cityNames && (
                  <span
                    className="fm-tt-badge"
                    style={{
                      background: (cityColor || '#666') + '20',
                      color: cityColor || '#666'
                    }}
                  >
                    {config.cityNames[tooltip.point.city] || tooltip.point.city}
                  </span>
                )}
              </div>

              <div className="fm-tt-actions">
                <a
                  className="fm-tt-btn fm-tt-btn-primary"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(tooltip.point.name + ' ' + (config.cityNames?.[tooltip.point.city] || ''))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  📍 Maps
                </a>
                <a
                  className="fm-tt-btn fm-tt-btn-secondary"
                  href={`https://www.google.com/search?q=${encodeURIComponent(tooltip.point.name)}`}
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
