import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { BarChart3, TrendingUp, Droplets, ArrowUp, ArrowDown } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface DataVisualizationProps {
  data: any[];
  language: 'en' | 'hi';
}

const DataVisualization: React.FC<DataVisualizationProps> = ({ data, language }) => {
  const chartData = {
    labels: data.map(d => d.date),
    datasets: [
      {
        label: 'Groundwater Level (m)',
        data: data.map(d => d.level),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointHoverRadius: 7,
        pointHoverBorderWidth: 3,
        borderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: 'rgb(51, 65, 85)',
          font: {
            size: 14,
            weight: 'bold' as const,
          },
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: 'rgb(15, 23, 42)',
        bodyColor: 'rgb(51, 65, 85)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
        cornerRadius: 12,
        displayColors: false,
        titleFont: {
          weight: 'bold' as const,
          size: 14,
        },
        bodyFont: {
          weight: 'normal' as const,
          size: 13,
        },
        padding: 12,
        callbacks: {
          label: (context: any) => {
            const dataPoint = data[context.dataIndex];
            return [
              `Level: ${context.parsed.y.toFixed(1)} meters`,
              `Season: ${dataPoint.season}`,
              `Date: ${context.label}`,
            ];
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          color: 'rgb(100, 116, 139)',
          font: {
            weight: 'normal' as const,
          },
        },
        grid: {
          color: 'rgba(148, 163, 184, 0.2)',
        },
        title: {
          display: true,
          text: 'Water Level (meters)',
          color: 'rgb(51, 65, 85)',
          font: {
            size: 12,
            weight: 'bold' as const,
          },
        },
      },
      x: {
        ticks: {
          color: 'rgb(100, 116, 139)',
          font: {
            weight: 'normal' as const,
          },
        },
        grid: {
          color: 'rgba(148, 163, 184, 0.1)',
        },
        title: {
          display: true,
          text: 'Time Period',
          color: 'rgb(51, 65, 85)',
          font: {
            size: 12,
            weight: 'bold' as const,
          },
        },
      },
    },
    animation: {
      duration: 1500,
      easing: 'easeInOutCubic' as const,
    },
  };

  const avgLevel = data.reduce((sum, d) => sum + d.level, 0) / data.length;
  const minLevel = Math.min(...data.map(d => d.level));
  const maxLevel = Math.max(...data.map(d => d.level));
  
  // Calculate trend
  const firstHalf = data.slice(0, Math.floor(data.length / 2));
  const secondHalf = data.slice(Math.floor(data.length / 2));
  const firstAvg = firstHalf.reduce((sum, d) => sum + d.level, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((sum, d) => sum + d.level, 0) / secondHalf.length;
  const trend = secondAvg > firstAvg ? 'increasing' : 'decreasing';

  const getLabels = () => {
    return {
      title: language === 'hi' ? 'ऐतिहासिक रुझान' : 'Historical Trends',
      subtitle: language === 'hi' ? 'समय के साथ भूजल स्तर विश्लेषण' : 'Groundwater level analysis over time',
      average: language === 'hi' ? 'औसत स्तर' : 'Average Level',
      highest: language === 'hi' ? 'उच्चतम स्तर' : 'Highest Level',
      lowest: language === 'hi' ? 'निम्नतम स्तर' : 'Lowest Level',
      trend: language === 'hi' ? 'रुझान' : 'Trend',
      patterns: language === 'hi' ? 'मौसमी पैटर्न' : 'Seasonal Patterns',
      preMonsoon: language === 'hi' ? 'प्री-मानसून' : 'Pre-Monsoon',
      postMonsoon: language === 'hi' ? 'पोस्ट-मानसून' : 'Post-Monsoon'
    };
  };

  const labels = getLabels();

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg border border-slate-200/50 p-8 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/50 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-cyan-100/50 to-transparent rounded-full translate-y-12 -translate-x-12"></div>
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-lg">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">{labels.title}</h3>
              <p className="text-slate-600 font-medium">{labels.subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 px-4 py-2 bg-slate-100 rounded-xl border border-slate-200">
            {trend === 'increasing' ? (
              <ArrowUp className="w-4 h-4 text-emerald-600" />
            ) : (
              <ArrowDown className="w-4 h-4 text-red-500" />
            )}
            <span className={`text-sm font-semibold ${trend === 'increasing' ? 'text-emerald-700' : 'text-red-600'}`}>
              {labels.trend}: {trend === 'increasing' ? '↗' : '↘'}
            </span>
          </div>
        </div>

        {/* Chart */}
        <div className="h-80 mb-8 p-4 bg-slate-50/50 rounded-2xl border border-slate-200/50">
          <Line data={chartData} options={options} />
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <Droplets className="w-8 h-8 text-blue-100" />
              <div className="text-right">
                <div className="text-2xl font-bold">{avgLevel.toFixed(1)}m</div>
                <div className="text-xs text-blue-100 font-medium">{labels.average}</div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <ArrowUp className="w-8 h-8 text-emerald-100" />
              <div className="text-right">
                <div className="text-2xl font-bold">{minLevel.toFixed(1)}m</div>
                <div className="text-xs text-emerald-100 font-medium">{labels.highest}</div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <ArrowDown className="w-8 h-8 text-red-100" />
              <div className="text-right">
                <div className="text-2xl font-bold">{maxLevel.toFixed(1)}m</div>
                <div className="text-xs text-red-100 font-medium">{labels.lowest}</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <TrendingUp className="w-8 h-8 text-purple-100" />
              <div className="text-right">
                <div className="text-2xl font-bold">{data.length}</div>
                <div className="text-xs text-purple-100 font-medium">Data Points</div>
              </div>
            </div>
          </div>
        </div>

        {/* Seasonal Analysis */}
        <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-2xl p-6 border border-slate-200/50">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">{labels.patterns}</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-5 border border-slate-200/50 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">{labels.preMonsoon}</h4>
                  <p className="text-sm text-slate-600">Apr - Sep</p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-amber-600">
                    {(data.filter(d => d.season === 'Pre-Monsoon').reduce((sum, d) => sum + d.level, 0) / 
                     data.filter(d => d.season === 'Pre-Monsoon').length || 0).toFixed(1)}m
                  </div>
                  <p className="text-xs text-slate-500">Average</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-slate-200/50 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">{labels.postMonsoon}</h4>
                  <p className="text-sm text-slate-600">Oct - Mar</p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-blue-600">
                    {(data.filter(d => d.season === 'Post-Monsoon').reduce((sum, d) => sum + d.level, 0) / 
                     data.filter(d => d.season === 'Post-Monsoon').length || 0).toFixed(1)}m
                  </div>
                  <p className="text-xs text-slate-500">Average</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataVisualization;