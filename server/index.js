import express from 'express';
import cors from 'cors';
import GroundwaterService from './services/groundwaterService.js';

const app = express();
const PORT = 3001;

// Initialize services
const groundwaterService = new GroundwaterService();

// Middleware
app.use(cors());
app.use(express.json());

// Initialize services on startup
let initializationPromise = null;

async function initializeServices() {
  if (!initializationPromise) {
    initializationPromise = groundwaterService.initialize();
  }
  return initializationPromise;
}

// Routes

// Get location options for dropdowns
app.get('/api/locations', async (req, res) => {
  try {
    await initializeServices();
    const { type, state, district } = req.query;
    
    if (type === 'states') {
      const states = await groundwaterService.getStatesOnly();
      res.json(states);
    } else if (type === 'districts' && state) {
      const districts = await groundwaterService.getDistrictsForState(state);
      res.json(districts);
    } else if (type === 'villages' && state && district) {
      const villages = await groundwaterService.getVillagesForDistrict(state, district);
      res.json(villages);
    } else {
      res.status(400).json({ error: 'Invalid parameters. Use type=states, districts, or villages with appropriate filters.' });
    }
  } catch (error) {
    console.error('Locations error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all location options (hierarchical)
app.get('/api/locations/all', async (req, res) => {
  try {
    await initializeServices();
    const locationOptions = await groundwaterService.getLocationOptions();
    res.json(locationOptions);
  } catch (error) {
    console.error('All locations error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Predict groundwater level
app.post('/api/predict', async (req, res) => {
  try {
    await initializeServices();
    const { state, district, village } = req.body;
    
    if (!state || !district || !village) {
      return res.status(400).json({ error: 'Missing required fields: state, district, village' });
    }
    
    console.log(`Predicting for: ${village}, ${district}, ${state}`);
    
    // Simulate processing time for better UX
    setTimeout(async () => {
      try {
        const result = await groundwaterService.predictWaterLevel(state, district, village);
        res.json(result);
      } catch (predictionError) {
        console.error('Prediction error:', predictionError);
        res.status(404).json({ error: predictionError.message });
      }
    }, 2000);
    
  } catch (error) {
    console.error('Request error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get location metadata
app.get('/api/location-metadata', async (req, res) => {
  try {
    await initializeServices();
    const { state, district, village } = req.query;
    
    if (!state || !district || !village) {
      return res.status(400).json({ error: 'Missing required query parameters: state, district, village' });
    }
    
    const metadata = await groundwaterService.getLocationMetadata(state, district, village);
    res.json(metadata);
  } catch (error) {
    console.error('Metadata error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all stations data
app.get('/api/stations', async (req, res) => {
  try {
    await initializeServices();
    const stations = await groundwaterService.getStationData();
    res.json(stations);
  } catch (error) {
    console.error('Stations error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', async (req, res) => {
  try {
    const isInitialized = groundwaterService.initialized;
    res.json({ 
      status: 'OK', 
      timestamp: new Date().toISOString(),
      initialized: isInitialized
    });
  } catch (error) {
    res.status(500).json({ 
      status: 'ERROR', 
      timestamp: new Date().toISOString(),
      error: error.message 
    });
  }
});

// Initialize and start server
async function startServer() {
  try {
    console.log('Starting Ground Water Level Tracker API Server...');
    console.log('Initializing data services...');
    
    // Initialize services in background
    initializeServices().catch(error => {
      console.error('Service initialization failed:', error);
    });
    
    const server = app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
      console.log(`📍 Locations API: http://localhost:${PORT}/api/locations?type=states`);
      console.log(`🔮 Prediction API: http://localhost:${PORT}/api/predict`);
      console.log(`📊 Stations API: http://localhost:${PORT}/api/stations`);
      console.log('');
      console.log('🔄 Data services are initializing in the background...');
      
      // Add keepalive logging
      setInterval(() => {
        console.log(`[${new Date().toISOString()}] Server is running and listening on port ${PORT}`);
      }, 30000); // Log every 30 seconds
    });

    // Handle graceful shutdown
    process.on('SIGINT', () => {
      console.log('\nReceived SIGINT. Graceful shutdown...');
      server.close(() => {
        console.log('Server closed.');
        process.exit(0);
      });
    });

    process.on('uncaughtException', (error) => {
      console.error('Uncaught Exception:', error);
    });

    process.on('unhandledRejection', (reason, promise) => {
      console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    });

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

export default app;
