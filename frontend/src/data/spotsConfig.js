// Configuration unifiee pour les spots Chine et Japon
import { chinaSpots, chinaFolderColors, chinaFolderIcons, chinaCityColors, chinaCityNames } from './chinaSpots';
import { japanSpots as rawJapanSpots, folderColors as japanFolderColors, folderIcons as japanFolderIcons } from './japanSpots';

// Ajouter city: "tokyo" aux spots Japon qui n'ont pas de city
export const japanSpots = rawJapanSpots.map(spot => ({
  ...spot,
  city: spot.city || 'tokyo'
}));

// Config pays
export const countryConfig = {
  china: {
    name: 'Chine',
    flag: '🇨🇳',
    char: '中国',
    defaultCenter: { lat: 35.0, lng: 110.0 },
    defaultZoom: 5,
    spots: chinaSpots,
    folderColors: chinaFolderColors,
    folderIcons: chinaFolderIcons,
    cityColors: chinaCityColors,
    cityNames: chinaCityNames,
    filters: [
      { id: 'all', label: 'Tous' },
      { id: 'Halal', label: '🕌 Halal', className: 'f-halal' },
      { id: 'Attraction', label: '🏛️ Attractions', className: 'f-attraction' },
      { id: 'Marche', label: '🛍️ Marches', className: 'f-marche' },
      { id: 'Night', label: '🌙 Night', className: 'f-night' },
    ],
    cityFilters: [
      { id: 'all', label: 'Toutes' },
      { id: 'beijing', label: 'Pekin' },
      { id: 'chongqing', label: 'Chongqing' },
      { id: 'zhangjiajie', label: 'Zhangjiajie' },
      { id: 'shanghai', label: 'Shanghai' },
    ]
  },
  japan: {
    name: 'Japon',
    flag: '🇯🇵',
    char: '日本',
    defaultCenter: { lat: 35.692, lng: 139.703 },
    defaultZoom: 13,
    spots: japanSpots,
    folderColors: japanFolderColors,
    folderIcons: japanFolderIcons,
    cityColors: {
      'tokyo': '#ef4444',
      'osaka': '#f97316',
      'kyoto': '#a855f7',
    },
    cityNames: {
      'tokyo': 'Tokyo',
      'osaka': 'Osaka',
      'kyoto': 'Kyoto',
    },
    filters: [
      { id: 'all', label: 'Tous' },
      { id: 'Restaurants 100% Halal', label: '🕌 Halal', className: 'f-halal' },
      { id: 'Restaurant Japonais', label: '🍱 Japonais', className: 'f-japonais' },
      { id: 'Dessert', label: '🍡 Dessert', className: 'f-dessert' },
      { id: 'Cafe moderne', label: '☕ Cafe', className: 'f-cafe' },
      { id: 'Kissaten', label: '🫖 Kissaten', className: 'f-kissaten' },
      { id: '100% Vegan', label: '🌿 Vegan', className: 'f-vegan' },
    ],
    cityFilters: [
      { id: 'all', label: 'Toutes' },
      { id: 'tokyo', label: 'Tokyo' },
      // Ajouter d'autres villes ici
    ]
  }
};

export const getSpotColor = (country, folder) => {
  const config = countryConfig[country];
  return config?.folderColors[folder] || '#ef4444';
};

export const getSpotIcon = (country, folder) => {
  const config = countryConfig[country];
  return config?.folderIcons[folder] || '📍';
};

export const getCityColor = (country, city) => {
  const config = countryConfig[country];
  return config?.cityColors[city] || '#666';
};
