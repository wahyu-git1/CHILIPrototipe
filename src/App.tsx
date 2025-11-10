import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { CameraUpload } from './components/CameraUpload';
import { Results } from './components/Results';
import { Chatbot } from './components/Chatbot';
import { LanguageProvider } from './contexts/LanguageContext';

export type Screen = 'dashboard' | 'camera' | 'results' | 'chatbot';

export interface AnalysisResult {
  disease: string;
  diseaseKey: string;
  confidence: number;
  description: string;
  causes: string[];
  solutions: string[];
  imageUrl: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleImageCapture = (imageUrl: string) => {
    // Mock image classification and LLM response
    // In production, this would call an ML API and LLM API
    const mockResults: AnalysisResult[] = [
      {
        disease: 'Anthracnose',
        diseaseKey: 'anthracnose',
        confidence: 92.5,
        description: '',
        causes: [],
        solutions: [],
        imageUrl
      },
      {
        disease: 'Bacterial Leaf Spot',
        diseaseKey: 'bacterialSpot',
        confidence: 88.3,
        description: '',
        causes: [],
        solutions: [],
        imageUrl
      }
    ];

    // Randomly select one for demo purposes
    const result = mockResults[Math.floor(Math.random() * mockResults.length)];
    setAnalysisResult(result);
    setCurrentScreen('results');
  };

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50">
        {currentScreen === 'dashboard' && (
          <Dashboard onNavigate={handleNavigate} />
        )}
        {currentScreen === 'camera' && (
          <CameraUpload 
            onBack={() => handleNavigate('dashboard')} 
            onImageCapture={handleImageCapture}
          />
        )}
        {currentScreen === 'results' && analysisResult && (
          <Results 
            result={analysisResult}
            onBack={() => handleNavigate('dashboard')}
            onChat={() => handleNavigate('chatbot')}
          />
        )}
        {currentScreen === 'chatbot' && (
          <Chatbot 
            onBack={() => handleNavigate('results')}
            diseaseContext={analysisResult?.disease}
          />
        )}
      </div>
    </LanguageProvider>
  );
}