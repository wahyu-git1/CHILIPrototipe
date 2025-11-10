import { ArrowLeft, MessageCircle, AlertCircle, Lightbulb, Bug } from 'lucide-react';
import { Button } from './ui/button';
import type { AnalysisResult } from '../App';
import { useLanguage } from '../contexts/LanguageContext';

interface ResultsProps {
  result: AnalysisResult;
  onBack: () => void;
  onChat: () => void;
}

export function Results({ result, onBack, onChat }: ResultsProps) {
  const { t } = useLanguage();
  
  // Get disease name and description from translations
  const diseaseName = t(`disease.${result.diseaseKey}`);
  const diseaseDesc = t(`disease.${result.diseaseKey}.desc`);
  
  // Get causes and solutions from translations
  const causes = [1, 2, 3, 4, 5].map(i => t(`cause.${result.diseaseKey}.${i}`));
  const solutions = [1, 2, 3, 4, 5, 6].map(i => t(`solution.${result.diseaseKey}.${i}`));

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-700 text-white p-4 flex items-center gap-3 shadow-lg">
        <button onClick={onBack} className="p-1 hover:bg-emerald-700 rounded-lg transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1>{t('results.title')}</h1>
          <p className="text-sm text-emerald-100">{t('results.subtitle')}</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 pb-24">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Image Preview */}
          <div className="rounded-xl overflow-hidden shadow-2xl border-2 border-white">
            <img
              src={result.imageUrl}
              alt="Analyzed plant"
              className="w-full h-64 object-cover"
            />
          </div>

          {/* Disease Detection */}
          <div className="bg-white rounded-xl shadow-lg p-6 space-y-4 border border-red-100">
            <div className="flex items-start gap-3">
              <div className="bg-gradient-to-br from-red-100 to-red-50 p-3 rounded-xl shadow-sm">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-emerald-800 mb-2">{t('results.diseaseDetected')}</h2>
                <p className="text-red-600">{diseaseName}</p>
                <div className="mt-3 inline-block bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm shadow-sm">
                  {t('results.accuracy')}: {result.confidence}%
                </div>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">{diseaseDesc}</p>
          </div>

          {/* Causes */}
          <div className="bg-white rounded-xl shadow-lg p-6 space-y-4 border border-orange-100">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-orange-100 to-orange-50 p-3 rounded-xl shadow-sm">
                <Bug className="w-6 h-6 text-orange-600" />
              </div>
              <h2 className="text-emerald-800">{t('results.causes')}</h2>
            </div>
            <ul className="space-y-3">
              {causes.map((cause, index) => (
                <li key={index} className="flex gap-3 text-gray-700 items-start">
                  <span className="text-emerald-600 mt-1 flex-shrink-0">•</span>
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="bg-white rounded-xl shadow-lg p-6 space-y-4 border border-blue-100">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-3 rounded-xl shadow-sm">
                <Lightbulb className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-emerald-800">{t('results.solutions')}</h2>
            </div>
            <ul className="space-y-3">
              {solutions.map((solution, index) => (
                <li key={index} className="flex gap-3 text-gray-700 items-start">
                  <span className="text-emerald-600 flex-shrink-0 mt-0.5 bg-emerald-100 w-6 h-6 rounded-full flex items-center justify-center text-sm shadow-sm">
                    {index + 1}
                  </span>
                  <span>{solution}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Chat Prompt */}
          <div className="bg-gradient-to-br from-emerald-100 via-green-100 to-lime-100 border-2 border-emerald-300 rounded-xl p-6 text-center space-y-4 shadow-lg">
            <div className="flex items-center justify-center gap-2">
              <MessageCircle className="w-6 h-6 text-emerald-700" />
              <p className="text-emerald-800">
                {t('results.chatPrompt')}
              </p>
            </div>
            <Button
              onClick={onChat}
              className="w-full bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white h-12 gap-2 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              {t('results.chatButton')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}