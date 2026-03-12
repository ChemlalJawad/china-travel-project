import { useState, useMemo } from 'react';
import { getColor } from '../../../data/tokyoSpots';

const categories = [
  { id: 'all', label: 'Tous' },
  { id: 'Restaurant Japonais', label: '🍱 Japonais' },
  { id: 'Restaurants 100% Halal', label: '🕌 Halal' },
  { id: 'Dessert', label: '🍡 Desserts' },
  { id: 'Cafe moderne', label: '☕ Cafes' },
  { id: 'Kissaten', label: '🫖 Kissaten' },
  { id: '100% Vegan', label: '🌿 Vegan' },
];

export default function TokyoListPage({ spots, onJumpToPoint }) {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filteredSpots = useMemo(() => {
    return spots.filter(p => {
      const matchCat = category === 'all' || p.folder === category;
      const matchSearch = !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        (p.cuisine && p.cuisine.toLowerCase().includes(search.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [spots, category, search]);

  const groupedSpots = useMemo(() => {
    const groups = {};
    filteredSpots.forEach(p => {
      if (!groups[p.folder]) groups[p.folder] = [];
      groups[p.folder].push(p);
    });
    return groups;
  }, [filteredSpots]);

  return (
    <>
      <div className="tk-search-bar">
        <div className="tk-search-input-wrapper">
          <input
            type="text"
            className="tk-search-input"
            placeholder="Rechercher un restaurant..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="tk-category-pills">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`tk-cat-pill ${category === cat.id ? 'active' : ''}`}
            onClick={() => setCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="tk-list-container">
        {Object.entries(groupedSpots).map(([folder, pts]) => (
          <div key={folder}>
            <div className="tk-list-section">
              {folder} ({pts.length})
            </div>
            {pts.map((p, i) => (
              <div
                key={i}
                className="tk-list-item"
                onClick={() => onJumpToPoint(p.lat, p.lng)}
              >
                <div
                  className="tk-item-marker"
                  style={{ background: getColor(p.folder) }}
                />
                <div className="tk-item-info">
                  <div className="tk-item-name">{p.name}</div>
                  {p.cuisine && (
                    <div className="tk-item-cuisine">{p.cuisine}</div>
                  )}
                </div>
                <a
                  className="tk-item-action"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + ' Tokyo')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  📍
                </a>
              </div>
            ))}
          </div>
        ))}
        <div className="tk-list-count">
          {filteredSpots.length} adresses trouvees
        </div>
      </div>
    </>
  );
}
