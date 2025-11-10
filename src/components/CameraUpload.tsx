import { useState, useRef } from 'react';
import { Camera, Upload, ArrowLeft, X, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '../contexts/LanguageContext';

interface CameraUploadProps {
  onBack: () => void;
  onImageCapture: (imageUrl: string) => void;
}

export function CameraUpload({ onBack, onImageCapture }: CameraUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const { t } = useLanguage();

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (preview) {
      setIsAnalyzing(true);
      // Simulate analysis delay
      setTimeout(() => {
        onImageCapture(preview);
      }, 2000);
    }
  };

  const handleReset = () => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-700 text-white p-4 flex items-center gap-3 shadow-lg">
        <button onClick={onBack} className="p-1 hover:bg-emerald-700 rounded-lg transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1>{t('camera.title')}</h1>
          <p className="text-sm text-emerald-100">{t('camera.subtitle')}</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 flex flex-col items-center justify-center overflow-y-auto">
        <div className="w-full max-w-md space-y-6">
          {!preview ? (
            <>
              {/* Example Photos Section */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-emerald-100">
                <h3 className="text-emerald-800 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  {t('camera.examplesTitle')}
                </h3>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1760627823649-3b353622c16e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBjaGlsaSUyMHBsYW50fGVufDF8fHx8MTc2Mjc1NzgwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Chili plant example"
                      className="w-full h-24 object-cover rounded-lg border-2 border-green-200"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all rounded-lg" />
                  </div>
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1761669411746-8f401c29e9a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGNoaWxpJTIwbGVhdmVzfGVufDF8fHx8MTc2Mjc1NzgwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Chili leaves example"
                      className="w-full h-24 object-cover rounded-lg border-2 border-green-200"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all rounded-lg" />
                  </div>
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1731832904917-95fa3d9d910e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXNlYXNlZCUyMHBsYW50JTIwbGVhZnxlbnwxfHx8fDE3NjI3NTc4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Diseased leaf example"
                      className="w-full h-24 object-cover rounded-lg border-2 border-red-200"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all rounded-lg" />
                  </div>
                </div>
                <p className="text-sm text-gray-600">{t('camera.examplesSubtitle')}</p>
              </div>

              {/* Upload Options */}
              <div className="space-y-4">
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Button
                  onClick={() => cameraInputRef.current?.click()}
                  className="w-full h-32 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white flex flex-col gap-2 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Camera className="w-12 h-12" />
                  <span>{t('camera.takePhoto')}</span>
                </Button>

                <div className="text-center text-emerald-700">{t('camera.or')}</div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  variant="outline"
                  className="w-full h-32 border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 flex flex-col gap-2 shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <Upload className="w-12 h-12" />
                  <span>{t('camera.uploadGallery')}</span>
                </Button>
              </div>

              {/* Instructions */}
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-emerald-200 rounded-xl p-5 shadow-md">
                <h3 className="text-emerald-800 mb-3">📋 {t('camera.tipsTitle')}</h3>
                <ul className="text-sm text-emerald-700 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span>{t('camera.tip1')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span>{t('camera.tip2')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span>{t('camera.tip3')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-0.5">✗</span>
                    <span>{t('camera.tip4')}</span>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <>
              {/* Image Preview */}
              <div className="relative shadow-2xl rounded-xl overflow-hidden">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full rounded-xl"
                />
                <button
                  onClick={handleReset}
                  className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white p-2.5 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Analyze Button */}
              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full h-14 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
              >
                {isAnalyzing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                    {t('camera.analyzing')}
                  </div>
                ) : (
                  t('camera.analyzeButton')
                )}
              </Button>

              {!isAnalyzing && (
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="w-full h-12 border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 shadow-md"
                >
                  {t('camera.changeImage')}
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}