import { Router } from 'express';
import Spot from '../models/Spot.js';

const router = Router();

// GET /api/spots - Get all spots with filters
router.get('/', (req, res) => {
  try {
    const { country, city, category, search, limit, offset } = req.query;
    const spots = Spot.getAll({
      countryId: country,
      cityId: city,
      categoryId: category,
      search,
      limit: limit ? parseInt(limit) : 500,
      offset: offset ? parseInt(offset) : 0
    });
    res.json(spots);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/spots/stats/:countryId - Get stats for a country
router.get('/stats/:countryId', (req, res) => {
  try {
    const stats = Spot.getStats(req.params.countryId);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/spots/:id - Get a spot by ID
router.get('/:id', (req, res) => {
  try {
    const spot = Spot.getById(req.params.id);
    if (!spot) {
      return res.status(404).json({ error: 'Spot not found' });
    }
    res.json(spot);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/spots - Create a new spot
router.post('/', (req, res) => {
  try {
    const spot = Spot.create(req.body);
    res.status(201).json(spot);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /api/spots/batch - Create multiple spots
router.post('/batch', (req, res) => {
  try {
    const { spots } = req.body;
    if (!Array.isArray(spots)) {
      return res.status(400).json({ error: 'spots must be an array' });
    }
    const created = Spot.createMany(spots);
    res.status(201).json({ created: created.length, spots: created });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT /api/spots/:id - Update a spot
router.put('/:id', (req, res) => {
  try {
    const spot = Spot.update(req.params.id, req.body);
    if (!spot) {
      return res.status(404).json({ error: 'Spot not found' });
    }
    res.json(spot);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/spots/:id - Delete a spot
router.delete('/:id', (req, res) => {
  try {
    const deleted = Spot.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Spot not found' });
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
