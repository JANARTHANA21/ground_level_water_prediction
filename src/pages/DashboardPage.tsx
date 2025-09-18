import { useState, useEffect } from 'react';
import { BarChart3, TrendingDown, Droplets, MapPin, Calendar, Zap } from 'lucide-react';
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
      <TrendingDown className="w-5 h-5 text-emerald-600 rotate-180" />
    ) : (
      <TrendingDown className="w-5 h-5 text-red-500" />
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-700 bg-red-100 border-red-200';
      case 'warning': return 'text-amber-700 bg-amber-100 border-amber-200';
      case 'normal': return 'text-emerald-700 bg-emerald-100 border-emerald-200';
      default: return 'text-slate-700 bg-slate-100 border-slate-200';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-200 border-t-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl mb-6 shadow-lg">
            <BarChart3 className="text-white w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">
            Analytics Dashboard
          </h1>
          <p className="text-xl text-slate-600">
            Comprehensive groundwater insights for your region
          </p>
        </div>

        {/* Location Selector */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 mb-8 border border-slate-200/50 shadow-lg relative overflow-hidden">
          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-slate-100/60 to-transparent rounded-full -translate-y-10 translate-x-10"></div>
          
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Location Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">State</label>
                <select
                  value={userLocation.state}
                  onChange={(e) => handleLocationChange('state', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-slate-900 shadow-sm"
                >
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Karnataka">Karnataka</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">District</label>
                <select
                  value={userLocation.district}
                  onChange={(e) => handleLocationChange('district', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-slate-900 shadow-sm"
                >
                  <option value="Anakapalli">Anakapalli</option>
                  <option value="Alluri Sitharama Raju">Alluri Sitharama Raju</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Village</label>
                <input
                  type="text"
                  value={userLocation.village}
                  onChange={(e) => handleLocationChange('village', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-slate-900 shadow-sm"
                  placeholder="Enter village name"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Current Location Info */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 mb-8 shadow-2xl border border-slate-200/50 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-100/50 to-transparent rounded-full -translate-y-12 translate-x-12"></div>
          <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-cyan-100/50 to-transparent rounded-full translate-y-10 -translate-x-10"></div>
          
          <div className="relative z-10">
            <div className="flex items-center mb-6">
              <div className="p-2 bg-blue-100 rounded-xl mr-4">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                {userLocation.village}, {userLocation.district}, {userLocation.state}
              </h2>
            </div>
            {locationData && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center bg-blue-50/50 rounded-2xl p-4">
                  <div className="text-3xl font-bold mb-1 text-blue-900">{locationData.currentLevel}m</div>
                  <div className="text-slate-600 text-sm font-medium">Current Level</div>
                </div>
                <div className="text-center bg-emerald-50/50 rounded-2xl p-4">
                  <div className="text-3xl font-bold mb-1 text-emerald-900">{locationData.averageLevel}m</div>
                  <div className="text-slate-600 text-sm font-medium">Average Level</div>
                </div>
                <div className="text-center bg-amber-50/50 rounded-2xl p-4">
                  <div className="flex items-center justify-center mb-1">
                    {getTrendIcon(locationData.trend)}
                    <span className="ml-2 text-xl font-bold text-slate-900">
                      {locationData.trend === 'increasing' ? 'Rising' : 'Falling'}
                    </span>
                  </div>
                  <div className="text-slate-600 text-sm font-medium">Trend</div>
                </div>
                <div className="text-center bg-slate-50/50 rounded-2xl p-4">
                  <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold border ${getStatusColor(locationData.status)}`}>
                    {locationData.status.toUpperCase()}
                  </span>
                  <div className="text-slate-600 text-sm mt-2 font-medium">Status</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Statistics Cards */}
        {locationData && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Zap className="w-4 h-4 text-blue-500" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{locationData.currentLevel}m</div>
              <div className="text-slate-600 font-medium mb-1">Current Level</div>
              <div className="text-sm text-slate-500">
                vs {locationData.previousLevel}m last month
              </div>
            </div>
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <TrendingDown className="w-6 h-6 text-white rotate-180" />
                </div>
                <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{locationData.averageLevel}m</div>
              <div className="text-slate-600 font-medium mb-1">2-Year Average</div>
              <div className="text-sm text-slate-500">2020-2021 data</div>
            </div>
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                  <TrendingDown className="w-4 h-4 text-red-500 rotate-180" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{locationData.maxLevel}m</div>
              <div className="text-slate-600 font-medium mb-1">Maximum Level</div>
              <div className="text-sm text-slate-500">Recorded high</div>
            </div>
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <div className="w-8 h-8 bg-cyan-50 rounded-lg flex items-center justify-center">
                  <TrendingDown className="w-4 h-4 text-cyan-500" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{locationData.minLevel}m</div>
              <div className="text-slate-600 font-medium mb-1">Minimum Level</div>
              <div className="text-sm text-slate-500">Recorded low</div>
            </div>
          </div>
        )}

        {/* Historical Data Visualization */}
        {historicalData.length > 0 && (
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 mb-8 border border-slate-200/50 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/40 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-8">
                <div className="p-2 bg-blue-100 rounded-xl mr-4">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Historical Trends (2020-2021)
                </h2>
              </div>
              <DataVisualization data={historicalData} language={language} />
            </div>
          </div>
        )}

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mr-3">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Seasonal Patterns</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Groundwater levels show distinct seasonal variations, with lowest levels during summer months (April-May) and recovery during monsoon season (June-September).
            </p>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mr-3">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Rainfall Impact</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Strong correlation observed between monsoon rainfall patterns and groundwater recharge rates in this region, indicating healthy aquifer responsiveness.
            </p>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center mr-3">
                <TrendingDown className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Long-term Outlook</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Slight declining trend observed over the 2-year monitoring period, suggesting the need for enhanced conservation and sustainable usage practices.
            </p>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-3">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Recommendations</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Implement rainwater harvesting systems, monitor usage during dry seasons, and establish community-based groundwater management protocols.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
