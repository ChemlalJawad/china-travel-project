# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Full-stack travel application for China & Japan trips with interactive food maps. Built with React + Vite frontend and Node.js + Express + SQLite backend.

## Commands

```bash
# Install all dependencies (root, backend, frontend)
npm run install:all

# Initialize/reset the database
npm run db:init

# Run both frontend and backend concurrently
npm run dev

# Run separately
npm run dev:backend   # http://localhost:3001
npm run dev:frontend  # http://localhost:5173

# Frontend only
cd frontend && npm run lint    # ESLint
cd frontend && npm run build   # Production build
```

## Architecture

### Monorepo Structure

```
├── backend/          # Express API server
│   └── src/
│       ├── db/       # SQLite setup (database.js, init.js)
│       ├── models/   # Country, Spot data models
│       ├── routes/   # /api/spots, /api/countries endpoints
│       └── index.js  # Express server entry
├── frontend/         # React + Vite + Tailwind
│   └── src/
│       ├── components/
│       │   ├── Layout/     # Header, BottomNav, Modal
│       │   ├── Panels/     # 5 main tabbed panels
│       │   └── Splash/     # Entry splash screen
│       ├── data/           # Static JS data files
│       ├── hooks/          # useTokyoMap, useMapCanvas (canvas rendering)
│       └── styles/         # global.css, tokyo.css, foodmap.css
└── package.json      # Root scripts with concurrently
```

### Frontend Panels

The app uses a tabbed SPA architecture with 5 main panels:
- **Overview** - Hero, route visualization, city cards
- **Itinerary** - Day-by-day breakdown with city filtering
- **Map (FoodMap)** - Interactive canvas-based spot map with category filters
- **Halal** - Restaurant listings by city
- **Tips** - Budget, transport, packing info

### Key Patterns

- **Canvas Map Rendering**: `useTokyoMap` and `useMapCanvas` hooks handle OpenStreetMap tile rendering with custom markers
- **State Management**: Simple useState (no Redux/Context needed)
- **Data Files**: Static spot data in `frontend/src/data/` (chinaSpots.js, japanSpots.js, tokyoSpots.js)
- **API Data**: Dynamic spots stored in SQLite, served via REST endpoints

### API Endpoints

- `GET/POST /api/spots` - CRUD for spots (supports batch POST)
- `GET /api/spots?country=&city=&category=&search=` - Filtered queries
- `GET /api/countries/:id` - Country with cities and categories
- `GET /api/spots/stats/:countryId` - Statistics per country

## Language

UI text is in French; location names use Chinese/Japanese characters decoratively.

## Useful Skills

```bash
/commit          # Créer un commit avec message auto-généré
/review-pr       # Review une pull request
/pr              # Créer une pull request
```
