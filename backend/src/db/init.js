import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { mkdirSync, existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dataDir = process.env.DB_PATH ? dirname(process.env.DB_PATH) : join(__dirname, '../../data');
const dbPath = process.env.DB_PATH || join(dataDir, 'travel.db');

// Create data directory if it doesn't exist
if (!existsSync(dataDir)) {
  mkdirSync(dataDir, { recursive: true });
}

const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  -- Countries table
  CREATE TABLE IF NOT EXISTS countries (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    flag TEXT,
    char TEXT,
    default_lat REAL NOT NULL,
    default_lng REAL NOT NULL,
    default_zoom INTEGER DEFAULT 10,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Cities table
  CREATE TABLE IF NOT EXISTS cities (
    id TEXT PRIMARY KEY,
    country_id TEXT NOT NULL,
    name TEXT NOT NULL,
    color TEXT,
    lat REAL,
    lng REAL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (country_id) REFERENCES countries(id)
  );

  -- Categories table
  CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    country_id TEXT NOT NULL,
    name TEXT NOT NULL,
    icon TEXT,
    color TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (country_id) REFERENCES countries(id)
  );

  -- Spots table (main table for places/addresses)
  CREATE TABLE IF NOT EXISTS spots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    country_id TEXT NOT NULL,
    city_id TEXT NOT NULL,
    category_id TEXT NOT NULL,
    name TEXT NOT NULL,
    cuisine TEXT,
    lat REAL NOT NULL,
    lng REAL NOT NULL,
    google_maps_url TEXT,
    google_place_id TEXT,
    address TEXT,
    phone TEXT,
    website TEXT,
    rating REAL,
    price_level INTEGER,
    notes TEXT,
    is_custom INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (country_id) REFERENCES countries(id),
    FOREIGN KEY (city_id) REFERENCES cities(id),
    FOREIGN KEY (category_id) REFERENCES categories(id)
  );

  -- Create indexes for faster queries
  CREATE INDEX IF NOT EXISTS idx_spots_country ON spots(country_id);
  CREATE INDEX IF NOT EXISTS idx_spots_city ON spots(city_id);
  CREATE INDEX IF NOT EXISTS idx_spots_category ON spots(category_id);
  CREATE INDEX IF NOT EXISTS idx_spots_coords ON spots(lat, lng);
`);

// Insert default countries
const insertCountry = db.prepare(`
  INSERT OR IGNORE INTO countries (id, name, flag, char, default_lat, default_lng, default_zoom)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

insertCountry.run('china', 'Chine', '🇨🇳', '中国', 35.0, 110.0, 5);
insertCountry.run('japan', 'Japon', '🇯🇵', '日本', 35.692, 139.703, 12);

// Insert default cities for China
const insertCity = db.prepare(`
  INSERT OR IGNORE INTO cities (id, country_id, name, color, lat, lng)
  VALUES (?, ?, ?, ?, ?, ?)
`);

insertCity.run('beijing', 'china', 'Pekin', '#8B1A1A', 39.9042, 116.4074);
insertCity.run('chongqing', 'china', 'Chongqing', '#C8102E', 29.5630, 106.5516);
insertCity.run('zhangjiajie', 'china', 'Zhangjiajie', '#27AE60', 29.1170, 110.4790);
insertCity.run('shanghai', 'china', 'Shanghai', '#1B4F7A', 31.2304, 121.4737);

// Insert default cities for Japan
insertCity.run('tokyo', 'japan', 'Tokyo', '#ef4444', 35.6762, 139.6503);
insertCity.run('osaka', 'japan', 'Osaka', '#f97316', 34.6937, 135.5023);
insertCity.run('kyoto', 'japan', 'Kyoto', '#a855f7', 35.0116, 135.7681);

// Insert default categories for China
const insertCategory = db.prepare(`
  INSERT OR IGNORE INTO categories (id, country_id, name, icon, color, sort_order)
  VALUES (?, ?, ?, ?, ?, ?)
`);

insertCategory.run('attraction', 'china', 'Attraction', '🏛️', '#ef4444', 1);
insertCategory.run('halal', 'china', 'Halal', '🕌', '#22c55e', 2);
insertCategory.run('marche', 'china', 'Marche', '🛍️', '#eab308', 3);
insertCategory.run('night', 'china', 'Night', '🌙', '#a855f7', 4);

// Insert default categories for Japan
insertCategory.run('restaurant_japonais', 'japan', 'Restaurant Japonais', '🍱', '#ef4444', 1);
insertCategory.run('halal_japan', 'japan', 'Restaurants 100% Halal', '🕌', '#f97316', 2);
insertCategory.run('dessert', 'japan', 'Dessert', '🍡', '#a855f7', 3);
insertCategory.run('cafe_moderne', 'japan', 'Cafe moderne', '☕', '#3b82f6', 4);
insertCategory.run('kissaten', 'japan', 'Kissaten', '🫖', '#14b8a6', 5);
insertCategory.run('vegan', 'japan', '100% Vegan', '🌿', '#22c55e', 6);

console.log('✅ Database initialized successfully!');
console.log(`📁 Database location: ${dbPath}`);

db.close();
