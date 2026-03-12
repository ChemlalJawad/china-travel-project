/**
 * Seed script - insère tous les spots Chine + Japon en base
 * Exécuter APRÈS init.js : node src/db/init.js && node src/db/seed.js
 */
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = process.env.DB_PATH || join(__dirname, '../../data/travel.db');
const db = new Database(dbPath);
db.pragma('foreign_keys = ON');

// ─── Catégories supplémentaires non présentes dans init.js ───────────────────
const insertCategory = db.prepare(`
  INSERT OR IGNORE INTO categories (id, country_id, name, icon, color, sort_order)
  VALUES (?, ?, ?, ?, ?, ?)
`);

// China
insertCategory.run('autre_china', 'china', 'Autre', '📍', '#6366f1', 5);

// Japan (manquants)
insertCategory.run('autre_cuisine', 'japan', 'Autre cuisine', '🍽️', '#f97316', 7);
insertCategory.run('tabearuki_sucre', 'japan', 'Tabearuki sucre', '🍬', '#ec4899', 8);
insertCategory.run('tabearuki_sale', 'japan', 'Tabearuki sale', '🥢', '#84cc16', 9);

// ─── Mapping folder → category_id ────────────────────────────────────────────
const FOLDER_TO_CATEGORY = {
  // China
  'Attraction':            'attraction',
  'Halal':                 'halal',
  'Marche':                'marche',
  'Night':                 'night',
  'Autre':                 'autre_china',
  // Japan
  'Restaurant Japonais':   'restaurant_japonais',
  'Restaurants 100% Halal':'halal_japan',
  'Dessert':               'dessert',
  'Cafe moderne':          'cafe_moderne',
  'Kissaten':              'kissaten',
  '100% Vegan':            'vegan',
  'Autre cuisine':         'autre_cuisine',
  'Tabearuki sucre':       'tabearuki_sucre',
  'Tabearuki sale':        'tabearuki_sale',
};

