import { useState, useRef } from 'react';
import { Camera, Upload, ArrowLeft, X } from 'lucide-react';
import { Button } from './ui/button';

interface CameraCaptureProps {
  onCapture: (imageData: string) => void;
  onBack: () => void;
}

export function CameraCapture({ onCapture, onBack }: CameraCaptureProps) {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConfirmImage = () => {
    if (previewImage) {
      setIsProcessing(true);
      // Simulate processing time
      setTimeout(() => {
        onCapture(previewImage);
      }, 1500);
    }
  };

  const handleClearImage = () => {
    setPreviewImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-green-600 text-white p-4 flex items-center">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="text-white hover:bg-green-700 mr-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1>Ambil Gambar Daun Cabai</h1>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md space-y-6">
          {!previewImage ? (
            <>
              {/* Upload Area */}
              <div className="border-4 border-dashed border-green-300 rounded-lg p-12 text-center bg-white/60 backdrop-blur">
                <Camera className="h-16 w-16 mx-auto text-green-600 mb-4" />
                <p className="text-green-800 mb-6">
                  Upload foto daun cabai untuk dianalisis
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-input"
                />
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                  size="lg"
                >
                  <Upload className="mr-2 h-5 w-5" />
                  Pilih Gambar
                </Button>
              </div>

              {/* Tips */}
              <div className="bg-white/60 backdrop-blur rounded-lg p-4 space-y-2">
                <h3 className="text-green-800">
                  Tips Foto yang Baik:
                </h3>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li>• Pastikan pencahayaan cukup</li>
                  <li>• Fokus pada daun yang terkena penyakit</li>
                  <li>• Hindari bayangan yang terlalu gelap</li>
                  <li>• Foto dari jarak yang cukup dekat</li>
                </ul>
              </div>
            </>
          ) : (
            <>
              {/* Preview Image */}
              <div className="relative">
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-full rounded-lg shadow-lg"
                />
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={handleClearImage}
                  className="absolute top-2 right-2"
                  disabled={isProcessing}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button
                  onClick={handleConfirmImage}
                  disabled={isProcessing}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                  size="lg"
                >
                  {isProcessing ? (
                    <>
                      <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Menganalisis...
                    </>
                  ) : (
                    'Analisis Gambar'
                  )}
                </Button>

                <Button
                  onClick={() => fileInputRef.current?.click()}
                  variant="outline"
                  disabled={isProcessing}
                  className="w-full border-green-600 text-green-700 hover:bg-green-50"
                >
                  Pilih Gambar Lain
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
