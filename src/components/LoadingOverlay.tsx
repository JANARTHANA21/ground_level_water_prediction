import React from 'react';
import { Brain, Droplets, Zap } from 'lucide-react';

interface LoadingOverlayProps {
  language: 'en' | 'hi';
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ language }) => {
  const getLabels = () => {
    return {
      title: language === 'hi' ? 'भूजल डेटा का विश्लेषण' : 'Analyzing Groundwater Data',
      subtitle: language === 'hi' 
        ? 'हमारा AI मॉडल ऐतिहासिक डेटा को प्रोसेस कर रहा है...'
        : 'Our AI model is processing historical data...',
      wait: language === 'hi' ? 'कृपया प्रतीक्षा करें' : 'Please wait'
    };
  };

  const labels = getLabels();

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-10 shadow-2xl max-w-md mx-4 text-center border border-slate-200/50 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-100/50 to-transparent rounded-full -translate-y-12 translate-x-12"></div>
        <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-cyan-100/50 to-transparent rounded-full translate-y-10 -translate-x-10"></div>
        
        <div className="relative z-10">
          {/* Animated Icon */}
          <div className="relative mb-8">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
              <Brain className="w-10 h-10 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg animate-bounce">
              <Droplets className="w-4 h-4 text-white" />
            </div>
            <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center shadow-lg animate-pulse" style={{ animationDelay: '0.5s' }}>
              <Zap className="w-3 h-3 text-white" />
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-slate-900 mb-3">
            {labels.title}
          </h3>
          <p className="text-slate-600 text-sm mb-6 font-medium leading-relaxed">
            {labels.subtitle}
          </p>
          
          {/* Progress Bar */}
          <div className="w-full bg-slate-200 rounded-full h-2 mb-4 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 h-2 rounded-full animate-shimmer bg-[length:200%_100%]"></div>
          </div>
          
          {/* Loading Dots */}
          <div className="flex justify-center space-x-2 mb-4">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
          
          <div className="text-xs text-slate-500 font-medium">
            {labels.wait}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;