// ─── Spots Chine ─────────────────────────────────────────────────────────────
const chinaSpots = [
  // Beijing - Attractions
  { name: "Grande Muraille de Mutianyu", cuisine: "Monument", lat: 40.4327, lng: 116.5640, folder: "Attraction", city: "beijing" },
  { name: "Cite Interdite", cuisine: "Palais imperial", lat: 39.9163, lng: 116.3972, folder: "Attraction", city: "beijing" },
  { name: "Temple du Ciel", cuisine: "Temple", lat: 39.8822, lng: 116.4066, folder: "Attraction", city: "beijing" },
  { name: "Prince Kung's Palace", cuisine: "Jardin imperial", lat: 39.9375, lng: 116.3847, folder: "Attraction", city: "beijing" },
  { name: "Hutongs du lac Houhai", cuisine: "Quartier historique", lat: 39.9400, lng: 116.3850, folder: "Attraction", city: "beijing" },
  { name: "Place Tian'anmen", cuisine: "Place historique", lat: 39.9054, lng: 116.3976, folder: "Attraction", city: "beijing" },
  // Beijing - Marches
  { name: "Marche Panjiayuan", cuisine: "Antiquites & Art", lat: 39.8722, lng: 116.4633, folder: "Marche", city: "beijing" },
  { name: "Wangfujing Night Market", cuisine: "Street food", lat: 39.9147, lng: 116.4103, folder: "Marche", city: "beijing" },
  // Beijing - Night
  { name: "Sanlitun", cuisine: "Quartier branche", lat: 39.9330, lng: 116.4540, folder: "Night", city: "beijing" },
  // Beijing - Halal
  { name: "Xinjiang Flavor Yidecun", cuisine: "Ouighour - Nouilles", lat: 39.9147, lng: 116.4120, folder: "Halal", city: "beijing" },
  { name: "Xiting Xiuse Turkish Feast", cuisine: "Turque - Kebabs", lat: 39.9330, lng: 116.4545, folder: "Halal", city: "beijing" },
  { name: "Niujie Mosque", cuisine: "Mosquee + Quartier halal", lat: 39.8900, lng: 116.3550, folder: "Halal", city: "beijing" },
  // Chongqing - Attractions
  { name: "Hongya Cave", cuisine: "Architecture traditionnelle", lat: 29.5623, lng: 106.5792, folder: "Attraction", city: "chongqing" },
  { name: "Wulong Karst UNESCO", cuisine: "Site naturel", lat: 29.3250, lng: 107.7600, folder: "Attraction", city: "chongqing" },
  { name: "Telepherique du Yangtze", cuisine: "Transport scenic", lat: 29.5580, lng: 106.5770, folder: "Attraction", city: "chongqing" },
  { name: "Chaotianmen Square", cuisine: "Confluence fleuves", lat: 29.5650, lng: 106.5870, folder: "Attraction", city: "chongqing" },
  { name: "Jiefangbei", cuisine: "Centre-ville", lat: 29.5580, lng: 106.5770, folder: "Attraction", city: "chongqing" },
  { name: "Ciqikou Old Town", cuisine: "Vieille ville", lat: 29.5840, lng: 106.4520, folder: "Attraction", city: "chongqing" },
  // Chongqing - Night
  { name: "Spectacle Chongqing 1949", cuisine: "Theatre immersif", lat: 29.5500, lng: 106.5800, folder: "Night", city: "chongqing" },
  { name: "Jiefangbei Pedestrian Street", cuisine: "Street food", lat: 29.5582, lng: 106.5773, folder: "Night", city: "chongqing" },
  // Chongqing - Halal
  { name: "Yi Er Gu Bai Halal Hotpot", cuisine: "Hotpot halal", lat: 29.5560, lng: 106.5750, folder: "Halal", city: "chongqing" },
  // Zhangjiajie - Attractions
  { name: "Zhangjiajie Forest Park", cuisine: "Foret Avatar", lat: 29.3153, lng: 110.4348, folder: "Attraction", city: "zhangjiajie" },
  { name: "Tianmen Mountain", cuisine: "Montagne sainte", lat: 29.0468, lng: 110.4821, folder: "Attraction", city: "zhangjiajie" },
  { name: "Zhangjiajie Grand Canyon", cuisine: "Pont de verre", lat: 29.3740, lng: 110.4570, folder: "Attraction", city: "zhangjiajie" },
  { name: "Hallelujah Mountains", cuisine: "Piliers Avatar", lat: 29.3200, lng: 110.4400, folder: "Attraction", city: "zhangjiajie" },
  { name: "Bailong Elevator", cuisine: "Ascenseur geant", lat: 29.3180, lng: 110.4370, folder: "Attraction", city: "zhangjiajie" },
  // Zhangjiajie - Halal
  { name: "Muslim Restaurant Wulingyuan", cuisine: "Ouighour - Brochettes", lat: 29.3470, lng: 110.5500, folder: "Halal", city: "zhangjiajie" },
  // Shanghai - Attractions
  { name: "Le Bund", cuisine: "Promenade historique", lat: 31.2403, lng: 121.4905, folder: "Attraction", city: "shanghai" },
  { name: "Shanghai Tower", cuisine: "Gratte-ciel 632m", lat: 31.2356, lng: 121.5016, folder: "Attraction", city: "shanghai" },
  { name: "Oriental Pearl Tower", cuisine: "Tour TV", lat: 31.2397, lng: 121.4998, folder: "Attraction", city: "shanghai" },
  { name: "Yu Garden", cuisine: "Jardin Ming", lat: 31.2275, lng: 121.4922, folder: "Attraction", city: "shanghai" },
  { name: "Tianzifang", cuisine: "Ruelles artistes", lat: 31.2104, lng: 121.4667, folder: "Attraction", city: "shanghai" },
  { name: "Lujiazui District", cuisine: "Skyline futuriste", lat: 31.2350, lng: 121.5000, folder: "Attraction", city: "shanghai" },
  { name: "Nanjing Road", cuisine: "Avenue commerciale", lat: 31.2350, lng: 121.4750, folder: "Attraction", city: "shanghai" },
  // Shanghai - Marches
  { name: "Yuyuan Bazaar", cuisine: "Artisanat & Soie", lat: 31.2280, lng: 121.4925, folder: "Marche", city: "shanghai" },
  { name: "Dongtai Road Antique Market", cuisine: "Antiquites", lat: 31.2180, lng: 121.4720, folder: "Marche", city: "shanghai" },
  // Shanghai - Night
  { name: "Xintiandi", cuisine: "Quartier renove", lat: 31.2195, lng: 121.4730, folder: "Night", city: "shanghai" },
  { name: "ERA2 Acrobaties", cuisine: "Spectacle", lat: 31.2800, lng: 121.4500, folder: "Night", city: "shanghai" },
  // Shanghai - Halal
  { name: "Kebabs on the Grille", cuisine: "Indien halal", lat: 31.2320, lng: 121.4730, folder: "Halal", city: "shanghai" },
  { name: "Pasha Turkish Restaurant", cuisine: "Turque halal", lat: 31.2260, lng: 121.4580, folder: "Halal", city: "shanghai" },
  { name: "Huxi Mosque", cuisine: "Mosquee + Quartier halal", lat: 31.2280, lng: 121.4270, folder: "Halal", city: "shanghai" },
  // Shanghai - Autre
  { name: "Maglev Station", cuisine: "Train 431km/h", lat: 31.2015, lng: 121.5900, folder: "Autre", city: "shanghai" },
];

