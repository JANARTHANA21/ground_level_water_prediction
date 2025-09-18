export interface PredictionResult {
  averageLevel: number;
  confidence: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  yearRange: string;
  location: {
    village: string;
    district: string;
    state: string;
  };
}

export interface HistoricalDataPoint {
  year: number;
  level: number;
  season?: string;
}

export interface LocationData {
  state: string;
  district: string;
  village: string;
}
