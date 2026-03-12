# Migration China Travel App -> React

## Projet
Migration de l'application China Travel (vanilla HTML/CSS/JS) vers React avec Vite.

## Source
- `china-travel/public/index.html` - HTML structure
- `china-travel/public/css/styles.css` - Styles CSS
- `china-travel/public/js/app.js` - Logique JavaScript

## Fonctionnalites a migrer

### 1. Structure principale
- [x] Setup Vite React (fait)
- [x] Layout principal (App container)
- [x] Splash screen
- [x] Header
- [x] Bottom navigation (6 onglets)
- [x] Modal overlay

### 2. Panels/Pages
- [x] Overview panel (apercu, stats, city cards)
- [x] Itinerary panel (jours, filtres, timeline)
- [x] Map panel (Google Maps embed)
- [x] Halal panel (restaurants par ville)
- [x] Tips panel (conseils pratiques)
- [x] Tokyo Food Map panel (carte interactive)

### 3. Tokyo Food Map (complexe)
- [x] Header avec compteur spots
- [x] Navigation tabs (Carte/Liste/Stats/Guide)
- [x] Page Map avec canvas interactif (OpenStreetMap tiles)
- [x] Page Liste avec recherche et filtres
- [x] Page Stats avec graphiques
- [x] Page Tips/Guide
- [x] Tooltip sur les points
- [x] Filtres par categorie (halal, japonais, dessert, etc.)

### 4. Donnees
- [x] Extraire `days[]` en fichier data
- [x] Extraire `cityData{}` en fichier data
- [x] Extraire `TK_ALL_POINTS[]` en fichier data
- [x] Extraire constantes couleurs/icons Tokyo

## Architecture React proposee

```
src/
  components/
    Layout/
      Header.jsx
      BottomNav.jsx
      Modal.jsx
    Splash/
      Splash.jsx
    Panels/
      Overview/
        Overview.jsx
        CityCard.jsx
        StatsRow.jsx
        RouteVisualization.jsx
      Itinerary/
        Itinerary.jsx
        DayCard.jsx
        EventItem.jsx
        FilterButtons.jsx
      Map/
        MapPanel.jsx
      Halal/
        HalalPanel.jsx
        RestaurantCard.jsx
      Tips/
        TipsPanel.jsx
        TipCard.jsx
      Tokyo/
        TokyoPanel.jsx
        TokyoHeader.jsx
        TokyoNav.jsx
        TokyoMap.jsx (canvas)
        TokyoList.jsx
        TokyoStats.jsx
        TokyoTips.jsx
        TokyoTooltip.jsx
        FilterChips.jsx
  data/
    days.js
    cityData.js
    tokyoSpots.js
    constants.js
  hooks/
    useTokyoMap.js (logique canvas)
  styles/
    global.css
    variables.css
  App.jsx
  main.jsx
```

## Progression

### Session 1 - Migration complete
- Date: Mars 2026
- Statut: TERMINE

#### Ce qui a ete fait:
1. Structure des dossiers creee
2. Donnees extraites en fichiers JS (`src/data/`)
3. Composants de base crees (Layout, Splash)
4. Tous les panels migres vers React
5. Tokyo Food Map migre avec hook custom `useTokyoMap`

### Prochaines etapes (optionnel)
- [ ] Tester l'application (`npm run dev`)
- [ ] Corriger les bugs eventuels
- [ ] Ajouter des optimisations (React.memo, useMemo)
- [ ] Deployer

## Notes techniques
- CSS classique utilise (global.css + tokyo.css)
- Canvas Tokyo Map: hook custom `useTokyoMap` dans `src/hooks/`
- State management: useState simple (pas besoin de Redux)
- Pas de dependances externes ajoutees

## Structure finale

```
src/
  components/
    Layout/
      Header.jsx
      BottomNav.jsx
      Modal.jsx
    Splash/
      Splash.jsx
    Panels/
      Overview/Overview.jsx
      Itinerary/Itinerary.jsx
      Map/MapPanel.jsx
      Halal/HalalPanel.jsx
      Tips/TipsPanel.jsx
      Tokyo/
        TokyoPanel.jsx
        TokyoMapPage.jsx
        TokyoListPage.jsx
        TokyoStatsPage.jsx
        TokyoTipsPage.jsx
  data/
    days.js
    cityData.js
    tokyoSpots.js
  hooks/
    useTokyoMap.js
  styles/
    global.css
    tokyo.css
  App.jsx
  main.jsx
```