// ─── Spots Japon (extrait depuis japanSpots.js) ───────────────────────────────
const japanSpots = [
  {"name": "Yoshino Sushi Honten", "cuisine": "Sushi", "lat": 35.6798911, "lng": 139.7736027, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "鮨しん 阿佐ヶ谷 Sushi Shin Tokyo", "cuisine": "Sushi", "lat": 35.7050193, "lng": 139.6336179, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "PALLET46", "cuisine": "Sushi", "lat": 35.7012287, "lng": 139.705399, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Sanpoichi", "cuisine": "Ramen", "lat": 35.7133661, "lng": 139.7063024, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Ramen Kamo to Negi", "cuisine": "Ramen", "lat": 35.708467, "lng": 139.7751601, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Dogen Takadanobaba", "cuisine": "Ramen", "lat": 35.7130002, "lng": 139.7032261, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Kirimugiya Jinroku", "cuisine": "Udon", "lat": 35.6891585, "lng": 139.7118617, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Restaurant De Udon Daichi", "cuisine": "Udon", "lat": 35.7124712, "lng": 139.6993351, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Takeya", "cuisine": "Udon", "lat": 35.7018182, "lng": 139.7661022, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Tsurutontan Shinjuku", "cuisine": "Udon", "lat": 35.6953842, "lng": 139.703149, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Soba Kamonosuke", "cuisine": "Soba", "lat": 35.6858194, "lng": 139.7281659, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "味遊心 中屋", "cuisine": "Soba", "lat": 35.6886131, "lng": 139.7168294, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "SOBA CAFE IKEMORI", "cuisine": "Soba", "lat": 35.6691834, "lng": 139.7357652, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Okonomiyaki Kiji", "cuisine": "Okonomiyaki", "lat": 35.6784444, "lng": 139.7650861, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Buchiumaya", "cuisine": "Okonomiyaki", "lat": 35.6966278, "lng": 139.6966217, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Blue Plate", "cuisine": "Curry", "lat": 35.7094203, "lng": 139.6499211, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Curry Bondy", "cuisine": "Curry", "lat": 35.6955738, "lng": 139.7573664, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Cafe au lait Tokyo Gotanda", "cuisine": "Curry", "lat": 35.6266433, "lng": 139.7247191, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Spice&Cafe FamFam", "cuisine": "Curry", "lat": 35.6516612, "lng": 139.7047194, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "SAFARI CURRY SHOP", "cuisine": "Curry", "lat": 35.7048513, "lng": 139.6696639, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Tokyo Rakkyo Brothers", "cuisine": "Curry", "lat": 35.7062529, "lng": 139.7202863, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "CAFE Orchestra", "cuisine": "Curry", "lat": 35.701091, "lng": 139.5990332, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Kanda Tempura Hachimaki", "cuisine": "Tempura", "lat": 35.6953172, "lng": 139.7603303, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Tamaya", "cuisine": "Tempura", "lat": 35.6890615, "lng": 139.7108951, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Tempura Shinjuku Tsunahachi Souhonten", "cuisine": "Tempura", "lat": 35.6908459, "lng": 139.7034867, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Iroha-tei Unagi Restaurant", "cuisine": "Unagi", "lat": 35.7086957, "lng": 139.6669296, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Unatoto Nakano", "cuisine": "Unagi", "lat": 35.7085401, "lng": 139.6657978, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Nodaiwa Azabu-Juban", "cuisine": "Unagi", "lat": 35.6556439, "lng": 139.7388004, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Torikizoku Nakameguro", "cuisine": "Yakitori", "lat": 35.6441367, "lng": 139.6986048, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Torikizoku Shibuya", "cuisine": "Yakitori", "lat": 35.6618881, "lng": 139.7004518, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Daishinbo", "cuisine": "Yakitori", "lat": 35.7085247, "lng": 139.7730965, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Toridori Koenji", "cuisine": "Yakitori", "lat": 35.7057183, "lng": 139.6490449, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Meijiken Hamburg Restaurant", "cuisine": "Yoshoku", "lat": 35.6972756, "lng": 139.7556396, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Taimeiken", "cuisine": "Yoshoku", "lat": 35.6813019, "lng": 139.7736027, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Tonkatsu Maisen Omotesando", "cuisine": "Tonkatsu", "lat": 35.6686254, "lng": 139.7100506, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Katsukura Shinjuku", "cuisine": "Tonkatsu", "lat": 35.6913869, "lng": 139.6998065, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Katsu Midori Sushi Shibuya", "cuisine": "Sushi", "lat": 35.6617881, "lng": 139.7004518, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Tsukiji Sushi Sei Hibiya", "cuisine": "Sushi", "lat": 35.6741023, "lng": 139.7598374, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Kura Sushi Akihabara", "cuisine": "Sushi conveyor", "lat": 35.7006419, "lng": 139.7741965, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Sushiro Shinjuku", "cuisine": "Sushi conveyor", "lat": 35.6908459, "lng": 139.7004518, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Fuunji Shinjuku", "cuisine": "Tsukemen", "lat": 35.6985312, "lng": 139.6964033, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Ichiran Shibuya", "cuisine": "Ramen", "lat": 35.6593157, "lng": 139.7004518, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Ramen Nagi Shinjuku Golden Gai", "cuisine": "Ramen", "lat": 35.6938469, "lng": 139.7040024, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Gyukatsu Motomura Shibuya", "cuisine": "Gyukatsu", "lat": 35.6588281, "lng": 139.7004518, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Gyukatsu Motomura Shinjuku", "cuisine": "Gyukatsu", "lat": 35.6895669, "lng": 139.7004518, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Ippudo Shibuya", "cuisine": "Ramen", "lat": 35.6603457, "lng": 139.7004518, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Matsunoya Shinjuku", "cuisine": "Teishoku", "lat": 35.6913869, "lng": 139.7004518, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Yayoiken Shinjuku", "cuisine": "Teishoku", "lat": 35.6895669, "lng": 139.7034867, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Sukiya Shinjuku", "cuisine": "Gyudon", "lat": 35.6913869, "lng": 139.6998065, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Yoshinoya Shibuya", "cuisine": "Gyudon", "lat": 35.6617881, "lng": 139.7034867, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Matsuya Akihabara", "cuisine": "Gyudon", "lat": 35.7006419, "lng": 139.7741965, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Hanamaru Udon Shinjuku", "cuisine": "Udon", "lat": 35.6913869, "lng": 139.7004518, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Marugame Seimen Shibuya", "cuisine": "Udon", "lat": 35.6588281, "lng": 139.7004518, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Ootoya Shinjuku", "cuisine": "Teishoku", "lat": 35.6895669, "lng": 139.7004518, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Yoshizuka Unagi", "cuisine": "Unagi", "lat": 35.7165297, "lng": 139.7766025, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Akihabara Gyukatsu", "cuisine": "Gyukatsu", "lat": 35.7006419, "lng": 139.7741965, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Shabu Shabu Tajimaya Shinjuku", "cuisine": "Shabu Shabu", "lat": 35.6913869, "lng": 139.7034867, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Nabezo Shinjuku", "cuisine": "Shabu Shabu", "lat": 35.6895669, "lng": 139.7034867, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Izakaya Tora Shinjuku", "cuisine": "Izakaya", "lat": 35.6913869, "lng": 139.7040024, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Tofu-ya Ukai Shibuya", "cuisine": "Kaiseki", "lat": 35.6603457, "lng": 139.7034867, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Kagari Ginza", "cuisine": "Ramen", "lat": 35.6706516, "lng": 139.7640143, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Sorano Iro Honten", "cuisine": "Ramen veggie", "lat": 35.6760614, "lng": 139.7482432, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Jiro Ramen Mita", "cuisine": "Ramen", "lat": 35.6460032, "lng": 139.7389893, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Nakamura Tokichi Kyoto Isetan Shinjuku", "cuisine": "Wagashi", "lat": 35.6895669, "lng": 139.7004518, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Asakusa Imahan Ueno", "cuisine": "Sukiyaki", "lat": 35.7147614, "lng": 139.7757386, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Naruto Honten Ebisu", "cuisine": "Ramen", "lat": 35.647737, "lng": 139.7101695, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Mensho Tokyo", "cuisine": "Ramen", "lat": 35.7321537, "lng": 139.7394286, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Kyushu Jangara Akihabara", "cuisine": "Ramen", "lat": 35.7006419, "lng": 139.7741965, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Tacos del Corazon Daikanyama", "cuisine": "Fusion", "lat": 35.6483168, "lng": 139.7029686, "folder": "Autre cuisine", "city": "tokyo"},
  {"name": "Afuri Ebisu", "cuisine": "Ramen yuzu", "lat": 35.6484468, "lng": 139.7126, "folder": "Restaurant Japonais", "city": "tokyo"},
  {"name": "Los Barbados Nakameguro", "cuisine": "BBQ americain", "lat": 35.6429033, "lng": 139.7002765, "folder": "Autre cuisine", "city": "tokyo"},
  {"name": "Halal Ramen Shinjuku", "cuisine": "Halal ramen", "lat": 35.6913869, "lng": 139.7004518, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Yusuf Turkish Restaurant Shibuya", "cuisine": "Turc halal", "lat": 35.6617881, "lng": 139.7004518, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Halal Tokyo Shinjuku", "cuisine": "Multi-cuisine halal", "lat": 35.6895669, "lng": 139.6998065, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Muslim Friendly Gyoza", "cuisine": "Gyoza halal", "lat": 35.7006419, "lng": 139.7741965, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Tokyo Halal Restaurant Asakusa", "cuisine": "Multi-cuisine halal", "lat": 35.7147614, "lng": 139.7977696, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Naritaya Ramen Asakusa", "cuisine": "Ramen halal", "lat": 35.7126, "lng": 139.7977696, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Gyumon Ginza", "cuisine": "Yakiniku halal", "lat": 35.6706516, "lng": 139.7640143, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Mos Burger Halal", "cuisine": "Burger halal", "lat": 35.6706516, "lng": 139.7757386, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Malay Asian Cuisine Shinjuku", "cuisine": "Malaisien halal", "lat": 35.6913869, "lng": 139.7040024, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Crispy Ramen & Gyoza Akihabara", "cuisine": "Halal ramen", "lat": 35.6989308, "lng": 139.7732484, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Turkish-Japanese Doner", "cuisine": "Doner kebab", "lat": 35.6913869, "lng": 139.7004518, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Halal Yakiniku Meijiro", "cuisine": "Yakiniku halal", "lat": 35.7203476, "lng": 139.7071655, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Sabai Sabai Thai Halal", "cuisine": "Thaïlandais halal", "lat": 35.6593157, "lng": 139.7034867, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Hanamizuki Halal Ramen", "cuisine": "Ramen halal", "lat": 35.7147614, "lng": 139.7977696, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Tokyo Jami Mosque Halal", "cuisine": "Turc halal", "lat": 35.6722908, "lng": 139.6785369, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Tokyo Medina Shinjuku", "cuisine": "Indien/Pakistani halal", "lat": 35.6913869, "lng": 139.7034867, "folder": "Restaurants 100% Halal", "city": "tokyo"},
  {"name": "Café de Flore Aoyama", "cuisine": "Pâtisserie", "lat": 35.6684532, "lng": 139.7135095, "folder": "Dessert", "city": "tokyo"},
  {"name": "Sadaharu Aoki Paris Isetan", "cuisine": "Macarons japonais", "lat": 35.6904069, "lng": 139.7034867, "folder": "Dessert", "city": "tokyo"},
  {"name": "Bake Cheese Tart Harajuku", "cuisine": "Cheese tart", "lat": 35.6699752, "lng": 139.7100506, "folder": "Dessert", "city": "tokyo"},
  {"name": "Gram Pancakes Shinjuku", "cuisine": "Pancakes", "lat": 35.6913869, "lng": 139.7034867, "folder": "Dessert", "city": "tokyo"},
  {"name": "Kagurazaka Saryo", "cuisine": "Wagashi/Parfait", "lat": 35.7025198, "lng": 139.7463388, "folder": "Dessert", "city": "tokyo"},
  {"name": "Papabubble Nishishinjuku", "cuisine": "Bonbons artisanaux", "lat": 35.6913869, "lng": 139.6964033, "folder": "Dessert", "city": "tokyo"},
  {"name": "Dominique Ansel Bakery Omotesando", "cuisine": "Cronut / Pâtisserie", "lat": 35.6684532, "lng": 139.7100506, "folder": "Dessert", "city": "tokyo"},
  {"name": "Pierre Hermé Marunouchi", "cuisine": "Macarons", "lat": 35.6802461, "lng": 139.7648553, "folder": "Dessert", "city": "tokyo"},
  {"name": "Naniwaya Ningyo-yaki Asakusa", "cuisine": "Ningyo-yaki", "lat": 35.7147614, "lng": 139.7977696, "folder": "Dessert", "city": "tokyo"},
  {"name": "Kuya Kudanzaka Taiyaki", "cuisine": "Taiyaki", "lat": 35.6965619, "lng": 139.7514705, "folder": "Dessert", "city": "tokyo"},
  {"name": "Nishiki Koen Sakura Mochi", "cuisine": "Mochi sakura", "lat": 35.6706516, "lng": 139.7757386, "folder": "Dessert", "city": "tokyo"},
  {"name": "Azuki Stand Asakusa", "cuisine": "Anmitsu/Mitsumame", "lat": 35.7126, "lng": 139.7977696, "folder": "Dessert", "city": "tokyo"},
  {"name": "Hitsumabushi Nagoya Bincho Shinjuku", "cuisine": "Kakigori", "lat": 35.6913869, "lng": 139.7034867, "folder": "Dessert", "city": "tokyo"},
  {"name": "Fuwa Fuwa Japanese Pancakes Omotesando", "cuisine": "Pancakes japonais", "lat": 35.6684532, "lng": 139.7135095, "folder": "Dessert", "city": "tokyo"},
  {"name": "Churros de Tokyo Harajuku", "cuisine": "Churros", "lat": 35.6699752, "lng": 139.7100506, "folder": "Dessert", "city": "tokyo"},
  {"name": "Kozy Corner Shinjuku", "cuisine": "Gateau", "lat": 35.6913869, "lng": 139.7004518, "folder": "Dessert", "city": "tokyo"},
  {"name": "Senbikiya Nihonbashi", "cuisine": "Fruits/Dessert premium", "lat": 35.6840768, "lng": 139.7748553, "folder": "Dessert", "city": "tokyo"},
  {"name": "Tsujiri Ginza Six", "cuisine": "Matcha desserts", "lat": 35.6706516, "lng": 139.7640143, "folder": "Dessert", "city": "tokyo"},
  {"name": "Ippodo Tea Marunouchi", "cuisine": "Matcha sweets", "lat": 35.6802461, "lng": 139.7648553, "folder": "Dessert", "city": "tokyo"},
  {"name": "Shibuya Scramble Square sweets", "cuisine": "Pop-up desserts", "lat": 35.6588281, "lng": 139.7034867, "folder": "Dessert", "city": "tokyo"},
  {"name": "Kanmidokoro Haginoya Asakusa", "cuisine": "Mitsumame traditionnel", "lat": 35.7126, "lng": 139.7977696, "folder": "Dessert", "city": "tokyo"},
  {"name": "Tokyo Banana Shop Ginza", "cuisine": "Tokyo Banana souvenir", "lat": 35.6706516, "lng": 139.7640143, "folder": "Dessert", "city": "tokyo"},
  {"name": "Kitkat Chocolatory Seibu Ikebukuro", "cuisine": "KitKat premium", "lat": 35.7289186, "lng": 139.7122609, "folder": "Dessert", "city": "tokyo"},
  {"name": "Royce Chocolate Nihonbashi", "cuisine": "Chocolat Hokkaido", "lat": 35.6840768, "lng": 139.7748553, "folder": "Dessert", "city": "tokyo"},
  {"name": "Toraya Akasaka", "cuisine": "Yokan/Wagashi", "lat": 35.6722908, "lng": 139.7371166, "folder": "Dessert", "city": "tokyo"},
  {"name": "Maison Landemaine Azabu-Juban", "cuisine": "Boulangerie parisienne", "lat": 35.6556439, "lng": 139.7388004, "folder": "Dessert", "city": "tokyo"},
  {"name": "Bread, Espresso & Omotesando", "cuisine": "Pain artisanal", "lat": 35.6684532, "lng": 139.7100506, "folder": "Dessert", "city": "tokyo"},
  {"name": "365 Days Shibuya", "cuisine": "Boulangerie", "lat": 35.6617881, "lng": 139.7004518, "folder": "Dessert", "city": "tokyo"},
  {"name": "Viron Shibuya", "cuisine": "Boulangerie francaise", "lat": 35.6603457, "lng": 139.7004518, "folder": "Dessert", "city": "tokyo"},
  {"name": "Paul Bakery Shinjuku", "cuisine": "Boulangerie", "lat": 35.6913869, "lng": 139.7004518, "folder": "Dessert", "city": "tokyo"},
  {"name": "Aux Bacchanales Kioicho", "cuisine": "Boulangerie/Bistro", "lat": 35.6806022, "lng": 139.7371166, "folder": "Dessert", "city": "tokyo"},
  {"name": "Coffee Seibert Shimokitazawa", "cuisine": "Specialty coffee", "lat": 35.6613981, "lng": 139.6677985, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "About Life Coffee Brewers Shibuya", "cuisine": "Specialty coffee", "lat": 35.6569127, "lng": 139.6981689, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Switch Coffee Tokyo Meguro", "cuisine": "Specialty coffee", "lat": 35.6342898, "lng": 139.7157375, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Fuglen Tokyo Yoyogi", "cuisine": "Specialty coffee", "lat": 35.6821919, "lng": 139.6954271, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Onibus Coffee Nakameguro", "cuisine": "Specialty coffee", "lat": 35.6441367, "lng": 139.6986048, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Blue Bottle Coffee Shinjuku", "cuisine": "Specialty coffee", "lat": 35.6895669, "lng": 139.7034867, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Verve Coffee Roasters Omotesando", "cuisine": "Specialty coffee", "lat": 35.6684532, "lng": 139.7100506, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Jam Stand Jiyugaoka", "cuisine": "Cafe + Jam", "lat": 35.6092497, "lng": 139.6861696, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Streamer Coffee Shibuya", "cuisine": "Latte art", "lat": 35.6617881, "lng": 139.7034867, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Passage Coffee Motoazabu", "cuisine": "Specialty coffee", "lat": 35.6556439, "lng": 139.7340459, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Dandelion Chocolate Kuramae", "cuisine": "Bean to bar", "lat": 35.7057183, "lng": 139.7929809, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "The Roastery by Nozy Coffee Daikanyama", "cuisine": "Coffee roastery", "lat": 35.6483168, "lng": 139.7029686, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Little Nap Coffee Stand Yoyogi", "cuisine": "Standkiosque coffee", "lat": 35.6770503, "lng": 139.6936175, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Sidewalk Coffee Harajuku", "cuisine": "Specialty coffee", "lat": 35.6699752, "lng": 139.7072452, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Coffee Collective Higashishinjuku", "cuisine": "Specialty coffee", "lat": 35.6938469, "lng": 139.7040024, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Brooklyn Roasting Company Kayabacho", "cuisine": "American-style coffee", "lat": 35.6817929, "lng": 139.7797388, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Allpress Espresso Kiyosumi-Shirakawa", "cuisine": "Australian-style coffee", "lat": 35.6921534, "lng": 139.8079254, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Arise Coffee Entangle Kiyosumi-Shirakawa", "cuisine": "Specialty coffee", "lat": 35.6921534, "lng": 139.8079254, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Tolo Coffee Sangenjaya", "cuisine": "Specialty coffee", "lat": 35.6443467, "lng": 139.6685581, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Sat.Suntory Bosco Shinjuku", "cuisine": "Cafe lounge", "lat": 35.6913869, "lng": 139.6964033, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Kikanbo Cafe Akihabara", "cuisine": "Specialty coffee", "lat": 35.7006419, "lng": 139.7741965, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Paddlers Coffee Sangenjaya", "cuisine": "Specialty coffee", "lat": 35.6443467, "lng": 139.6685581, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Toriba Coffee Jiyugaoka", "cuisine": "Coffee + sweets", "lat": 35.6092497, "lng": 139.6861696, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Coffee Valley Koenji", "cuisine": "Specialty coffee", "lat": 35.7057183, "lng": 139.6490449, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Sarutahiko Coffee Ebisu", "cuisine": "Specialty coffee", "lat": 35.647737, "lng": 139.7101695, "folder": "Cafe moderne", "city": "tokyo"},
  {"name": "Coffeehouse Nishiya Kyobashi", "cuisine": "Old-school coffee", "lat": 35.6790219, "lng": 139.7733025, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Ladrio Kanda", "cuisine": "Pure kissa", "lat": 35.6953172, "lng": 139.7603303, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Café de l'Ambre Ginza", "cuisine": "Café-kissaten iconique", "lat": 35.6706516, "lng": 139.7640143, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Lion Shibuya", "cuisine": "Classical music kissa", "lat": 35.6593157, "lng": 139.7004518, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Saboru Kanda", "cuisine": "Old-school kissa", "lat": 35.6953172, "lng": 139.7603303, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Ryozan-paku Yanaka", "cuisine": "Showa-era kissa", "lat": 35.7252831, "lng": 139.7673453, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Columbo Shinjuku Ni-chome", "cuisine": "Kissaten", "lat": 35.6913869, "lng": 139.7034867, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Albatros Kichijoji", "cuisine": "Jazz kissa", "lat": 35.7020706, "lng": 139.5798905, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Cafe Bar Rocker's Nakano", "cuisine": "Rock kissaten", "lat": 35.7085247, "lng": 139.6678066, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Jikan Dojo Sangenjaya", "cuisine": "Retro kissaten", "lat": 35.6443467, "lng": 139.6685581, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Cafe Olympic Shinjuku", "cuisine": "Kissaten vintage", "lat": 35.6913869, "lng": 139.7034867, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Renoir Shinjuku", "cuisine": "Chain kissaten", "lat": 35.6913869, "lng": 139.7034867, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Hoshino Coffee Shinjuku", "cuisine": "Cafe soufflé pancakes", "lat": 35.6913869, "lng": 139.7004518, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Komeda Coffee Shinjuku", "cuisine": "Morning set coffee", "lat": 35.6913869, "lng": 139.6998065, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Doutor Shibuya", "cuisine": "Kissaten chain abordable", "lat": 35.6617881, "lng": 139.7004518, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Tully's Coffee Marunouchi", "cuisine": "Coffee kissaten", "lat": 35.6802461, "lng": 139.7648553, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Cafe Veloce Shibuya", "cuisine": "Budget kissa", "lat": 35.6603457, "lng": 139.7034867, "folder": "Kissaten", "city": "tokyo"},
  {"name": "ExcelsioCafe Ginza", "cuisine": "Kissaten stylé", "lat": 35.6706516, "lng": 139.7640143, "folder": "Kissaten", "city": "tokyo"},
  {"name": "Goemon Bunkyo", "cuisine": "Tofu kaiseki vegan-friendly", "lat": 35.7174888, "lng": 139.7464288, "folder": "100% Vegan", "city": "tokyo"},
  {"name": "T's Tantan Tokyo Station", "cuisine": "Ramen vegan", "lat": 35.6813019, "lng": 139.7666454, "folder": "100% Vegan", "city": "tokyo"},
  {"name": "Ain Soph. Ripple Shinjuku", "cuisine": "Restaurant vegan", "lat": 35.6913869, "lng": 139.7040024, "folder": "100% Vegan", "city": "tokyo"},
  {"name": "Nagi Shokudo Harajuku", "cuisine": "Teishoku vegan", "lat": 35.6699752, "lng": 139.7100506, "folder": "100% Vegan", "city": "tokyo"},
  {"name": "Loving Hut Asakusa", "cuisine": "Vegan chain", "lat": 35.7126, "lng": 139.7977696, "folder": "100% Vegan", "city": "tokyo"},
  {"name": "Eat More Greens Harajuku", "cuisine": "Veggie bowls", "lat": 35.6699752, "lng": 139.7072452, "folder": "100% Vegan", "city": "tokyo"},
  {"name": "Ginza Bairin", "cuisine": "Katsu vegan version", "lat": 35.6706516, "lng": 139.7640143, "folder": "100% Vegan", "city": "tokyo"},
  {"name": "Cosme Kitchen Adaptation Omotesando", "cuisine": "Organic vegan", "lat": 35.6684532, "lng": 139.7100506, "folder": "100% Vegan", "city": "tokyo"},
  {"name": "Trove Shibuya", "cuisine": "Wholefood café", "lat": 35.6617881, "lng": 139.7034867, "folder": "100% Vegan", "city": "tokyo"},
  {"name": "VegeHealthy Shinjuku", "cuisine": "Vegan teishoku", "lat": 35.6895669, "lng": 139.7004518, "folder": "100% Vegan", "city": "tokyo"},
  {"name": "Harajuku Gyozaro", "cuisine": "Gyoza + tabearuki", "lat": 35.6699752, "lng": 139.7072452, "folder": "Tabearuki sale", "city": "tokyo"},
  {"name": "Tsukiji Outer Market stalls", "cuisine": "Poisson frais + street food", "lat": 35.6655478, "lng": 139.7706, "folder": "Tabearuki sale", "city": "tokyo"},
  {"name": "Nakamise Dori Asakusa", "cuisine": "Snacks traditionnels", "lat": 35.7126, "lng": 139.7977696, "folder": "Tabearuki sucre", "city": "tokyo"},
  {"name": "Takeshita Dori Harajuku", "cuisine": "Crepes + street sweets", "lat": 35.6699752, "lng": 139.7079895, "folder": "Tabearuki sucre", "city": "tokyo"},
  {"name": "Ameya Yokocho Market Ueno", "cuisine": "Street food mixte", "lat": 35.7100437, "lng": 139.7757386, "folder": "Tabearuki sale", "city": "tokyo"},
  {"name": "Marion Crepes Harajuku", "cuisine": "Crepes sucrées", "lat": 35.6699752, "lng": 139.7072452, "folder": "Tabearuki sucre", "city": "tokyo"},
  {"name": "Angel Heart Harajuku", "cuisine": "Cotton candy + waffles", "lat": 35.6699752, "lng": 139.7072452, "folder": "Tabearuki sucre", "city": "tokyo"},
];

// ─── Insertion des spots ──────────────────────────────────────────────────────
const checkExists = db.prepare(
  'SELECT COUNT(*) as cnt FROM spots WHERE name = ? AND country_id = ?'
);

const insertSpot = db.prepare(`
  INSERT INTO spots (country_id, city_id, category_id, name, cuisine, lat, lng, is_custom)
  VALUES (?, ?, ?, ?, ?, ?, ?, 0)
`);

const seedSpots = db.transaction((spots, country) => {
  let inserted = 0, skipped = 0;
  for (const s of spots) {
    const categoryId = FOLDER_TO_CATEGORY[s.folder];
    if (!categoryId) {
      console.warn(`  ⚠ Catégorie inconnue: "${s.folder}" pour "${s.name}"`);
      skipped++;
      continue;
    }
    const exists = checkExists.get(s.name, country).cnt;
    if (exists > 0) { skipped++; continue; }
    insertSpot.run(country, s.city, categoryId, s.name, s.cuisine || null, s.lat, s.lng);
    inserted++;
  }
  return { inserted, skipped };
});

console.log('🌱 Seeding spots...');

const chinaResult = seedSpots(chinaSpots, 'china');
console.log(`✅ Chine: ${chinaResult.inserted} insérés, ${chinaResult.skipped} ignorés`);

const japanResult = seedSpots(japanSpots, 'japan');
console.log(`✅ Japon: ${japanResult.inserted} insérés, ${japanResult.skipped} ignorés`);

const total = db.prepare('SELECT COUNT(*) as cnt FROM spots').get().cnt;
console.log(`📊 Total en base: ${total} spots`);

db.close();
