import image_2742de2ed35f5157984e3f8825e3cdccd320bc0e from 'figma:asset/2742de2ed35f5157984e3f8825e3cdccd320bc0e.png';
import { Camera, MessageCircle, Globe } from 'lucide-react';
import { Button } from './ui/button';
import type { Screen } from '../App';
import { useLanguage, type Language } from '../contexts/LanguageContext';

interface DashboardProps {
  onNavigate: (screen: Screen) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50">
      <div className="w-full max-w-md space-y-12">
        {/* Language Selector */}
        <div className="flex justify-center gap-3">
          <button
            onClick={() => setLanguage('en')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              language === 'en'
                ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-lg'
                : 'bg-white border-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>English</span>
          </button>
          <button
            onClick={() => setLanguage('id')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              language === 'id'
                ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-lg'
                : 'bg-white border-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Indonesia</span>
          </button>
        </div>

        {/* Logo Section */}
        <div className="flex flex-col items-center space-y-6">
          <img 
            src={image_2742de2ed35f5157984e3f8825e3cdccd320bc0e} 
            alt="CHILI Logo" 
            className="w-64 h-auto drop-shadow-lg"
          />
          <p className="text-center text-emerald-700 px-4">
            {t('dashboard.tagline')}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Button
            onClick={() => onNavigate('camera')}
            className="w-full h-16 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <Camera className="w-6 h-6" />
            {t('dashboard.captureButton')}
          </Button>

          <Button
            onClick={() => onNavigate('chatbot')}
            variant="outline"
            className="w-full h-16 border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 shadow-md hover:shadow-lg transition-all duration-200"
          >
            <MessageCircle className="w-6 h-6" />
            {t('dashboard.chatButton')}
          </Button>
        </div>

        {/* Info Text */}
        <div className="text-center text-sm space-y-3 px-4">
          <div className="flex items-center justify-center gap-2 text-emerald-700">
            <span className="text-red-500">📸</span>
            <p>{t('dashboard.feature1')}</p>
          </div>
          <div className="flex items-center justify-center gap-2 text-emerald-700">
            <span className="text-green-500">🔍</span>
            <p>{t('dashboard.feature2')}</p>
          </div>
          <div className="flex items-center justify-center gap-2 text-emerald-700">
            <span className="text-lime-500">💡</span>
            <p>{t('dashboard.feature3')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}