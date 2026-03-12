import express from 'express';
import cors from 'cors';
import spotsRouter from './routes/spots.js';
import countriesRouter from './routes/countries.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/spots', spotsRouter);
app.use('/api/countries', countriesRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📍 API endpoints:`);
  console.log(`   GET  /api/countries`);
  console.log(`   GET  /api/countries/:id`);
  console.log(`   GET  /api/spots`);
  console.log(`   GET  /api/spots/:id`);
  console.log(`   POST /api/spots`);
  console.log(`   POST /api/spots/batch`);
  console.log(`   PUT  /api/spots/:id`);
  console.log(`   DELETE /api/spots/:id`);
});
