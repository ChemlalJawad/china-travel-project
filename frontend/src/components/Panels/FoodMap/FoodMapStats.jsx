import { useMemo, useEffect, useState } from 'react';
import { getSpotColor } from '../../../data/spotsConfig';

export default function FoodMapStats({ country, config, spots }) {
  const [animatedBars, setAnimatedBars] = useState(false);

  const folderCounts = useMemo(() => {
    const counts = {};
    spots.forEach(p => {
      counts[p.folder] = (counts[p.folder] || 0) + 1;
    });
    return counts;
  }, [spots]);

  const cityCounts = useMemo(() => {
    const counts = {};
    spots.forEach(p => {
      const city = p.city || 'other';
      counts[city] = (counts[city] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1]);
  }, [spots]);

  const topFolders = useMemo(() => {
    return Object.entries(folderCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [folderCounts]);

  const maxFolder = topFolders[0]?.[1] || 1;

  useEffect(() => {
    setAnimatedBars(false);
    const timer = setTimeout(() => setAnimatedBars(true), 100);
    return () => clearTimeout(timer);
  }, [country]);

  return (
    <div className="fm-stats-scroll">
      <div className="fm-stats-hero">
        <div className="fm-stats-hero-num">{spots.length}</div>
        <div className="fm-stats-hero-label">ADRESSES {config.name.toUpperCase()}</div>
      </div>

      {/* Stats par ville */}
      <div className="fm-stats-section-title">Par ville</div>
      <div className="fm-stats-grid">
        {cityCounts.map(([city, count]) => (
          <div key={city} className="fm-stat-card">
            <div
              className="fm-stat-icon"
              style={{ color: config.cityColors?.[city] || '#666' }}
            >
              {config.cityNames?.[city]?.[0] || city[0]?.toUpperCase()}
            </div>
            <div
              className="fm-stat-num"
              style={{ color: config.cityColors?.[city] || '#666' }}
            >
              {count}
            </div>
            <div className="fm-stat-label">
              {config.cityNames?.[city] || city}
            </div>
          </div>
        ))}
      </div>

      {/* Stats par categorie */}
      <div className="fm-chart-card">
        <div className="fm-chart-title">📈 Par categorie</div>
        {topFolders.map(([folder, count], i) => {
          const color = getSpotColor(country, folder);
          return (
            <div key={folder} className="fm-bar-item">
              <div className="fm-bar-header">
                <span className="fm-bar-label">
                  {config.folderIcons?.[folder] || '📍'} {folder}
                </span>
                <span className="fm-bar-value">{count}</span>
              </div>
              <div className="fm-bar-track">
                <div
                  className="fm-bar-fill"
                  style={{
                    width: animatedBars ? `${Math.round(count / maxFolder * 100)}%` : '0%',
                    background: color,
                    transitionDelay: `${i * 50}ms`
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
