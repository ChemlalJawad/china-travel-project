/**
 * Client API - China Travel Project
 * Backend : Node.js / Express / better-sqlite3
 * Endpoints : GET|POST|PUT|DELETE /api/spots, GET /api/countries/:id
 */
const BASE = '/api';

// ─── Mapping folder (frontend) → category_id (backend DB) ───────────────────
const FOLDER_TO_CATEGORY_ID = {
  // Chine
  'Attraction':              'attraction',
  'Halal':                   'halal',
  'Marche':                  'marche',
  'Night':                   'night',
  'Autre':                   'autre_china',
  // Japon
  'Restaurant Japonais':     'restaurant_japonais',
  'Restaurants 100% Halal':  'halal_japan',
  'Dessert':                 'dessert',
  'Cafe moderne':            'cafe_moderne',
  'Kissaten':                'kissaten',
  '100% Vegan':              'vegan',
  'Autre cuisine':           'autre_cuisine',
  'Tabearuki sucre':         'tabearuki_sucre',
  'Tabearuki sale':          'tabearuki_sale',
};

/**
 * Normalise un spot venant de l'API vers le format attendu par le frontend :
 *   category_name → folder  (pour les filtres dans spotsConfig)
 *   city_id       → city    (pour les filtres dans spotsConfig)
 *   is_custom     → isCustom
 */
function normalize(spot) {
  return {
    ...spot,
    folder: spot.category_name,
    city:   spot.city_id,
    isCustom: Boolean(spot.is_custom),
  };
}

// ─── API calls ───────────────────────────────────────────────────────────────

export const spotsApi = {
  /**
   * Charge tous les spots d'un pays depuis la DB
   * GET /api/spots?country=china
   */
  list: async (country) => {
    const r = await fetch(`${BASE}/spots?country=${country}`);
    if (!r.ok) throw new Error('Erreur chargement spots');
    const spots = await r.json();
    return spots.map(normalize);
  },

  /**
   * Crée un spot (custom)
   * POST /api/spots
   * Reçoit : { name, cuisine, lat, lng, folder, city, country }
   * Envoie : { name, cuisine, lat, lng, category_id, city_id, country_id, is_custom }
   */
  create: async ({ name, cuisine, lat, lng, folder, city, country, google_maps_url, notes }) => {
    const category_id = FOLDER_TO_CATEGORY_ID[folder];
    if (!category_id) throw new Error(`Catégorie inconnue : ${folder}`);

    const body = {
      country_id: country,
      city_id: city,
      category_id,
      name,
      cuisine: cuisine || null,
      lat,
      lng,
      google_maps_url: google_maps_url || null,
      notes: notes || null,
      is_custom: 1,
    };

    const r = await fetch(`${BASE}/spots`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!r.ok) throw new Error('Erreur création spot');
    return normalize(await r.json());
  },

  /**
   * Crée plusieurs spots en batch
   * POST /api/spots/batch
   */
  createMany: async (spots) => {
    const mapped = spots.map(({ name, cuisine, lat, lng, folder, city, country }) => {
      const category_id = FOLDER_TO_CATEGORY_ID[folder];
      if (!category_id) throw new Error(`Catégorie inconnue : ${folder}`);
      return { country_id: country, city_id: city, category_id, name, cuisine: cuisine || null, lat, lng, is_custom: 1 };
    });

    const r = await fetch(`${BASE}/spots/batch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ spots: mapped }),
    });
    if (!r.ok) throw new Error('Erreur création batch');
    const data = await r.json();
    return data.spots.map(normalize);
  },

  /**
   * Supprime un spot par ID
   * DELETE /api/spots/:id
   */
  remove: async (id) => {
    const r = await fetch(`${BASE}/spots/${id}`, { method: 'DELETE' });
    if (!r.ok) throw new Error('Erreur suppression spot');
  },
};
