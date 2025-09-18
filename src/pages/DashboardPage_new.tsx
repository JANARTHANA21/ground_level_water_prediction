import { useState, useEffect } from 'react';
import { BarChart3, TrendingDown, Droplets, MapPin, Calendar } from 'lucide-react';
import DataVisualization from '../components/DataVisualization';

interface LocationData {
  currentLevel: number;
  previousLevel: number;
  trend: string;
  lastUpdated: string;
  status: string;
  averageLevel: number;
  minLevel: number;
  maxLevel: number;
}

interface HistoricalDataPoint {
  date: string;
  level: number;
  season: string;
}

const DashboardPage = () => {
  const [userLocation, setUserLocation] = useState({
    state: 'Andhra Pradesh',
    district: 'Anakapalli',
    village: 'Anakapalli'
  });
  const [locationData, setLocationData] = useState<LocationData | null>(null);
  const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [language] = useState<'en' | 'hi'>('en');

  const mockHistoricalData = [
    { year: '2020', month: 'Jan', waterLevel: 2.9, rainfall: 45 },
    { year: '2020', month: 'Feb', waterLevel: 3.2, rainfall: 38 },
    { year: '2020', month: 'Mar', waterLevel: 3.8, rainfall: 25 },
    { year: '2020', month: 'Apr', waterLevel: 4.2, rainfall: 15 },
    { year: '2020', month: 'May', waterLevel: 4.8, rainfall: 8 },
    { year: '2020', month: 'Jun', waterLevel: 3.5, rainfall: 85 },
    { year: '2020', month: 'Jul', waterLevel: 2.1, rainfall: 120 },
    { year: '2020', month: 'Aug', waterLevel: 1.8, rainfall: 95 },
    { year: '2020', month: 'Sep', waterLevel: 2.2, rainfall: 75 },
    { year: '2020', month: 'Oct', waterLevel: 2.8, rainfall: 65 },
    { year: '2020', month: 'Nov', waterLevel: 3.1, rainfall: 45 },
    { year: '2020', month: 'Dec', waterLevel: 2.9, rainfall: 35 },
    { year: '2021', month: 'Jan', waterLevel: 3.1, rainfall: 42 },
    { year: '2021', month: 'Feb', waterLevel: 3.4, rainfall: 35 },
    { year: '2021', month: 'Mar', waterLevel: 4.0, rainfall: 28 },
    { year: '2021', month: 'Apr', waterLevel: 4.5, rainfall: 18 },
    { year: '2021', month: 'May', waterLevel: 5.1, rainfall: 12 },
    { year: '2021', month: 'Jun', waterLevel: 3.8, rainfall: 78 },
    { year: '2021', month: 'Jul', waterLevel: 2.3, rainfall: 115 },
    { year: '2021', month: 'Aug', waterLevel: 2.0, rainfall: 88 },
    { year: '2021', month: 'Sep', waterLevel: 2.5, rainfall: 72 },
    { year: '2021', month: 'Oct', waterLevel: 3.0, rainfall: 58 },
    { year: '2021', month: 'Nov', waterLevel: 3.3, rainfall: 40 },
    { year: '2021', month: 'Dec', waterLevel: 3.1, rainfall: 32 },
  ];

  useEffect(() => {
    fetchLocationData();
  }, [userLocation]);

  const fetchLocationData = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setLocationData({
        currentLevel: 2.9,
        previousLevel: 3.1,
        trend: 'decreasing',
        lastUpdated: '2024-01-01',
        status: 'normal',
        averageLevel: 3.2,
        minLevel: 1.8,
        maxLevel: 5.1
      });
      
      setHistoricalData(mockHistoricalData.map(d => ({
        date: `${d.month} ${d.year}`,
        level: d.waterLevel,
        season: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'].includes(d.month) ? 'Pre-Monsoon' : 'Post-Monsoon'
      })));
    } catch (error) {
      console.error('Error fetching location data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocationChange = (field: string, value: string) => {
    setUserLocation(prev => ({ ...prev, [field]: value }));
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'increasing' ? (
      <TrendingDown className="w-5 h-5 text-red-500 rotate-180" />
    ) : (
      <TrendingDown className="w-5 h-5 text-red-500" />
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'normal': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex justify-center items-center mb-4">
          <BarChart3 className="w-12 h-12 text-blue-500 mr-3" />
          <h1 className="text-4xl font-bold text-gray-800">Dashboard</h1>
        </div>
        <p className="text-lg text-gray-600">
          Detailed groundwater analysis for your selected location
        </p>
      </div>

      {/* Location Selector */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Select Location</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            value={userLocation.state}
            onChange={(e) => handleLocationChange('state', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Andhra Pradesh">Andhra Pradesh</option>
            <option value="Karnataka">Karnataka</option>
          </select>
          <select
            value={userLocation.district}
            onChange={(e) => handleLocationChange('district', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Anakapalli">Anakapalli</option>
            <option value="Alluri Sitharama Raju">Alluri Sitharama Raju</option>
          </select>
          <input
            type="text"
            value={userLocation.village}
            onChange={(e) => handleLocationChange('village', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter village name"
          />
        </div>
      </div>

      {/* Current Location Info */}
      <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-lg shadow-lg p-6 mb-8 text-white">
        <div className="flex items-center mb-4">
          <MapPin className="w-6 h-6 mr-2" />
          <h2 className="text-2xl font-semibold">
            {userLocation.village}, {userLocation.district}, {userLocation.state}
          </h2>
        </div>
        {locationData && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold">{locationData.currentLevel}m</div>
              <div className="text-blue-100">Current Level</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{locationData.averageLevel}m</div>
              <div className="text-blue-100">Average Level</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center">
                {getTrendIcon(locationData.trend)}
                <span className="ml-2 text-lg font-semibold">
                  {locationData.trend === 'increasing' ? 'Rising' : 'Falling'}
                </span>
              </div>
              <div className="text-blue-100">Trend</div>
            </div>
            <div className="text-center">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(locationData.status)}`}>
                {locationData.status.toUpperCase()}
              </span>
              <div className="text-blue-100 mt-1">Status</div>
            </div>
          </div>
        )}
      </div>

      {/* Statistics Cards */}
      {locationData && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <Droplets className="w-10 h-10 text-blue-500 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-800">{locationData.currentLevel}m</div>
            <div className="text-gray-600">Current Level</div>
            <div className="text-sm text-gray-500 mt-1">
              vs {locationData.previousLevel}m last month
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <TrendingDown className="w-10 h-10 text-green-500 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-800">{locationData.averageLevel}m</div>
            <div className="text-gray-600">2-Year Average</div>
            <div className="text-sm text-gray-500 mt-1">2020-2021 data</div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <Droplets className="w-10 h-10 text-red-500 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-800">{locationData.maxLevel}m</div>
            <div className="text-gray-600">Maximum Level</div>
            <div className="text-sm text-gray-500 mt-1">Recorded high</div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <Droplets className="w-10 h-10 text-cyan-500 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-800">{locationData.minLevel}m</div>
            <div className="text-gray-600">Minimum Level</div>
            <div className="text-sm text-gray-500 mt-1">Recorded low</div>
          </div>
        </div>
      )}

      {/* Historical Data Visualization */}
      {historicalData.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center mb-6">
            <Calendar className="w-6 h-6 text-blue-500 mr-2" />
            <h2 className="text-2xl font-semibold text-gray-800">
              Historical Groundwater Trends (2020-2021)
            </h2>
          </div>
          <DataVisualization data={historicalData} language={language} />
        </div>
      )}

      {/* Additional Insights */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Key Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">Seasonal Pattern</h3>
            <p className="text-gray-700">
              Groundwater levels typically decrease during summer months (April-May) and rise during monsoon season (June-September).
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Rainfall Correlation</h3>
            <p className="text-gray-700">
              Strong correlation observed between monsoon rainfall and groundwater recharge in this region.
            </p>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Long-term Trend</h3>
            <p className="text-gray-700">
              Slight declining trend observed over the 2-year period, indicating need for conservation measures.
            </p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h3 className="text-lg font-semibold text-purple-800 mb-2">Recommendations</h3>
            <p className="text-gray-700">
              Implement rainwater harvesting and monitor usage during dry seasons to maintain sustainable levels.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
