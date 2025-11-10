import { ArrowLeft, AlertCircle, Bug, Lightbulb, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import type { ClassificationResult } from '../App';

interface ResultsViewProps {
  result: ClassificationResult;
  onDiscuss: () => void;
  onBack: () => void;
}

export function ResultsView({ result, onDiscuss, onBack }: ResultsViewProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-green-600 text-white p-4 flex items-center sticky top-0 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="text-white hover:bg-green-700 mr-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1>Hasil Analisis</h1>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="max-w-2xl mx-auto p-6 space-y-6">
          {/* Image Preview */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <img
              src={result.image}
              alt="Analyzed leaf"
              className="w-full h-64 object-cover"
            />
          </div>

          {/* Detection Result */}
          <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-green-800 mb-2">
                  Penyakit Terdeteksi
                </h2>
                <p className="text-green-900">
                  {result.disease}
                </p>
              </div>
              <Badge className="bg-green-600">
                {result.confidence}% Akurat
              </Badge>
            </div>
            
            <div className="pt-4 border-t border-green-100">
              <p className="text-green-700">
                {result.description}
              </p>
            </div>
          </div>

          {/* Causes */}
          <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
            <div className="flex items-center gap-2 text-green-800">
              <Bug className="h-5 w-5" />
              <h2>Penyebab</h2>
            </div>
            <ul className="space-y-2">
              {result.causes.map((cause, index) => (
                <li key={index} className="flex items-start gap-2 text-green-700">
                  <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-orange-500" />
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
            <div className="flex items-center gap-2 text-green-800">
              <Lightbulb className="h-5 w-5" />
              <h2>Solusi & Penanganan</h2>
            </div>
            <ul className="space-y-3">
              {result.solutions.map((solution, index) => (
                <li key={index} className="flex items-start gap-3 text-green-700">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-700 text-sm mt-0.5">
                    {index + 1}
                  </div>
                  <span>{solution}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Discussion CTA */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white text-center space-y-4">
            <h3>Butuh Informasi Lebih Lanjut?</h3>
            <p className="text-green-50">
              Diskusikan dengan AI untuk mendapatkan rekomendasi yang lebih spesifik sesuai kondisi tanaman Anda
            </p>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur border-t border-green-200">
        <div className="max-w-2xl mx-auto">
          <Button
            onClick={onDiscuss}
            className="w-full h-14 bg-green-600 hover:bg-green-700 text-white"
            size="lg"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Diskusi Lebih Lanjut
          </Button>
        </div>
      </div>
    </div>
  );
}
