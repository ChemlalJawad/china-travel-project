# China Travel Project

Application de voyage Chine & Japon avec carte interactive des adresses.

## Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: SQLite (better-sqlite3)

## Structure

```
china-travel-project/
├── backend/
│   ├── src/
│   │   ├── db/          # Database setup
│   │   ├── models/      # Data models
│   │   ├── routes/      # API routes
│   │   └── index.js     # Express server
│   └── data/            # SQLite database file
├── frontend/
│   └── src/             # React app
└── package.json         # Root scripts
```

## Installation

```bash
# Install all dependencies
npm run install:all

# Initialize the database
npm run db:init
```

## Development

```bash
# Run both frontend and backend
npm run dev

# Or run separately
npm run dev:backend   # http://localhost:3001
npm run dev:frontend  # http://localhost:5173
```

## API Endpoints

### Countries
- `GET /api/countries` - Liste des pays
- `GET /api/countries/:id` - Details d'un pays avec villes et categories

### Spots
- `GET /api/spots` - Liste des spots (filtres: country, city, category, search)
- `GET /api/spots/:id` - Details d'un spot
- `POST /api/spots` - Ajouter un spot
- `POST /api/spots/batch` - Ajouter plusieurs spots
- `PUT /api/spots/:id` - Modifier un spot
- `DELETE /api/spots/:id` - Supprimer un spot
- `GET /api/spots/stats/:countryId` - Statistiques par pays

## Database Schema

### Tables
- **countries**: Pays (china, japan)
- **cities**: Villes par pays
- **categories**: Categories de lieux par pays
- **spots**: Adresses/lieux avec coordonnees GPS

### Spot Fields
```sql
id, country_id, city_id, category_id, name, cuisine,
lat, lng, google_maps_url, google_place_id, address,
phone, website, rating, price_level, notes, is_custom
```
