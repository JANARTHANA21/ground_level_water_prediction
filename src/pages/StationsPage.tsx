import { useState, useEffect } from 'react';
import { MapPin, Activity, Droplets, Search } from 'lucide-react';

interface Station {
  id: string;
  name: string;
  state: string;
  district: string;
  village: string;
  latitude: number;
  longitude: number;
  currentLevel: number;
  status: 'active' | 'inactive';
  lastUpdated: string;
}

const StationsPage = () => {
  const [stations, setStations] = useState<Station[]>([]);
  const [filteredStations, setFilteredStations] = useState<Station[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch stations data
    const fetchStations = async () => {
      setIsLoading(true);
      try {
        // For demo purposes, we'll create mock data
        const mockStations: Station[] = [
          {
            id: 'DWLR001',
            name: 'Addateegala Station',
            state: 'Andhra Pradesh',
            district: 'Alluri Sitharama Raju',
            village: 'Addateegala',
            latitude: 17.46330,
            longitude: 82.02710,
            currentLevel: 9.0,
            status: 'active',
            lastUpdated: '2024-01-01'
          },
          {
            id: 'DWLR002',
            name: 'Anakapalli Station',
            state: 'Andhra Pradesh',
            district: 'Anakapalli',
            village: 'Anakapalli',
            latitude: 17.68095,
            longitude: 82.98170,
            currentLevel: 2.9,
            status: 'active',
            lastUpdated: '2024-01-01'
          },
          {
            id: 'DWLR003',
            name: 'Bagalkot Station',
            state: 'Karnataka',
            district: 'Bagalkote',
            village: 'Yadahalli',
            latitude: 16.21780,
            longitude: 75.60940,
            currentLevel: 8.3,
            status: 'active',
            lastUpdated: '2024-01-01'
          },
          {
            id: 'DWLR004',
            name: 'Bilagi Station',
            state: 'Karnataka',
            district: 'Bagalkote',
            village: 'Badagandi',
            latitude: 16.35000,
            longitude: 75.64170,
            currentLevel: 2.5,
            status: 'active',
            lastUpdated: '2024-01-01'
          },
          {
            id: 'DWLR005',
            name: 'Araku Station',
            state: 'Andhra Pradesh',
            district: 'Alluri Sitharama Raju',
            village: 'Araku',
            latitude: 18.32070,
            longitude: 82.88140,
            currentLevel: 5.1,
            status: 'inactive',
            lastUpdated: '2023-12-28'
          }
        ];
        
        setStations(mockStations);
        setFilteredStations(mockStations);
      } catch (error) {
        console.error('Error fetching stations:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStations();
  }, []);

  useEffect(() => {
    let filtered = stations;

    if (searchTerm) {
      filtered = filtered.filter(station =>
        station.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        station.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
        station.district.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedState) {
      filtered = filtered.filter(station => station.state === selectedState);
    }

    setFilteredStations(filtered);
  }, [searchTerm, selectedState, stations]);

  const states = [...new Set(stations.map(station => station.state))];

  const getStatusColor = (status: string) => {
    return status === 'active' 
      ? 'text-emerald-700 bg-emerald-100 border-emerald-200' 
      : 'text-red-700 bg-red-100 border-red-200';
  };

  const getLevelColor = (level: number) => {
    if (level < 3) return 'text-emerald-600';
    if (level < 6) return 'text-amber-600';
    return 'text-red-600';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-200 border-t-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading station data...</p>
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
            <Activity className="text-white w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">
            DWLR Stations
          </h1>
          <p className="text-xl text-slate-600">
            Real-time groundwater monitoring network across India
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 text-center border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">{stations.length}</div>
            <div className="text-slate-600 font-medium">Total Stations</div>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 text-center border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">
              {stations.filter(s => s.status === 'active').length}
            </div>
            <div className="text-slate-600 font-medium">Active Stations</div>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 text-center border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">
              {(stations.reduce((sum, s) => sum + s.currentLevel, 0) / stations.length).toFixed(1)}m
            </div>
            <div className="text-slate-600 font-medium">Avg. Water Level</div>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 text-center border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">{states.length}</div>
            <div className="text-slate-600 font-medium">States Covered</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 mb-8 border border-slate-200/50 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-slate-100/60 to-transparent rounded-full -translate-y-10 translate-x-10"></div>
          <div className="relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search stations, villages, or districts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-slate-900 shadow-sm"
                />
              </div>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full px-4 py-4 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-slate-900 shadow-sm"
              >
                <option value="">All States</option>
                {states.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Stations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStations.map(station => (
            <div key={station.id} className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {station.name}
                  </h3>
                  <p className="text-sm text-slate-500 font-mono">{station.id}</p>
                </div>
                <span className={`px-3 py-1 text-xs font-bold rounded-full border ${getStatusColor(station.status)}`}>
                  {station.status}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center text-sm text-slate-600">
                  <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                  {station.village}, {station.district}
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <div className="w-4 h-4 mr-2 flex items-center justify-center">
                    <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                  </div>
                  {station.state}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <div className="text-sm text-slate-500 font-medium">Current Level</div>
                    <div className={`text-2xl font-bold ${getLevelColor(station.currentLevel)}`}>
                      {station.currentLevel}m
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-500 font-medium">Last Updated</div>
                    <div className="text-sm font-semibold text-slate-700">
                      {new Date(station.lastUpdated).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="text-xs text-slate-400 font-mono">
                  {station.latitude.toFixed(4)}, {station.longitude.toFixed(4)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredStations.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-2xl mb-4">
              <Activity className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-600 mb-2">No stations found</h3>
            <p className="text-slate-500">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StationsPage;
