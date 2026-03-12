import db from '../db/database.js';

class Country {
  static getAll() {
    return db.prepare('SELECT * FROM countries ORDER BY name').all();
  }

  static getById(id) {
    return db.prepare('SELECT * FROM countries WHERE id = ?').get(id);
  }

  static getWithCitiesAndCategories(id) {
    const country = this.getById(id);
    if (!country) return null;

    const cities = db.prepare(`
      SELECT * FROM cities WHERE country_id = ? ORDER BY name
    `).all(id);

    const categories = db.prepare(`
      SELECT * FROM categories WHERE country_id = ? ORDER BY sort_order
    `).all(id);

    return { ...country, cities, categories };
  }
}

export default Country;
