import { useState, useMemo } from 'react';
import '../../../styles/foodmap.css';
import { countryConfig } from '../../../data/spotsConfig';
import FoodMapPage from './FoodMapPage';
import FoodMapList from './FoodMapList';
import AddSpotModal from './AddSpotModal';

const tabs = [
  { id: 'map', icon: '🗺️', label: 'Carte' },
  { id: 'list', icon: '📋', label: 'Liste' },
];

// Load custom spots from localStorage
function loadCustomSpots() {
  try {
    const saved = localStorage.getItem('customSpots');
    return saved ? JSON.parse(saved) : { china: [], japan: [] };
  } catch {
    return { china: [], japan: [] };
  }
}

// Save custom spots to localStorage
function saveCustomSpots(spots) {
  localStorage.setItem('customSpots', JSON.stringify(spots));
}

export default function FoodMapPanel({ isActive }) {
  const [country, setCountry] = useState('china');
  const [activePage, setActivePage] = useState('map');
  const [folderFilter, setFolderFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [customSpots, setCustomSpots] = useState(loadCustomSpots);
  const [jumpTarget, setJumpTarget] = useState(null);

  // Get config with merged spots (original + custom)
  const config = useMemo(() => {
    const baseConfig = { ...countryConfig[country] };
    const custom = customSpots[country] || [];
    baseConfig.spots = [...baseConfig.spots, ...custom];
    return baseConfig;
  }, [country, customSpots]);

  const allSpots = config.spots;

  const filteredSpots = useMemo(() => {
    return allSpots.filter(spot => {
      const matchFolder = folderFilter === 'all' || spot.folder === folderFilter;
      const matchCity = cityFilter === 'all' || spot.city === cityFilter;
      return matchFolder && matchCity;
    });
  }, [allSpots, folderFilter, cityFilter]);

  const handleCountryChange = (newCountry) => {
    setCountry(newCountry);
    setFolderFilter('all');
    setCityFilter('all');
    setActivePage('map');
  };

  const handleJumpToPoint = (lat, lng) => {
    setJumpTarget({ lat, lng });
    setActivePage('map');
  };

  const handleAddSpot = (spotCountry, newSpot) => {
    setCustomSpots(prev => {
      const updated = {
        ...prev,
        [spotCountry]: [...(prev[spotCountry] || []), { ...newSpot, isCustom: true }]
      };
      saveCustomSpots(updated);
      return updated;
    });
  };

  const handleAddMultipleSpots = (spotCountry, newSpots) => {
    setCustomSpots(prev => {
      const spotsWithFlag = newSpots.map(s => ({ ...s, isCustom: true }));
      const updated = {
        ...prev,
        [spotCountry]: [...(prev[spotCountry] || []), ...spotsWithFlag]
      };
      saveCustomSpots(updated);
      return updated;
    });
  };

  const handleDeleteCustomSpot = (spotCountry, spotIndex) => {
    setCustomSpots(prev => {
      const countrySpots = [...(prev[spotCountry] || [])];
      countrySpots.splice(spotIndex, 1);
      const updated = { ...prev, [spotCountry]: countrySpots };
      saveCustomSpots(updated);
      return updated;
    });
  };

  // Count custom spots
  const customCount = (customSpots[country] || []).length;

  return (
    <div className="fm-container">
      {/* Header avec selecteur pays */}
      <header className="fm-header">
        <div className="fm-country-selector">
          <button
            className={`fm-country-btn ${country === 'china' ? 'active' : ''}`}
            onClick={() => handleCountryChange('china')}
          >
            <span className="fm-flag">🇨🇳</span>
            <span>Chine</span>
          </button>
          <button
            className={`fm-country-btn ${country === 'japan' ? 'active' : ''}`}
            onClick={() => handleCountryChange('japan')}
          >
            <span className="fm-flag">🇯🇵</span>
            <span>Japon</span>
          </button>
        </div>
        <div className="fm-header-actions">
          <button
            className="fm-add-btn"
            onClick={() => setShowAddModal(true)}
            title="Ajouter des lieux"
          >
            <span>+</span>
          </button>
          <div className="fm-spot-counter">
            <span>{filteredSpots.length}</span>
            <span>spots</span>
          </div>
        </div>
      </header>

      {/* Sub header avec titre */}
      <div className="fm-subheader">
        <div className="fm-title">
          {config.char} <span>{config.name} Food Map</span>
        </div>
        {customCount > 0 && (
          <div className="fm-custom-badge">+{customCount} perso</div>
        )}
      </div>

      {/* Navigation */}
      <nav className="fm-nav-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`fm-nav-tab ${activePage === tab.id ? 'active' : ''}`}
            onClick={() => setActivePage(tab.id)}
          >
            <span className="fm-icon">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Pages */}
      <div className={`fm-page ${activePage === 'map' ? 'active' : ''}`}>
        <FoodMapPage
          isActive={isActive && activePage === 'map'}
          country={country}
          config={config}
          filteredSpots={filteredSpots}
          folderFilter={folderFilter}
          cityFilter={cityFilter}
          onFolderFilterChange={setFolderFilter}
          onCityFilterChange={setCityFilter}
          jumpTarget={jumpTarget}
          onJumpComplete={() => setJumpTarget(null)}
        />
      </div>

      <div className={`fm-page ${activePage === 'list' ? 'active' : ''}`}>
        <FoodMapList
          country={country}
          config={config}
          spots={allSpots}
          customSpots={customSpots[country] || []}
          onJumpToPoint={handleJumpToPoint}
          onDeleteSpot={(idx) => handleDeleteCustomSpot(country, idx)}
        />
      </div>

      {/* Add Spot Modal */}
      <AddSpotModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddSpot={handleAddSpot}
        onAddMultipleSpots={handleAddMultipleSpots}
        currentCountry={country}
      />
    </div>
  );
}
