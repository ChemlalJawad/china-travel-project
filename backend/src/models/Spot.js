import db from '../db/database.js';

class Spot {
  // Get all spots with optional filters
  static getAll({ countryId, cityId, categoryId, search, limit = 500, offset = 0 } = {}) {
    let query = `
      SELECT
        s.*,
        c.name as city_name,
        c.color as city_color,
        cat.name as category_name,
        cat.icon as category_icon,
        cat.color as category_color
      FROM spots s
      LEFT JOIN cities c ON s.city_id = c.id
      LEFT JOIN categories cat ON s.category_id = cat.id
      WHERE 1=1
    `;
    const params = [];

    if (countryId) {
      query += ' AND s.country_id = ?';
      params.push(countryId);
    }

    if (cityId) {
      query += ' AND s.city_id = ?';
      params.push(cityId);
    }

    if (categoryId) {
      query += ' AND s.category_id = ?';
      params.push(categoryId);
    }

    if (search) {
      query += ' AND (s.name LIKE ? OR s.cuisine LIKE ? OR s.address LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    query += ' ORDER BY s.created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    return db.prepare(query).all(...params);
  }

  // Get spot by ID
  static getById(id) {
    const query = `
      SELECT
        s.*,
        c.name as city_name,
        c.color as city_color,
        cat.name as category_name,
        cat.icon as category_icon,
        cat.color as category_color
      FROM spots s
      LEFT JOIN cities c ON s.city_id = c.id
      LEFT JOIN categories cat ON s.category_id = cat.id
      WHERE s.id = ?
    `;
    return db.prepare(query).get(id);
  }

  // Create a new spot
  static create(spotData) {
    const {
      country_id,
      city_id,
      category_id,
      name,
      cuisine,
      lat,
      lng,
      google_maps_url,
      google_place_id,
      address,
      phone,
      website,
      rating,
      price_level,
      notes,
      is_custom = 1
    } = spotData;

    const query = `
      INSERT INTO spots (
        country_id, city_id, category_id, name, cuisine, lat, lng,
        google_maps_url, google_place_id, address, phone, website,
        rating, price_level, notes, is_custom
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const result = db.prepare(query).run(
      country_id, city_id, category_id, name, cuisine, lat, lng,
      google_maps_url, google_place_id, address, phone, website,
      rating, price_level, notes, is_custom
    );

    return { id: result.lastInsertRowid, ...spotData };
  }

  // Create multiple spots at once
  static createMany(spots) {
    const insert = db.prepare(`
      INSERT INTO spots (
        country_id, city_id, category_id, name, cuisine, lat, lng,
        google_maps_url, google_place_id, address, phone, website,
        rating, price_level, notes, is_custom
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertMany = db.transaction((spots) => {
      const results = [];
      for (const spot of spots) {
        const result = insert.run(
          spot.country_id,
          spot.city_id,
          spot.category_id,
          spot.name,
          spot.cuisine || null,
          spot.lat,
          spot.lng,
          spot.google_maps_url || null,
          spot.google_place_id || null,
          spot.address || null,
          spot.phone || null,
          spot.website || null,
          spot.rating || null,
          spot.price_level || null,
          spot.notes || null,
          spot.is_custom ?? 1
        );
        results.push({ id: result.lastInsertRowid, ...spot });
      }
      return results;
    });

    return insertMany(spots);
  }

  // Update a spot
  static update(id, spotData) {
    const fields = [];
    const params = [];

    const allowedFields = [
      'city_id', 'category_id', 'name', 'cuisine', 'lat', 'lng',
      'google_maps_url', 'google_place_id', 'address', 'phone',
      'website', 'rating', 'price_level', 'notes'
    ];

    for (const field of allowedFields) {
      if (spotData[field] !== undefined) {
        fields.push(`${field} = ?`);
        params.push(spotData[field]);
      }
    }

    if (fields.length === 0) return null;

    fields.push('updated_at = CURRENT_TIMESTAMP');
    params.push(id);

    const query = `UPDATE spots SET ${fields.join(', ')} WHERE id = ?`;
    db.prepare(query).run(...params);

    return this.getById(id);
  }

  // Delete a spot
  static delete(id) {
    const query = 'DELETE FROM spots WHERE id = ?';
    const result = db.prepare(query).run(id);
    return result.changes > 0;
  }

  // Get stats by country
  static getStats(countryId) {
    const totalQuery = 'SELECT COUNT(*) as total FROM spots WHERE country_id = ?';
    const byCityQuery = `
      SELECT c.id, c.name, c.color, COUNT(s.id) as count
      FROM cities c
      LEFT JOIN spots s ON s.city_id = c.id AND s.country_id = ?
      WHERE c.country_id = ?
      GROUP BY c.id
      ORDER BY count DESC
    `;
    const byCategoryQuery = `
      SELECT cat.id, cat.name, cat.icon, cat.color, COUNT(s.id) as count
      FROM categories cat
      LEFT JOIN spots s ON s.category_id = cat.id AND s.country_id = ?
      WHERE cat.country_id = ?
      GROUP BY cat.id
      ORDER BY count DESC
    `;

    const total = db.prepare(totalQuery).get(countryId).total;
    const byCity = db.prepare(byCityQuery).all(countryId, countryId);
    const byCategory = db.prepare(byCategoryQuery).all(countryId, countryId);

    return { total, byCity, byCategory };
  }
}

export default Spot;
