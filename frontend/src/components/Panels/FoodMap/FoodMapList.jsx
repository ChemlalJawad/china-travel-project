import { useState, useMemo } from 'react';
import { getSpotColor } from '../../../data/spotsConfig';

export default function FoodMapList({ country, config, spots, onJumpToPoint, onDeleteSpot }) {
  const [category, setCategory] = useState('all');
  const [city, setCity] = useState('all');
  const [search, setSearch] = useState('');

  const filteredSpots = useMemo(() => {
    return spots.filter(p => {
      const matchCat = category === 'all' || p.folder === category;
      const matchCity = city === 'all' || p.city === city;
      const matchSearch = !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        (p.cuisine && p.cuisine.toLowerCase().includes(search.toLowerCase()));
      return matchCat && matchCity && matchSearch;
    });
  }, [spots, category, city, search]);

  const groupedSpots = useMemo(() => {
    const groups = {};
    filteredSpots.forEach(p => {
      const key = p.city || 'other';
      if (!groups[key]) groups[key] = [];
      groups[key].push(p);
    });
    return groups;
  }, [filteredSpots]);

  const customCount = spots.filter(s => s.isCustom).length;

  return (
    <>
      <div className="fm-search-bar">
        <input
          type="text"
          className="fm-search-input"
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="fm-search-clear" onClick={() => setSearch('')}>×</button>
        )}
      </div>

      <div className="fm-list-filters">
        {config.cityFilters.map(f => (
          <button
            key={f.id}
            className={`fm-pill ${city === f.id ? 'active' : ''}`}
            onClick={() => setCity(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="fm-list-filters">
        {config.filters.slice(0, 6).map(f => (
          <button
            key={f.id}
            className={`fm-pill ${category === f.id ? 'active' : ''}`}
            onClick={() => setCategory(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="fm-list-container">
        {Object.entries(groupedSpots).map(([cityKey, citySpots]) => (
          <div key={cityKey}>
            <div className="fm-list-section">
              {config.cityNames?.[cityKey] || cityKey} ({citySpots.length})
            </div>
            {citySpots.map((p) => (
              <div
                key={p.id ?? `${p.lat}-${p.lng}`}
                className={`fm-list-item ${p.isCustom ? 'custom' : ''}`}
                onClick={() => onJumpToPoint(p.lat, p.lng)}
              >
                <div
                  className="fm-item-marker"
                  style={{ background: getSpotColor(country, p.folder) }}
                />
                <div className="fm-item-info">
                  <div className="fm-item-name">
                    {p.name}
                    {p.isCustom && <span className="fm-item-custom-tag">perso</span>}
                  </div>
                  {p.cuisine && (
                    <div className="fm-item-cuisine">{p.cuisine}</div>
                  )}
                </div>
                <div className="fm-item-actions">
                  <a
                    className="fm-item-action"
                    href={p.google_maps_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    📍
                  </a>
                  {p.isCustom && p.id && (
                    <button
                      className="fm-item-delete"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm('Supprimer ce lieu ?')) onDeleteSpot(p.id);
                      }}
                    >
                      🗑️
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
        <div className="fm-list-count">
          {filteredSpots.length} adresses trouvées
          {customCount > 0 && ` (dont ${customCount} perso)`}
        </div>
      </div>
    </>
  );
}
