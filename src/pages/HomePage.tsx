import { useState, useEffect } from 'react';
import { MapPin, TrendingUp, Droplets, ArrowRight } from 'lucide-react';
import DataVisualization from '../components/DataVisualization';
import LoadingOverlay from '../components/LoadingOverlay';
import ResultsPanel from '../components/ResultsPanel';

interface Village {
  name: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  recordCount: number;
}

interface LocationOptions {
  states: string[];
  districts: string[];
  villages: Village[];
}

const HomePage = () => {
  const [formData, setFormData] = useState({
    state: '',
    district: '',
    village: '',
  });
  const [locationOptions, setLocationOptions] = useState<LocationOptions>({
    states: [],
    districts: [],
    villages: []
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingLocations, setIsLoadingLocations] = useState(false);
  const [predictionResult, setPredictionResult] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [language] = useState<'en' | 'hi'>('en');

  // Load states on component mount
  useEffect(() => {
    console.log('HomePage component mounted - starting to load states...');
    loadStates();
  }, []);

  // Load districts when state changes
  useEffect(() => {
    if (formData.state) {
      loadDistricts(formData.state);
    } else {
      setLocationOptions(prev => ({ ...prev, districts: [], villages: [] }));
    }
  }, [formData.state]);

  // Load villages when district changes
  useEffect(() => {
    if (formData.state && formData.district) {
      loadVillages(formData.state, formData.district);
    } else {
      setLocationOptions(prev => ({ ...prev, villages: [] }));
    }
  }, [formData.state, formData.district]);

  const loadStates = async () => {
    try {
      setIsLoadingLocations(true);
      console.log('Loading states from API...');
      
      // First test if server is reachable
      const healthResponse = await fetch('http://localhost:3001/api/health');
      console.log('Health check response:', healthResponse.status);
      
      const response = await fetch('http://localhost:3001/api/locations?type=states');
      console.log('States API response status:', response.status);
      
      if (response.ok) {
        const states = await response.json();
        console.log('States loaded:', states.length, 'states');
        console.log('First few states:', states.slice(0, 5));
        setLocationOptions(prev => ({ ...prev, states }));
      } else {
        console.error('States API failed with status:', response.status);
        const errorText = await response.text();
        console.error('Error response:', errorText);
      }
    } catch (error) {
      console.error('Error loading states:', error);
      console.error('Error details:', error instanceof Error ? error.message : String(error));
    } finally {
      setIsLoadingLocations(false);
    }
  };

  const loadDistricts = async (state: string) => {
    try {
      setIsLoadingLocations(true);
      const response = await fetch(`http://localhost:3001/api/locations?type=districts&state=${encodeURIComponent(state)}`);
      if (response.ok) {
        const districts = await response.json();
        setLocationOptions(prev => ({ ...prev, districts }));
      }
    } catch (error) {
      console.error('Error loading districts:', error);
    } finally {
      setIsLoadingLocations(false);
    }
  };

  const loadVillages = async (state: string, district: string) => {
    try {
      setIsLoadingLocations(true);
      const response = await fetch(`http://localhost:3001/api/locations?type=villages&state=${encodeURIComponent(state)}&district=${encodeURIComponent(district)}`);
      if (response.ok) {
        const villages = await response.json();
        setLocationOptions(prev => ({ ...prev, villages }));
      }
    } catch (error) {
      console.error('Error loading villages:', error);
    } finally {
      setIsLoadingLocations(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.state || !formData.district || !formData.village) {
      alert('Please fill in all fields');
      return;
    }
    
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:3001/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        const data = await response.json();
        setPredictionResult(data.prediction);
        setHistoricalData(data.historicalData || []);
      } else {
        const errorData = await response.json();
        alert(`Error: ${errorData.error}`);
      }
    } catch (error) {
      console.error('Error fetching prediction:', error);
      alert('Error fetching prediction. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({ state: '', district: '', village: '' });
    setPredictionResult(null);
    setHistoricalData([]);
  };

  const handleStateChange = (value: string) => {
    setFormData({ state: value, district: '', village: '' });
  };

  const handleDistrictChange = (value: string) => {
    setFormData({ ...formData, district: value, village: '' });
  };

  const handleVillageChange = (value: string) => {
    setFormData({ ...formData, village: value });
  };

  const texts = {
    en: {
      title: 'Groundwater Intelligence',
      subtitle: 'AI-powered water level predictions using comprehensive 2020-2021 dataset analysis',
      state: 'State',
      district: 'District', 
      village: 'Village',
      predict: 'Generate Prediction',
      reset: 'Reset Form',
      selectState: 'Select State',
      selectDistrict: 'Select District',
      enterVillage: 'Enter Village Name',
      description: 'Enter location details to access groundwater predictions and historical analysis.',
    },
    hi: {
      title: 'भूजल बुद्धिमत्ता',
      subtitle: 'व्यापक 2020-2021 डेटासेट विश्लेषण का उपयोग करके AI-संचालित जल स्तर भविष्यवाणी',
      state: 'राज्य',
      district: 'जिला',
      village: 'गांव',
      predict: 'भविष्यवाणी उत्पन्न करें',
      reset: 'फॉर्म रीसेट करें',
      selectState: 'राज्य चुनें',
      selectDistrict: 'जिला चुनें',
      enterVillage: 'गांव का नाम दर्ज करें',
      description: 'भूजल भविष्यवाणी और ऐतिहासिक विश्लेषण के लिए स्थान विवरण दर्ज करें।',
    }
  };

  const t = texts[language];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      {isLoading && <LoadingOverlay language={language} />}
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl mb-6 shadow-lg">
            <Droplets className="text-white w-8 h-8" />
          </div>
          <h1 className="text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            {t.title}
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center border border-slate-200/50 shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-4">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">40,000+</h3>
            <p className="text-slate-600 font-medium">DWLR Stations</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center border border-slate-200/50 shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-xl mb-4">
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">ML Powered</h3>
            <p className="text-slate-600 font-medium">Predictions</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center border border-slate-200/50 shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-cyan-100 rounded-xl mb-4">
              <Droplets className="w-6 h-6 text-cyan-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Real-time</h3>
            <p className="text-slate-600 font-medium">Monitoring</p>
          </div>
        </div>

        {/* Input Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-lg border border-slate-200/50">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              Get Prediction
            </h2>
            <p className="text-slate-600 text-lg">{t.description}</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  {t.state}
                </label>
                <select
                  value={formData.state}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="w-full px-4 py-4 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-slate-900"
                  required
                  disabled={isLoadingLocations}
                >
                  <option value="">{isLoadingLocations ? 'Loading states...' : t.selectState}</option>
                  {locationOptions.states.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  {t.district}
                </label>
                <select
                  value={formData.district}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="w-full px-4 py-4 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-slate-900 disabled:bg-slate-100 disabled:text-slate-500"
                  disabled={!formData.state || isLoadingLocations}
                  required
                >
                  <option value="">
                    {!formData.state ? t.selectDistrict : (isLoadingLocations ? 'Loading districts...' : t.selectDistrict)}
                  </option>
                  {locationOptions.districts.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  {t.village}
                </label>
                <select
                  value={formData.village}
                  onChange={(e) => handleVillageChange(e.target.value)}
                  className="w-full px-4 py-4 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-slate-900 disabled:bg-slate-100 disabled:text-slate-500"
                  disabled={!formData.district || isLoadingLocations}
                  required
                >
                  <option value="">
                    {!formData.district ? t.enterVillage : (isLoadingLocations ? 'Loading villages...' : 'Select Village')}
                  </option>
                  {locationOptions.villages.map((village) => (
                    <option key={village.name} value={village.name}>
                      {village.name} {village.recordCount && `(${village.recordCount} records)`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center justify-center px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold transition-all duration-200 disabled:bg-slate-400 disabled:cursor-not-allowed shadow-lg hover:shadow-xl group"
              >
                {isLoading ? 'Analyzing...' : t.predict}
                {!isLoading && <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-8 py-4 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl font-semibold transition-all duration-200"
              >
                {t.reset}
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        {predictionResult && (
          <div className="mt-12">
            <ResultsPanel result={predictionResult} language={language} />
          </div>
        )}

        {historicalData.length > 0 && (
          <div className="mt-12">
            <DataVisualization data={historicalData} language={language} />
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;