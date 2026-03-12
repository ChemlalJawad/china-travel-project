import { Router } from 'express';
import Country from '../models/Country.js';

const router = Router();

// GET /api/countries - Get all countries
router.get('/', (req, res) => {
  try {
    const countries = Country.getAll();
    res.json(countries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/countries/:id - Get a country with cities and categories
router.get('/:id', (req, res) => {
  try {
    const country = Country.getWithCitiesAndCategories(req.params.id);
    if (!country) {
      return res.status(404).json({ error: 'Country not found' });
    }
    res.json(country);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
