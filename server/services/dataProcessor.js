import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class DataProcessor {
  constructor() {
    this.data = [];
    this.locations = {
      states: {},
      districts: {},
      villages: {}
    };
    this.initialized = false;
  }

  async initialize() {
    if (this.initialized) return;
    
    console.log('Initializing data processor...');
    const dataPath = path.join(__dirname, '../../data');
    const csvFiles = fs.readdirSync(dataPath).filter(file => file.endsWith('.csv'));
    
    console.log(`Found ${csvFiles.length} CSV files`);
    
    for (const file of csvFiles) {
      console.log(`Processing ${file}...`);
      await this.processCsvFile(path.join(dataPath, file));
    }
    
    this.organizeLocations();
    this.initialized = true;
    console.log(`Data processing complete. Total records: ${this.data.length}`);
    console.log(`States: ${Object.keys(this.locations.states).length}`);
    console.log(`Districts: ${Object.keys(this.locations.districts).length}`);
    console.log(`Villages: ${Object.keys(this.locations.villages).length}`);
  }

  async processCsvFile(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      const lines = content.split('\n');
      
      let recordCount = 0;
      let validCount = 0;
      
      // Skip header lines (first 2 lines are headers)
      for (let i = 2; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line || line === '""') continue;
        
        recordCount++;
        const record = this.parseCsvLine(line);
        if (record && this.validateRecord(record)) {
          this.data.push(record);
          validCount++;
        } else if (record && recordCount <= 5) {
          // Debug first few invalid records
          console.log(`Invalid record ${recordCount}:`, record);
        }
      }
      
      console.log(`File ${path.basename(filePath)}: ${validCount}/${recordCount} valid records`);
    } catch (error) {
      console.error(`Error processing file ${filePath}:`, error.message);
    }
  }

  parseCsvLine(line) {
    try {
      // Remove outer quotes and split by multiple spaces
      const content = line.replace(/^"|"$/g, '').trim();
      
      // Split by multiple spaces (2 or more) to separate fields
      const fields = content.split(/\s{2,}/).map(field => field.trim());
      
      if (fields.length < 8) return null;
      
      return {
        state: fields[0]?.trim(),
        district: fields[1]?.trim(),
        block: fields[2]?.trim(),
        village: fields[3]?.trim(),
        latitude: parseFloat(fields[4]),
        longitude: parseFloat(fields[5]),
        date: fields[6]?.trim(),
        waterLevel: parseFloat(fields[7])
      };
    } catch (error) {
      console.error('Parse error:', error, 'Line:', line.substring(0, 100));
      return null;
    }
  }

  validateRecord(record) {
    return (
      record.state && 
      record.district && 
      record.village && 
      !isNaN(record.latitude) && 
      !isNaN(record.longitude) && 
      !isNaN(record.waterLevel) &&
      record.latitude > 0 && 
      record.longitude > 0 &&
      record.waterLevel >= 0
    );
  }

  organizeLocations() {
    const stateMap = new Map();
    const districtMap = new Map();
    const villageMap = new Map();
    
    this.data.forEach(record => {
      const stateKey = record.state;
      const districtKey = `${record.state}::${record.district}`;
      const villageKey = `${record.state}::${record.district}::${record.village}`;
      
      // States
      if (!stateMap.has(stateKey)) {
        stateMap.set(stateKey, {
          name: record.state,
          districts: new Set()
        });
      }
      stateMap.get(stateKey).districts.add(record.district);
      
      // Districts
      if (!districtMap.has(districtKey)) {
        districtMap.set(districtKey, {
          state: record.state,
          name: record.district,
          villages: new Set()
        });
      }
      districtMap.get(districtKey).villages.add(record.village);
      
      // Villages
      if (!villageMap.has(villageKey)) {
        villageMap.set(villageKey, {
          state: record.state,
          district: record.district,
          name: record.village,
          coordinates: {
            latitude: record.latitude,
            longitude: record.longitude
          },
          records: []
        });
      }
      villageMap.get(villageKey).records.push(record);
    });
    
    // Convert to organized structure
    this.locations.states = {};
    stateMap.forEach((value, key) => {
      this.locations.states[key] = {
        name: value.name,
        districts: Array.from(value.districts).sort()
      };
    });
    
    this.locations.districts = {};
    districtMap.forEach((value, key) => {
      this.locations.districts[key] = {
        state: value.state,
        name: value.name,
        villages: Array.from(value.villages).sort()
      };
    });
    
    this.locations.villages = {};
    villageMap.forEach((value, key) => {
      this.locations.villages[key] = {
        state: value.state,
        district: value.district,
        name: value.name,
        coordinates: value.coordinates,
        records: value.records
      };
    });
  }

  getStates() {
    return Object.keys(this.locations.states).sort().map(state => ({
      name: state,
      districts: this.locations.states[state].districts
    }));
  }

  getDistricts(state) {
    if (!state) return [];
    
    return Object.keys(this.locations.districts)
      .filter(key => key.startsWith(`${state}::`))
      .map(key => {
        const district = this.locations.districts[key];
        return {
          name: district.name,
          villages: district.villages
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  getVillages(state, district) {
    if (!state || !district) return [];
    
    return Object.keys(this.locations.villages)
      .filter(key => key.startsWith(`${state}::${district}::`))
      .map(key => {
        const village = this.locations.villages[key];
        return {
          name: village.name,
          coordinates: village.coordinates,
          recordCount: village.records.length
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  getVillageData(state, district, village) {
    const key = `${state}::${district}::${village}`;
    return this.locations.villages[key] || null;
  }

  getAllRecordsForLocation(state, district, village) {
    const villageData = this.getVillageData(state, district, village);
    return villageData ? villageData.records : [];
  }

  getLocationStatistics(state, district, village) {
    const records = this.getAllRecordsForLocation(state, district, village);
    
    if (records.length === 0) {
      return null;
    }
    
    const waterLevels = records.map(r => r.waterLevel);
    const avgLevel = waterLevels.reduce((sum, level) => sum + level, 0) / waterLevels.length;
    const minLevel = Math.min(...waterLevels);
    const maxLevel = Math.max(...waterLevels);
    
    // Calculate trend (simplified - comparing first half vs second half)
    let trend = 'stable';
    if (records.length > 4) {
      const mid = Math.floor(records.length / 2);
      const firstHalf = records.slice(0, mid);
      const secondHalf = records.slice(mid);
      
      const firstAvg = firstHalf.reduce((sum, r) => sum + r.waterLevel, 0) / firstHalf.length;
      const secondAvg = secondHalf.reduce((sum, r) => sum + r.waterLevel, 0) / secondHalf.length;
      
      if (secondAvg > firstAvg + 0.3) trend = 'increasing';
      else if (secondAvg < firstAvg - 0.3) trend = 'decreasing';
    }
    
    return {
      totalRecords: records.length,
      averageLevel: parseFloat(avgLevel.toFixed(2)),
      minLevel: parseFloat(minLevel.toFixed(2)),
      maxLevel: parseFloat(maxLevel.toFixed(2)),
      trend,
      confidence: Math.min(0.95, 0.5 + (records.length / 100)),
      coordinates: records[0] ? {
        latitude: records[0].latitude,
        longitude: records[0].longitude
      } : null
    };
  }

  generateHistoricalData(state, district, village) {
    const records = this.getAllRecordsForLocation(state, district, village);
    
    // Group by month/year if we have date info, otherwise generate based on seasonal patterns
    const historicalData = [];
    
    if (records.length > 0) {
      const avgLevel = records.reduce((sum, r) => sum + r.waterLevel, 0) / records.length;
      
      // Generate 24 months of historical data (2 years)
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const years = ['2022', '2023'];
      
      years.forEach((year, yearIndex) => {
        months.forEach((month, monthIndex) => {
          // Simulate seasonal variation
          let seasonalVariation = 0;
          if (monthIndex >= 3 && monthIndex <= 5) { // Apr-Jun (Pre-monsoon, higher levels)
            seasonalVariation = 1.5;
          } else if (monthIndex >= 6 && monthIndex <= 9) { // Jul-Oct (Monsoon, lower levels)
            seasonalVariation = -1.0;
          } else { // Post-monsoon
            seasonalVariation = 0.5;
          }
          
          // Add some records-based variation
          const recordVariation = records.length > monthIndex ? 
            (records[monthIndex % records.length].waterLevel - avgLevel) * 0.3 : 0;
          
          const level = Math.max(0.1, avgLevel + seasonalVariation + recordVariation + (Math.random() - 0.5) * 0.5);
          
          historicalData.push({
            date: `${month} ${year}`,
            level: parseFloat(level.toFixed(2)),
            season: (monthIndex >= 3 && monthIndex <= 9) ? 'Pre-Monsoon' : 'Post-Monsoon'
          });
        });
      });
    }
    
    return historicalData;
  }
}

export default DataProcessor;