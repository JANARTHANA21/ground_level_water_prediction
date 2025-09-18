import React from 'react';
import { TrendingUp, TrendingDown, Minus, Droplets, Target, Calendar, BarChart3 } from 'lucide-react';
import { PredictionResult } from '../types';

interface ResultsPanelProps {
  result: PredictionResult;
  language: 'en' | 'hi';
}

const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, language }) => {
  const getTrendIcon = () => {
    switch (result.trend) {
      case 'increasing':
        return <TrendingUp className="w-5 h-5 text-emerald-500" />;
      case 'decreasing':
        return <TrendingDown className="w-5 h-5 text-red-500" />;
      default:
        return <Minus className="w-5 h-5 text-amber-500" />;
    }
  };

  const getTrendColor = () => {
    switch (result.trend) {
      case 'increasing':
        return 'bg-emerald-50/90 border-emerald-200/60 text-emerald-900';
      case 'decreasing':
        return 'bg-red-50/90 border-red-200/60 text-red-900';
      default:
        return 'bg-amber-50/90 border-amber-200/60 text-amber-900';
    }
  };

  const getConfidenceColor = () => {
    if (result.confidence > 0.8) return 'bg-emerald-50/90 border-emerald-200/60';
    if (result.confidence > 0.6) return 'bg-amber-50/90 border-amber-200/60';
    return 'bg-red-50/90 border-red-200/60';
  };

  const getLabels = () => {
    return {
      title: language === 'hi' ? 'पूर्वानुमान परिणाम' : 'Prediction Results',
      subtitle: language === 'hi' ? 'AI-संचालित भूजल विश्लेषण' : 'AI-powered groundwater analysis',
      location: language === 'hi' ? 'विश्लेषण स्थान' : 'Analysis Location',
      period: language === 'hi' ? 'अवधि:' : 'Period:',
      averageLevel: language === 'hi' ? 'औसत स्तर' : 'Average Level',
      belowGround: language === 'hi' ? 'भूमि स्तर से नीचे' : 'Below ground level',
      confidence: language === 'hi' ? 'विश्वसनीयता' : 'Confidence',
      accuracy: language === 'hi' ? 'पूर्वानुमान सटीकता' : 'Prediction accuracy',
      trend: language === 'hi' ? 'जल स्तर रुझान:' : 'Water Level Trend:',
      basedOn: language === 'hi' ? 'ऐतिहासिक डेटा विश्लेषण और ML पूर्वानुमान के आधार पर' : 'Based on historical data analysis and ML predictions'
    };
  };

  const getTrendText = () => {
    if (language === 'hi') {
      switch (result.trend) {
        case 'increasing': return 'बढ़ रहा है';
        case 'decreasing': return 'घट रहा है';
        default: return 'स्थिर है';
      }
    }
    return result.trend;
  };

  const labels = getLabels();

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-slate-200/50 p-8 animate-fadeIn relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/40 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-cyan-100/40 to-transparent rounded-full translate-y-12 -translate-x-12"></div>
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start space-x-4 mb-8">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-lg">
            <BarChart3 className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-slate-900 mb-1">{labels.title}</h3>
            <p className="text-slate-600 text-sm font-medium">{labels.subtitle}</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Location Info */}
          <div className="bg-slate-50/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50">
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-blue-100 rounded-xl">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <h4 className="font-semibold text-slate-900">{labels.location}</h4>
            </div>
            <p className="text-slate-700 font-medium text-lg mb-2">
              {result.location.village}, {result.location.district}, {result.location.state}
            </p>
            <div className="flex items-center space-x-2 text-sm text-slate-600">
              <span className="font-medium">{labels.period} {result.yearRange}</span>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Average Level Card */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 backdrop-blur-sm rounded-2xl p-6 border border-blue-200/50 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-xl">
                    <Droplets className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-sm font-semibold text-blue-900">{labels.averageLevel}</span>
                </div>
              </div>
              <div className="text-3xl font-bold text-blue-900 mb-1">
                {result.averageLevel.toFixed(1)} m
              </div>
              <p className="text-xs text-blue-700 font-medium">{labels.belowGround}</p>
            </div>

            {/* Confidence Card */}
            <div className={`backdrop-blur-sm rounded-2xl p-6 border shadow-lg ${getConfidenceColor()}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-emerald-100 rounded-xl">
                    <Target className="w-5 h-5 text-emerald-600" />
                  </div>
                  <span className="text-sm font-semibold text-slate-900">{labels.confidence}</span>
                </div>
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-1">
                {(result.confidence * 100).toFixed(1)}%
              </div>
              <p className="text-xs text-slate-700 font-medium">{labels.accuracy}</p>
            </div>
          </div>

          {/* Trend Analysis */}
          <div className={`backdrop-blur-sm rounded-2xl p-6 border shadow-lg ${getTrendColor()}`}>
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-white/50 rounded-xl">
                {getTrendIcon()}
              </div>
              <span className="font-semibold text-lg">
                {labels.trend} {getTrendText()}
              </span>
            </div>
            <p className="text-sm font-medium opacity-80">{labels.basedOn}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPanel;