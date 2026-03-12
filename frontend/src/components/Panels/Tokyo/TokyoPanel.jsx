import { useState, useEffect, useMemo } from 'react';
import '../../../styles/tokyo.css';
import { tokyoSpots, getColor, getIcon } from '../../../data/tokyoSpots';
import TokyoMapPage from './TokyoMapPage';
import TokyoListPage from './TokyoListPage';
import TokyoStatsPage from './TokyoStatsPage';
import TokyoTipsPage from './TokyoTipsPage';

const tabs = [
  { id: 'map', icon: '🗺️', label: 'Carte' },
  { id: 'list', icon: '📋', label: 'Liste' },
  { id: 'stats', icon: '📊', label: 'Stats' },
  { id: 'tips', icon: '💡', label: 'Guide' },
];

export default function TokyoPanel({ isActive }) {
  const [activePage, setActivePage] = useState('map');
  const [filter, setFilter] = useState('all');

  const filteredPoints = useMemo(() => {
    return tokyoSpots.filter(p => {
      if (filter === 'all') return true;
      if (filter === 'halal') return p.folder === 'Restaurants 100% Halal';
      if (filter === 'japonais') return p.folder === 'Restaurant Japonais';
      if (filter === 'dessert') return p.folder === 'Dessert';
      if (filter === 'cafe') return p.folder === 'Cafe moderne';
      if (filter === 'kissaten') return p.folder === 'Kissaten';
      if (filter === 'vegan') return p.folder === '100% Vegan';
      if (filter === 'street') return p.folder.startsWith('Tabearuki');
      return true;
    });
  }, [filter]);

  const handleJumpToPoint = (lat, lng) => {
    setActivePage('map');
  };

  return (
    <div className="tk-container">
      <header className="tk-header">
        <div className="tk-logo">🍱</div>
        <div className="tk-header-info">
          <div className="tk-header-title">
            Tokyo Food Map <span>東京</span>
          </div>
          <div className="tk-header-sub">Les meilleures adresses de Tokyo</div>
        </div>
        <div className="tk-spot-counter">
          <span>{filteredPoints.length}</span>
          <span>spots</span>
        </div>
      </header>

      <nav className="tk-nav-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tk-nav-tab ${activePage === tab.id ? 'active' : ''}`}
            onClick={() => setActivePage(tab.id)}
          >
            <span className="tk-icon">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

      <div className={`tk-page ${activePage === 'map' ? 'active' : ''}`}>
        <TokyoMapPage
          isActive={isActive && activePage === 'map'}
          filteredPoints={filteredPoints}
          filter={filter}
          onFilterChange={setFilter}
        />
      </div>

      <div className={`tk-page ${activePage === 'list' ? 'active' : ''}`}>
        <TokyoListPage
          spots={tokyoSpots}
          onJumpToPoint={handleJumpToPoint}
        />
      </div>

      <div className={`tk-page ${activePage === 'stats' ? 'active' : ''}`}>
        <TokyoStatsPage spots={tokyoSpots} />
      </div>

      <div className={`tk-page ${activePage === 'tips' ? 'active' : ''}`}>
        <TokyoTipsPage />
      </div>
    </div>
  );
}
