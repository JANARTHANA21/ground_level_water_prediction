import { useState } from 'react';
import { Globe, Check, Users } from 'lucide-react';

const LanguagePage = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const languages = [
    {
      code: 'en',
      name: 'English',
      nativeName: 'English',
      flag: '🇺🇸',
      description: 'English is the primary language for this application'
    },
    {
      code: 'hi',
      name: 'Hindi',
      nativeName: 'हिन्दी',
      flag: '🇮🇳',
      description: 'हिंदी भाषा में भूजल स्तर की जानकारी प्राप्त करें'
    },
    {
      code: 'ta',
      name: 'Tamil',
      nativeName: 'தமிழ்',
      flag: '🇮🇳',
      description: 'தமிழ் மொழியில் நிலத்தடி நீர் நிலை தகவல்களைப் பெறுங்கள்'
    },
    {
      code: 'te',
      name: 'Telugu',
      nativeName: 'తెలుగు',
      flag: '🇮🇳',
      description: 'తెలుగు భాషలో భూగర్భ జల స్థాయి సమాచారం పొందండి'
    },
    {
      code: 'kn',
      name: 'Kannada',
      nativeName: 'ಕನ್ನಡ',
      flag: '🇮🇳',
      description: 'ಕನ್ನಡ ಭಾಷೆಯಲ್ಲಿ ಭೂಗರ್ಭದ ನೀರಿನ ಮಟ್ಟದ ಮಾಹಿತಿ ಪಡೆಯಿರಿ'
    },
    {
      code: 'ml',
      name: 'Malayalam',
      nativeName: 'മലയാളം',
      flag: '🇮🇳',
      description: 'മലയാളത്തിൽ ഭൂഗർഭജല നിലവാര വിവരങ്ങൾ നേടുക'
    }
  ];

  const handleLanguageSelect = (languageCode: string) => {
    setSelectedLanguage(languageCode);
    // Here you would typically save to localStorage or context
    localStorage.setItem('selectedLanguage', languageCode);
  };

  const getTexts = () => {
    const texts = {
      en: {
        title: 'Language Preferences',
        subtitle: 'Choose your preferred language for the best experience',
        select: 'Select Language',
        current: 'Current Language',
        applied: 'Applied',
        features: 'Language Features',
        featureList: [
          'Localized user interface',
          'Regional terminology',
          'Native number formats',
          'Cultural accessibility'
        ]
      },
      hi: {
        title: 'भाषा प्राथमिकताएं',
        subtitle: 'सर्वोत्तम अनुभव के लिए अपनी पसंदीदा भाषा चुनें',
        select: 'भाषा चुनें',
        current: 'वर्तमान भाषा',
        applied: 'लागू',
        features: 'भाषा सुविधाएं',
        featureList: [
          'स्थानीयकृत उपयोगकर्ता इंटरफ़ेस',
          'क्षेत्रीय शब्दावली',
          'मूल संख्या प्रारूप',
          'सांस्कृतिक पहुंच'
        ]
      }
    };
    return texts[selectedLanguage as keyof typeof texts] || texts.en;
  };

  const t = getTexts();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl mb-6 shadow-lg">
            <Globe className="text-white w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">
            {t.title}
          </h1>
          <p className="text-xl text-slate-600">{t.subtitle}</p>
        </div>

        {/* Current Language Status */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 mb-8 border border-slate-200/50 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-emerald-100/50 to-transparent rounded-full -translate-y-10 translate-x-10"></div>
          <div className="relative z-10 flex items-center justify-center">
            <Check className="w-5 h-5 text-emerald-600 mr-3" />
            <span className="font-semibold text-slate-700">{t.current}: </span>
            <span className="ml-2 text-slate-900 font-bold">
              {languages.find(lang => lang.code === selectedLanguage)?.name} 
            </span>
            <span className="ml-2 text-slate-600">
              ({languages.find(lang => lang.code === selectedLanguage)?.nativeName})
            </span>
          </div>
        </div>

        {/* Language Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {languages.map((language) => (
            <div
              key={language.code}
              onClick={() => handleLanguageSelect(language.code)}
              className={`bg-white/95 backdrop-blur-sm rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1 border group ${
                selectedLanguage === language.code
                  ? 'border-blue-500 shadow-xl shadow-blue-100/50'
                  : 'border-slate-200/50 hover:border-blue-300'
              }`}
            >
              <div className="text-center">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {language.flag}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {language.name}
                </h3>
                <p className="text-lg text-slate-600 mb-4 font-medium">
                  {language.nativeName}
                </p>
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">
                  {language.description}
                </p>
                
                {selectedLanguage === language.code && (
                  <div className="mt-4 inline-flex items-center justify-center px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full border border-emerald-200">
                    <Check className="w-4 h-4 mr-1" />
                    <span className="font-semibold text-sm">{t.applied}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Features Section */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/50 shadow-lg">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              {t.features}
            </h2>
            <div className="space-y-4">
              {t.featureList.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <div className="flex-shrink-0 w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mr-3">
                    <Check className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-slate-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Statistics */}
          <div className="space-y-6">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/50 shadow-lg">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl mb-4">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Multi-language Support</h3>
                <p className="text-slate-600 leading-relaxed">
                  Supporting multiple Indian languages for better accessibility across regions.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 text-center border border-slate-200/50 shadow-lg">
                <div className="text-2xl font-bold text-blue-600 mb-1">{languages.length}</div>
                <div className="text-sm text-slate-600 font-medium">Languages</div>
              </div>
              <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 text-center border border-slate-200/50 shadow-lg">
                <div className="text-2xl font-bold text-emerald-600 mb-1">100%</div>
                <div className="text-sm text-slate-600 font-medium">Accessible</div>
              </div>
              <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 text-center border border-slate-200/50 shadow-lg">
                <div className="text-2xl font-bold text-purple-600 mb-1">5+</div>
                <div className="text-sm text-slate-600 font-medium">Regions</div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-slate-200/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/40 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-100/40 to-transparent rounded-full translate-y-12 -translate-x-12"></div>
          <div className="relative z-10 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-slate-900">Inclusive Design</h3>
            <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Our commitment to multilingual support ensures that groundwater information 
              is accessible to communities across India, breaking down language barriers 
              for better water resource management.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguagePage;
