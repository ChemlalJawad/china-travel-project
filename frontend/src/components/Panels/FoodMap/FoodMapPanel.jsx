import { useState, useMemo, useEffect, useCallback } from 'react';
import '../../../styles/foodmap.css';
import { countryConfig } from '../../../data/spotsConfig';
import { spotsApi } from '../../../services/api';
import FoodMapPage from './FoodMapPage';
import FoodMapList from './FoodMapList';
import AddSpotModal from './AddSpotModal';

const tabs = [
  { id: 'map', icon: '🗺️', label: 'Carte' },
  { id: 'list', icon: '📋', label: 'Liste' },
];

export default function FoodMapPanel({ isActive }) {
  const [country, setCountry] = useState('china');
  const [activePage, setActivePage] = useState('map');
  const [folderFilter, setFolderFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [apiSpots, setApiSpots] = useState({ china: [], japan: [] });
  const [loading, setLoading] = useState(false);
  const [jumpTarget, setJumpTarget] = useState(null);

  // Charge les spots depuis l'API à chaque changement de pays
  const loadSpots = useCallback(async (c) => {
    setLoading(true);
    try {
      const spots = await spotsApi.list(c);
      setApiSpots(prev => ({ ...prev, [c]: spots }));
    } catch (e) {
      console.error('Erreur chargement spots:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSpots(country);
  }, [country, loadSpots]);

  // Config avec spots venant de l'API (remplace les données statiques)
  const config = useMemo(() => {
    const baseConfig = { ...countryConfig[country] };
    baseConfig.spots = apiSpots[country] || [];
    return baseConfig;
  }, [country, apiSpots]);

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

  // Ajouter un spot → POST API → rechargement
  const handleAddSpot = async (spotCountry, newSpot) => {
    await spotsApi.create({ ...newSpot, country: spotCountry });
    await loadSpots(spotCountry);
  };

  // Ajouter plusieurs spots → batch POST → rechargement
  const handleAddMultipleSpots = async (spotCountry, newSpots) => {
    const spotsWithCountry = newSpots.map(s => ({ ...s, country: spotCountry }));
    await spotsApi.createMany(spotsWithCountry);
    await loadSpots(spotCountry);
  };

  // Supprimer un spot par ID → DELETE API
  const handleDeleteSpot = async (spotId) => {
    await spotsApi.remove(spotId);
    setApiSpots(prev => ({
      ...prev,
      [country]: prev[country].filter(s => s.id !== spotId),
    }));
  };

  const customCount = (apiSpots[country] || []).filter(s => s.isCustom).length;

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
            <span>{loading ? '…' : filteredSpots.length}</span>
            <span>spots</span>
          </div>
        </div>
      </header>

      {/* Sub header */}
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
          onJumpToPoint={handleJumpToPoint}
          onDeleteSpot={handleDeleteSpot}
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
