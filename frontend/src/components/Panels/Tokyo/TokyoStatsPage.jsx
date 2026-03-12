import { useMemo, useEffect, useState } from 'react';

const statCards = [
  { icon: '🍱', label: 'Restaurants japonais', color: '#ef4444', folder: 'Restaurant Japonais' },
  { icon: '🕌', label: '100% Halal', color: '#f97316', folder: 'Restaurants 100% Halal' },
  { icon: '🍡', label: 'Desserts', color: '#a855f7', folder: 'Dessert' },
  { icon: '🫖', label: 'Kissaten retro', color: '#14b8a6', folder: 'Kissaten' },
  { icon: '☕', label: 'Cafes modernes', color: '#3b82f6', folder: 'Cafe moderne' },
  { icon: '🌿', label: '100% Vegan', color: '#22c55e', folder: '100% Vegan' },
];

export default function TokyoStatsPage({ spots }) {
  const [animatedBars, setAnimatedBars] = useState(false);

  const folderCounts = useMemo(() => {
    const counts = {};
    spots.forEach(p => {
      counts[p.folder] = (counts[p.folder] || 0) + 1;
    });
    return counts;
  }, [spots]);

  const cuisineStats = useMemo(() => {
    const counts = {};
    spots.forEach(p => {
      if (p.cuisine && p.folder === 'Restaurant Japonais') {
        counts[p.cuisine] = (counts[p.cuisine] || 0) + 1;
      }
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
  }, [spots]);

  const maxCuisine = cuisineStats[0]?.[1] || 1;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedBars(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="tk-stats-scroll">
      <div className="tk-stats-hero">
        <div className="tk-stats-hero-num">{spots.length}</div>
        <div className="tk-stats-hero-label">ADRESSES SELECTIONNEES</div>
      </div>

      <div className="tk-stats-grid">
        {statCards.map(card => (
          <div key={card.folder} className="tk-stat-card">
            <div className="tk-stat-icon">{card.icon}</div>
            <div className="tk-stat-num" style={{ color: card.color }}>
              {folderCounts[card.folder] || 0}
            </div>
            <div className="tk-stat-label">{card.label}</div>
          </div>
        ))}
      </div>

      <div className="tk-chart-card">
        <div className="tk-chart-title">📈 Top cuisines japonaises</div>
        {cuisineStats.map(([cuisine, count], i) => (
          <div key={cuisine} className="tk-bar-item">
            <div className="tk-bar-header">
              <span className="tk-bar-label">{cuisine}</span>
              <span className="tk-bar-value">{count}</span>
            </div>
            <div className="tk-bar-track">
              <div
                className="tk-bar-fill"
                style={{
                  width: animatedBars ? `${Math.round(count / maxCuisine * 100)}%` : '0%',
                  transitionDelay: `${i * 50}ms`
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
