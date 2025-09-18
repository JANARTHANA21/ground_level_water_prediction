import DataProcessor from './dataProcessor.js';

class MLPredictor {
  constructor() {
    this.dataProcessor = new DataProcessor();
    this.models = {
      linearRegression: this.createLinearRegressionModel(),
      seasonalDecomposition: this.createSeasonalModel()
    };
  }

  async initialize() {
    await this.dataProcessor.initialize();
  }

  createLinearRegressionModel() {
    return {
      predict: (historicalLevels) => {
        if (historicalLevels.length < 2) return historicalLevels[0] || 3.0;
        
        // Simple linear regression
        const n = historicalLevels.length;
        const x = Array.from({length: n}, (_, i) => i);
        const y = historicalLevels;
        
        const sumX = x.reduce((a, b) => a + b, 0);
        const sumY = y.reduce((a, b) => a + b, 0);
        const sumXY = x.map((xi, i) => xi * y[i]).reduce((a, b) => a + b, 0);
        const sumXX = x.map(xi => xi * xi).reduce((a, b) => a + b, 0);
        
        const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
        const intercept = (sumY - slope * sumX) / n;
        
        // Predict next value
        return slope * n + intercept;
      }
    };
  }

  createSeasonalModel() {
    return {
      predict: (historicalData, targetMonth) => {
        if (historicalData.length === 0) return 3.0;
        
        // Group data by season/month
        const seasonalAverages = {};
        const monthData = {};
        
        historicalData.forEach(record => {
          const month = this.extractMonth(record.date);
          const season = record.season || this.determineSeason(month);
          
          if (!seasonalAverages[season]) seasonalAverages[season] = [];
          if (!monthData[month]) monthData[month] = [];
          
          seasonalAverages[season].push(record.level);
          monthData[month].push(record.level);
        });
        
        // Calculate seasonal trends
        const trends = {};
        Object.keys(seasonalAverages).forEach(season => {
          const levels = seasonalAverages[season];
          trends[season] = levels.reduce((a, b) => a + b, 0) / levels.length;
        });
        
        return trends;
      }
    };
  }

  extractMonth(dateStr) {
    // Extract month from "Jan 2023" format
    return dateStr.split(' ')[0];
  }

  determineSeason(month) {
    const preMonthsoon = ['Mar', 'Apr', 'May', 'Jun'];
    const monsoon = ['Jul', 'Aug', 'Sep'];
    const postMonsoon = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
    
    if (preMonthsoon.includes(month)) return 'Pre-Monsoon';
    if (monsoon.includes(month)) return 'Monsoon';
    return 'Post-Monsoon';
  }

  async predictGroundwaterLevel(state, district, village) {
    // Get location statistics
    const stats = this.dataProcessor.getLocationStatistics(state, district, village);
    if (!stats) {
      throw new Error(`No data found for ${village}, ${district}, ${state}`);
    }

    // Get historical data
    const historicalData = this.dataProcessor.generateHistoricalData(state, district, village);
    const allRecords = this.dataProcessor.getAllRecordsForLocation(state, district, village);
    
    // Extract water levels for prediction
    const historicalLevels = allRecords.map(r => r.waterLevel);
    
    // Run multiple prediction models
    const predictions = {
      linear: this.models.linearRegression.predict(historicalLevels),
      seasonal: this.models.seasonalDecomposition.predict(historicalData, new Date().getMonth()),
      average: stats.averageLevel
    };
    
    // Ensemble prediction (weighted average)
    const weights = {
      linear: 0.3,
      seasonal: 0.4,
      average: 0.3
    };
    
    let ensemblePrediction = 0;
    if (typeof predictions.seasonal === 'object') {
      // Use current season prediction
      const currentSeason = this.determineSeason(this.getCurrentMonth());
      predictions.seasonal = predictions.seasonal[currentSeason] || stats.averageLevel;
    }
    
    ensemblePrediction = 
      predictions.linear * weights.linear +
      predictions.seasonal * weights.seasonal +
      predictions.average * weights.average;
    
    // Calculate prediction confidence based on data quality
    const confidence = this.calculateConfidence(stats, historicalLevels);
    
    // Determine trend
    const trend = this.calculateTrend(historicalLevels, historicalData);
    
    return {
      prediction: {
        location: { state, district, village },
        averageLevel: parseFloat(ensemblePrediction.toFixed(2)),
        confidence: parseFloat(confidence.toFixed(3)),
        trend: trend,
        yearRange: '2022-2024',
        modelDetails: {
          linearPrediction: parseFloat(predictions.linear.toFixed(2)),
          seasonalPrediction: parseFloat(predictions.seasonal.toFixed(2)),
          historicalAverage: parseFloat(predictions.average.toFixed(2)),
          dataPoints: allRecords.length
        }
      },
      historicalData: historicalData,
      locationStats: stats
    };
  }

  getCurrentMonth() {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                   'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[new Date().getMonth()];
  }

  calculateConfidence(stats, historicalLevels) {
    // Base confidence on amount of data and variance
    const dataQuality = Math.min(1.0, stats.totalRecords / 50);
    
    // Calculate variance
    const mean = historicalLevels.reduce((a, b) => a + b, 0) / historicalLevels.length;
    const variance = historicalLevels.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / historicalLevels.length;
    const stabilityFactor = Math.max(0.3, 1.0 - (variance / 10)); // Lower variance = higher confidence
    
    return Math.min(0.95, 0.4 + (dataQuality * 0.4) + (stabilityFactor * 0.2));
  }

  calculateTrend(historicalLevels, historicalData) {
    if (historicalLevels.length < 4) return 'stable';
    
    // Calculate trend using recent data
    const recentCount = Math.min(12, Math.floor(historicalLevels.length / 2));
    const recent = historicalLevels.slice(-recentCount);
    const older = historicalLevels.slice(0, recentCount);
    
    const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
    const olderAvg = older.reduce((a, b) => a + b, 0) / older.length;
    
    const difference = recentAvg - olderAvg;
    
    if (difference > 0.5) return 'increasing';
    if (difference < -0.5) return 'decreasing';
    return 'stable';
  }

  // Location data methods
  async getStates() {
    return this.dataProcessor.getStates();
  }

  async getDistricts(state) {
    return this.dataProcessor.getDistricts(state);
  }

  async getVillages(state, district) {
    return this.dataProcessor.getVillages(state, district);
  }

  async getAllLocations() {
    const states = await this.getStates();
    const locationTree = {};
    
    for (const state of states) {
      locationTree[state.name] = {};
      const districts = await this.getDistricts(state.name);
      
      for (const district of districts) {
        locationTree[state.name][district.name] = {};
        const villages = await this.getVillages(state.name, district.name);
        
        locationTree[state.name][district.name] = villages.map(v => v.name);
      }
    }
    
    return locationTree;
  }

  async getLocationMetadata(state, district, village) {
    const villageData = this.dataProcessor.getVillageData(state, district, village);
    const stats = this.dataProcessor.getLocationStatistics(state, district, village);
    
    return {
      coordinates: villageData?.coordinates,
      statistics: stats,
      recordCount: villageData?.records.length || 0
    };
  }
}

export default MLPredictor;