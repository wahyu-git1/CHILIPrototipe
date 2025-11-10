import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'id';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Dashboard
    'dashboard.tagline': 'Detect chili diseases quickly and accurately using AI technology',
    'dashboard.captureButton': 'Capture/Upload Image',
    'dashboard.chatButton': 'Chat with AI',
    'dashboard.feature1': 'Photo diseased chili leaves',
    'dashboard.feature2': 'Get instant diagnosis results',
    'dashboard.feature3': 'Consult solutions with AI',
    
    // Camera Upload
    'camera.title': 'Capture Chili Leaf',
    'camera.subtitle': 'Take a clear photo for better analysis',
    'camera.examplesTitle': 'Photo Examples',
    'camera.examplesSubtitle': 'Focus on leaves showing disease symptoms',
    'camera.takePhoto': 'Take Photo',
    'camera.uploadGallery': 'Upload from Gallery',
    'camera.or': 'or',
    'camera.tipsTitle': 'Photo Tips:',
    'camera.tip1': 'Ensure good lighting conditions',
    'camera.tip2': 'Focus on diseased leaves',
    'camera.tip3': 'Take close-up shots',
    'camera.tip4': 'Avoid blurry or dark images',
    'camera.analyzing': 'Analyzing Image...',
    'camera.analyzeButton': 'Analyze Image',
    'camera.changeImage': 'Change Image',
    
    // Results
    'results.title': 'Diagnosis Results',
    'results.subtitle': 'AI-powered disease detection',
    'results.diseaseDetected': 'Disease Detected',
    'results.accuracy': 'Accuracy',
    'results.causes': 'Causes',
    'results.solutions': 'Solutions & Treatment',
    'results.chatPrompt': 'Need more details or want to discuss other solutions?',
    'results.chatButton': 'Chat with AI Assistant',
    
    // Chatbot
    'chatbot.title': 'AI Assistant',
    'chatbot.subtitle': 'Ask anything about chili plants',
    'chatbot.welcomeWithContext': 'Hello! I\'m CHILI AI Assistant. I\'m ready to help you with more information about {disease}. What would you like to know?',
    'chatbot.welcome': 'Hello! I\'m CHILI AI Assistant. I can help you with questions about chili diseases, treatment methods, and cultivation tips. Feel free to ask me anything!',
    'chatbot.placeholder': 'Type your question...',
    'chatbot.aiLabel': 'CHILI AI',
    
    // Diseases
    'disease.anthracnose': 'Anthracnose',
    'disease.anthracnose.desc': 'Anthracnose is a common fungal disease affecting chili plants. It is caused by the fungus Colletotrichum spp. that attacks fruits, leaves, and stems of chili plants.',
    'disease.bacterialSpot': 'Bacterial Leaf Spot',
    'disease.bacterialSpot.desc': 'Bacterial leaf spot is a disease caused by the bacterium Xanthomonas campestris pv. vesicatoria. This disease can cause severe defoliation and reduce fruit quality.',
    
    // Causes - Anthracnose
    'cause.anthracnose.1': 'High humidity levels (>80%)',
    'cause.anthracnose.2': 'Temperature between 25-30°C',
    'cause.anthracnose.3': 'High rainfall',
    'cause.anthracnose.4': 'Plant wounds caused by insects or farming tools',
    'cause.anthracnose.5': 'Poor garden sanitation',
    
    // Solutions - Anthracnose
    'solution.anthracnose.1': 'Spray fungicide containing mancozeb or chlorothalonil every 7-10 days',
    'solution.anthracnose.2': 'Prune and destroy infected plant parts',
    'solution.anthracnose.3': 'Improve drainage to reduce excess moisture',
    'solution.anthracnose.4': 'Rotate crops with non-solanaceae plants',
    'solution.anthracnose.5': 'Use plastic mulch to prevent rain splash',
    'solution.anthracnose.6': 'Apply balanced fertilizer to increase plant resistance',
    
    // Causes - Bacterial Spot
    'cause.bacterialSpot.1': 'High humidity and warm temperatures (24-30°C)',
    'cause.bacterialSpot.2': 'Contaminated irrigation water',
    'cause.bacterialSpot.3': 'Bacteria-infected seeds',
    'cause.bacterialSpot.4': 'Leaf wounds from wind, rain, or insects',
    'cause.bacterialSpot.5': 'Transfer of bacteria through farming tools',
    
    // Solutions - Bacterial Spot
    'solution.bacterialSpot.1': 'Use disease-free or sterilized seeds',
    'solution.bacterialSpot.2': 'Spray copper-based bactericide (copper hydroxide)',
    'solution.bacterialSpot.3': 'Avoid overhead irrigation',
    'solution.bacterialSpot.4': 'Remove and destroy severely infected plants',
    'solution.bacterialSpot.5': 'Crop rotation for at least 2-3 years',
    'solution.bacterialSpot.6': 'Maintain adequate plant spacing for air circulation',
    
    // Chat responses
    'chat.fungicide': 'For controlling fungal diseases on chili plants, here are some recommended fungicides:\n\n1. Mancozeb 80 WP - dosage 2-3 g/liter water\n2. Chlorothalonil 75 WP - dosage 2 g/liter water\n3. Propineb 70 WP - dosage 2-3 g/liter water\n\nApplication instructions:\n- Spray evenly on all plant parts\n- Apply in morning or evening\n- Spray interval: 7-10 days\n- Rotate fungicides to prevent resistance\n\nAlways use PPE (Personal Protective Equipment) during application!',
    'chat.fertilizer': 'Important nutrients to increase chili plant disease resistance:\n\n1. NPK (15:15:15) - 5-10 g/plant every 2 weeks\n2. Organic fertilizer/compost - 2-3 kg/plant as base fertilizer\n3. Calcium (Ca) - prevents blossom end rot, 2-3 g/liter\n4. Biofertilizer - increases soil microorganisms\n\nFertilization tips:\n- Apply fertilizer when soil is moist\n- Avoid over-fertilization\n- Use balanced fertilization according to growth stage',
    'chat.prevention': 'Disease prevention steps for chili plants:\n\n1. Garden sanitation - remove weeds and diseased plant debris\n2. Crop rotation - don\'t plant chili continuously in the same field\n3. Proper spacing - 50-60 cm between plants for air circulation\n4. Good drainage - avoid waterlogging\n5. Use healthy seeds - certified and disease-free\n6. Plastic mulch - prevents soil splash\n7. Regular monitoring - check plants at least 2x per week\n8. Quarantine new plants - separate before mixing\n\nPrevention is always better than cure!',
    'chat.organic': 'Organic/natural chili disease control:\n\n1. Botanical pesticides:\n   - Neem leaf extract\n   - Garlic + chili solution\n   - Betel leaf decoction\n\n2. Biological agents:\n   - Trichoderma sp. for fungi\n   - Bacillus subtilis for bacteria\n   - PGPR (Plant Growth Promoting Rhizobacteria)\n\n3. Cultural methods:\n   - Intercropping with pest-repellent plants\n   - Organic mulch usage\n   - High-quality compost\n\nOrganic approach requires patience but is more environmentally friendly!',
    'chat.default': 'Thank you for your question! For more specific information about this issue, I recommend:\n\n1. Make sure you\'ve identified the disease correctly through the photo feature\n2. Follow the recommended treatment that\'s been provided\n3. Consult with local agricultural extension officers for more detailed treatment\n\nDo you have any other questions I can help with?',
  },
  id: {
    // Dashboard
    'dashboard.tagline': 'Deteksi penyakit cabai dengan cepat dan akurat menggunakan teknologi AI',
    'dashboard.captureButton': 'Ambil/Upload Gambar',
    'dashboard.chatButton': 'Diskusi dengan AI',
    'dashboard.feature1': 'Foto daun cabai yang terserang penyakit',
    'dashboard.feature2': 'Dapatkan hasil diagnosis instan',
    'dashboard.feature3': 'Konsultasi solusi dengan AI',
    
    // Camera Upload
    'camera.title': 'Ambil Gambar Daun Cabai',
    'camera.subtitle': 'Ambil foto yang jelas untuk analisis lebih baik',
    'camera.examplesTitle': 'Contoh Foto',
    'camera.examplesSubtitle': 'Fokus pada daun yang menunjukkan gejala penyakit',
    'camera.takePhoto': 'Ambil Foto',
    'camera.uploadGallery': 'Upload dari Galeri',
    'camera.or': 'atau',
    'camera.tipsTitle': 'Tips Pengambilan Foto:',
    'camera.tip1': 'Pastikan pencahayaan cukup',
    'camera.tip2': 'Fokus pada daun yang terserang penyakit',
    'camera.tip3': 'Ambil foto dari jarak dekat (close-up)',
    'camera.tip4': 'Hindari foto yang blur atau buram',
    'camera.analyzing': 'Menganalisis Gambar...',
    'camera.analyzeButton': 'Analisis Gambar',
    'camera.changeImage': 'Ganti Gambar',
    
    // Results
    'results.title': 'Hasil Diagnosis',
    'results.subtitle': 'Deteksi penyakit dengan AI',
    'results.diseaseDetected': 'Penyakit Terdeteksi',
    'results.accuracy': 'Akurasi',
    'results.causes': 'Penyebab',
    'results.solutions': 'Solusi & Penanganan',
    'results.chatPrompt': 'Butuh informasi lebih detail atau ingin mendiskusikan solusi lainnya?',
    'results.chatButton': 'Diskusi dengan AI Assistant',
    
    // Chatbot
    'chatbot.title': 'AI Assistant',
    'chatbot.subtitle': 'Tanyakan apa saja tentang cabai',
    'chatbot.welcomeWithContext': 'Halo! Saya AI Assistant CHILI. Saya siap membantu Anda dengan informasi lebih lanjut tentang {disease}. Ada yang ingin Anda tanyakan?',
    'chatbot.welcome': 'Halo! Saya AI Assistant CHILI. Saya siap membantu Anda dengan pertanyaan seputar penyakit cabai, cara penanganan, dan tips budidaya. Silakan tanyakan apa saja!',
    'chatbot.placeholder': 'Ketik pertanyaan Anda...',
    'chatbot.aiLabel': 'CHILI AI',
    
    // Diseases
    'disease.anthracnose': 'Antraknosa (Anthracnose)',
    'disease.anthracnose.desc': 'Antraknosa adalah penyakit jamur yang umum menyerang tanaman cabai. Penyakit ini disebabkan oleh jamur Colletotrichum spp. yang menyerang buah, daun, dan batang cabai.',
    'disease.bacterialSpot': 'Bercak Daun Bakteri (Bacterial Leaf Spot)',
    'disease.bacterialSpot.desc': 'Bercak daun bakteri adalah penyakit yang disebabkan oleh bakteri Xanthomonas campestris pv. vesicatoria. Penyakit ini dapat menyebabkan defoliasi berat dan menurunkan kualitas buah.',
    
    // Causes - Anthracnose
    'cause.anthracnose.1': 'Kelembaban udara yang tinggi (>80%)',
    'cause.anthracnose.2': 'Suhu antara 25-30°C',
    'cause.anthracnose.3': 'Curah hujan yang tinggi',
    'cause.anthracnose.4': 'Luka pada tanaman akibat serangga atau alat pertanian',
    'cause.anthracnose.5': 'Sanitasi kebun yang buruk',
    
    // Solutions - Anthracnose
    'solution.anthracnose.1': 'Semprot fungisida berbahan aktif mankozeb atau klorotalonil setiap 7-10 hari',
    'solution.anthracnose.2': 'Pangkas dan musnahkan bagian tanaman yang terinfeksi',
    'solution.anthracnose.3': 'Perbaiki drainase untuk mengurangi kelembaban berlebih',
    'solution.anthracnose.4': 'Rotasi tanaman dengan tanaman non-solanaceae',
    'solution.anthracnose.5': 'Gunakan mulsa plastik untuk mencegah percikan air hujan',
    'solution.anthracnose.6': 'Aplikasikan pupuk berimbang untuk meningkatkan ketahanan tanaman',
    
    // Causes - Bacterial Spot
    'cause.bacterialSpot.1': 'Kelembaban tinggi dan suhu hangat (24-30°C)',
    'cause.bacterialSpot.2': 'Air irigasi yang terkontaminasi',
    'cause.bacterialSpot.3': 'Benih yang terinfeksi bakteri',
    'cause.bacterialSpot.4': 'Luka pada daun akibat angin, hujan, atau serangga',
    'cause.bacterialSpot.5': 'Pemindahan bakteri melalui alat pertanian',
    
    // Solutions - Bacterial Spot
    'solution.bacterialSpot.1': 'Gunakan benih bebas penyakit atau benih yang sudah disterilisasi',
    'solution.bacterialSpot.2': 'Semprot bakterisida berbahan tembaga (copper hydroxide)',
    'solution.bacterialSpot.3': 'Hindari penyiraman dari atas (overhead irrigation)',
    'solution.bacterialSpot.4': 'Buang dan musnahkan tanaman yang terinfeksi parah',
    'solution.bacterialSpot.5': 'Rotasi tanaman minimal 2-3 tahun',
    'solution.bacterialSpot.6': 'Jaga jarak tanam yang cukup untuk sirkulasi udara',
    
    // Chat responses
    'chat.fungicide': 'Untuk pengendalian penyakit jamur pada cabai, beberapa fungisida yang direkomendasikan:\n\n1. Mankozeb 80 WP - dosis 2-3 g/liter air\n2. Klorotalonil 75 WP - dosis 2 g/liter air\n3. Propineb 70 WP - dosis 2-3 g/liter air\n\nCara aplikasi:\n- Semprot secara merata ke seluruh bagian tanaman\n- Lakukan di pagi atau sore hari\n- Interval penyemprotan 7-10 hari\n- Gunakan rotasi fungisida untuk mencegah resistensi\n\nSelalu gunakan APD (Alat Pelindung Diri) saat aplikasi!',
    'chat.fertilizer': 'Nutrisi penting untuk meningkatkan ketahanan tanaman cabai terhadap penyakit:\n\n1. NPK (15:15:15) - 5-10 g/tanaman setiap 2 minggu\n2. Pupuk organik/kompos - 2-3 kg/tanaman sebagai pupuk dasar\n3. Kalsium (Ca) - mencegah busuk ujung buah, 2-3 g/liter\n4. Pupuk hayati - meningkatkan mikroorganisme tanah\n\nTips pemupukan:\n- Berikan pupuk saat tanah lembab\n- Hindari pemupukan berlebihan (over fertilization)\n- Lakukan pemupukan berimbang sesuai fase pertumbuhan',
    'chat.prevention': 'Langkah-langkah pencegahan penyakit pada cabai:\n\n1. Sanitasi kebun - bersihkan gulma dan sisa tanaman sakit\n2. Rotasi tanaman - jangan tanam cabai terus menerus di lahan sama\n3. Jarak tanam tepat - 50-60 cm antar tanaman untuk sirkulasi udara\n4. Drainase baik - hindari genangan air\n5. Gunakan benih sehat - bersertifikat dan bebas penyakit\n6. Mulsa plastik - mencegah percikan air dari tanah\n7. Monitoring rutin - cek tanaman minimal 2x seminggu\n8. Karantina tanaman baru - pisahkan dulu sebelum dicampur\n\nPencegahan selalu lebih baik daripada pengobatan!',
    'chat.organic': 'Pengendalian penyakit cabai secara organik/alami:\n\n1. Pestisida nabati:\n   - Ekstrak daun mimba (neem)\n   - Larutan bawang putih + cabai\n   - Rebusan daun sirih\n\n2. Agen hayati:\n   - Trichoderma sp. untuk jamur\n   - Bacillus subtilis untuk bakteri\n   - PGPR (Plant Growth Promoting Rhizobacteria)\n\n3. Cara budidaya:\n   - Sistem tumpang sari dengan tanaman pengusir hama\n   - Penggunaan mulsa organik\n   - Kompos berkualitas tinggi\n\nPendekatan organik membutuhkan kesabaran tapi lebih ramah lingkungan!',
    'chat.default': 'Terima kasih atas pertanyaannya! Untuk informasi lebih spesifik tentang masalah tersebut, saya sarankan:\n\n1. Pastikan Anda sudah mengidentifikasi penyakit dengan tepat melalui fitur foto\n2. Ikuti rekomendasi penanganan yang sudah diberikan\n3. Konsultasikan dengan penyuluh pertanian setempat untuk penanganan lebih detail\n\nAda pertanyaan lain yang bisa saya bantu?',
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string, replacements?: Record<string, string>): string => {
    let text = translations[language][key as keyof typeof translations['en']] || key;
    
    // Handle replacements like {disease}
    if (replacements) {
      Object.entries(replacements).forEach(([key, value]) => {
        text = text.replace(`{${key}}`, value);
      });
    }
    
    return text;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
