const tabs = [
  { id: 'overview', icon: '🏠', label: 'Accueil' },
  { id: 'itinerary', icon: '📅', label: 'Jours' },
  { id: 'map', icon: '🗺️', label: 'Carte' },
  { id: 'halal', icon: '🕌', label: 'Halal' },
  { id: 'tips', icon: '💡', label: 'Tips' },
];

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <div className="bottom-nav">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`nav-btn ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          <span className="nav-icon">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
