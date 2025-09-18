import MLPredictor from './mlPredictor.js';

class GroundwaterService {
  constructor() {
    this.mlPredictor = new MLPredictor();
    this.initialized = false;
  }

  async initialize() {
    if (this.initialized) return;
    
    console.log('Initializing Groundwater Service...');
    await this.mlPredictor.initialize();
    this.initialized = true;
    console.log('Groundwater Service initialized successfully');
  }

  async getLocationOptions() {
    await this.ensureInitialized();
    
    const states = await this.mlPredictor.getStates();
    const locationOptions = {};
    
    for (const state of states) {
      locationOptions[state.name] = {};
      
      for (const districtName of state.districts) {
        const villages = await this.mlPredictor.getVillages(state.name, districtName);
        locationOptions[state.name][districtName] = villages.map(v => ({
          name: v.name,
          coordinates: v.coordinates,
          recordCount: v.recordCount
        }));
      }
    }
    
    return locationOptions;
  }

  async getStatesOnly() {
    await this.ensureInitialized();
    const states = await this.mlPredictor.getStates();
    return states.map(s => s.name).sort();
  }

  async getDistrictsForState(state) {
    await this.ensureInitialized();
    const districts = await this.mlPredictor.getDistricts(state);
    return districts.map(d => d.name).sort();
  }

  async getVillagesForDistrict(state, district) {
    await this.ensureInitialized();
    const villages = await this.mlPredictor.getVillages(state, district);
    return villages.map(v => ({
      name: v.name,
      coordinates: v.coordinates,
      recordCount: v.recordCount
    })).sort((a, b) => a.name.localeCompare(b.name));
  }

  async predictWaterLevel(state, district, village) {
    await this.ensureInitialized();
    
    try {
      const result = await this.mlPredictor.predictGroundwaterLevel(state, district, village);
      return result;
    } catch (error) {
      throw new Error(`Prediction failed: ${error.message}`);
    }
  }

  async getLocationMetadata(state, district, village) {
    await this.ensureInitialized();
    return await this.mlPredictor.getLocationMetadata(state, district, village);
  }

  async getStationData() {
    await this.ensureInitialized();
    
    const states = await this.mlPredictor.getStates();
    const stations = [];
    let stationId = 1;
    
    for (const state of states.slice(0, 3)) { // Limit to first 3 states for performance
      for (const districtName of state.districts.slice(0, 5)) { // Limit districts
        const villages = await this.mlPredictor.getVillages(state.name, districtName);
        
        for (const village of villages.slice(0, 10)) { // Limit villages
          const metadata = await this.getLocationMetadata(state.name, districtName, village.name);
          
          if (metadata.coordinates && metadata.statistics) {
            stations.push({
              id: `DWLR${String(stationId).padStart(3, '0')}`,
              name: `${village.name} Station`,
              state: state.name,
              district: districtName,
              village: village.name,
              latitude: metadata.coordinates.latitude,
              longitude: metadata.coordinates.longitude,
              currentLevel: metadata.statistics.averageLevel,
              status: Math.random() > 0.15 ? 'active' : 'inactive',
              lastUpdated: '2024-01-01',
              recordCount: metadata.recordCount
            });
            stationId++;
          }
        }
      }
    }
    
    return stations;
  }

  async ensureInitialized() {
    if (!this.initialized) {
      await this.initialize();
    }
  }
}

export default GroundwaterService;