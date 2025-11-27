import React, { useState, useRef, useCallback } from 'react';
import { identifyWaste } from '../services/geminiService';
import type { WasteCategory } from '../types';
import { WasteCategory as WasteCategoryEnum } from '../types';
import { CameraIcon, UploadIcon, SparklesIcon } from './icons';

const ScanSection: React.FC = () => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [result, setResult] = useState<WasteCategory | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsLoading(true);
      setError(null);
      setResult(null);

      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = async () => {
        try {
          const base64String = (reader.result as string).split(',')[1];
          const identifiedCategory = await identifyWaste(base64String, file.type);
          setResult(identifiedCategory);
        } catch (err) {
          setError('No se pudo analizar la imagen. Inténtalo de nuevo.');
        } finally {
          setIsLoading(false);
        }
      };
      reader.onerror = () => {
        setError('Error al leer el archivo.');
        setIsLoading(false);
      };
    }
  }, []);

  const triggerFileSelect = () => fileInputRef.current?.click();

  const resetState = () => {
    setImagePreview(null);
    setResult(null);
    setError(null);
    setIsLoading(false);
    if(fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getRecommendationDetails = (category: WasteCategory) => {
    switch (category) {
      case WasteCategoryEnum.PLASTICO:
        return {
            color: 'text-[#F7D154]',
            container: 'AMARILLO',
            actions: ['Enjuágalo', 'Aplástalo para reducir volumen', 'Deposítalo en el contenedor AMARILLO']
        };
      case WasteCategoryEnum.PAPEL:
        return {
            color: 'text-[#4A90E2]',
            container: 'AZUL',
            actions: ['Asegúrate de que esté limpio y seco', 'Pliega las cajas', 'Deposítalo en el contenedor AZUL']
        };
      case WasteCategoryEnum.VIDRIO:
        return {
            color: 'text-[#45C966]',
            container: 'VERDE',
            actions: ['Quita las tapas o corchos', 'Enjuágalo', 'Deposítalo en el contenedor VERDE']
        };
      case WasteCategoryEnum.METAL:
        return {
            color: 'text-[#A2A2A2]',
            container: 'GRIS',
            actions: ['Enjuágalo si tiene restos de comida', 'Deposítalo en el contenedor GRIS (o Amarillo según comuna)']
        };
      case WasteCategoryEnum.ORGANICO:
        return {
            color: 'text-[#8D5524]',
            container: 'CAFÉ',
            actions: ['Úsalo para compostaje', 'Deposítalo en el contenedor CAFÉ']
        };
      default:
        return {
            color: 'text-warning',
            container: 'BASURA COMÚN',
            actions: ['Este objeto NO es reciclable', 'Deposítalo en la basura común']
        };
    }
  };
  
  const getBorderColor = (category: WasteCategory | null) => {
    if(!category) return 'border-gray-200';
    switch (category) {
        case WasteCategoryEnum.PLASTICO: return 'border-[#F7D154] bg-yellow-50';
        case WasteCategoryEnum.PAPEL: return 'border-[#4A90E2] bg-blue-50';
        case WasteCategoryEnum.VIDRIO: return 'border-[#45C966] bg-green-50';
        case WasteCategoryEnum.METAL: return 'border-[#A2A2A2] bg-gray-100';
        case WasteCategoryEnum.ORGANICO: return 'border-[#8D5524] bg-orange-50';
        case WasteCategoryEnum.NO_RECICLABLE: return 'border-warning bg-red-50';
        default: return 'border-gray-200';
    }
  }


  return (
    <div className="flex flex-col items-center justify-center text-center h-full">
      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      {!imagePreview && (
        <div className="w-full max-w-md p-8 bg-white rounded-3xl shadow-lg flex flex-col items-center border border-gray-100">
          <div className="bg-swans-down p-6 rounded-full mb-6">
            <CameraIcon className="w-12 h-12 text-emerald" />
          </div>
          <h2 className="text-2xl font-bold text-heavy-metal mb-2">Escanear Residuo</h2>
          <p className="text-gray-500 mb-8">Toma una foto para identificar el residuo y saber dónde reciclarlo.</p>
          <button
            onClick={triggerFileSelect}
            className="w-full bg-emerald text-white font-bold py-4 px-6 rounded-2xl hover:bg-emerald/90 transition-all transform hover:scale-105 flex items-center justify-center space-x-2 shadow-md"
            disabled={isLoading}
          >
            <UploadIcon className="w-6 h-6" />
            <span>Tomar Foto</span>
          </button>
        </div>
      )}

      {imagePreview && (
        <div className="w-full max-w-md flex flex-col items-center animate-fade-in-up">
          <div className="relative w-48 h-48 mb-6 rounded-2xl overflow-hidden shadow-md border-4 border-white">
            <img src={imagePreview} alt="Vista previa del residuo" className="w-full h-full object-cover" />
            {isLoading && (
              <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center">
                <SparklesIcon className="w-10 h-10 text-emerald animate-pulse" />
                <p className="text-white mt-2 font-semibold text-sm">Analizando...</p>
              </div>
            )}
          </div>

          {result && (
             <div className={`w-full p-6 rounded-2xl shadow-lg border-l-8 text-left ${getBorderColor(result)}`}>
                 <p className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-1">Tipo detectado</p>
                 <h3 className="text-3xl font-bold text-heavy-metal mb-4">{result}</h3>
                 
                 <div className="bg-white/60 p-4 rounded-xl">
                    <p className="font-bold text-gray-800 mb-2">Recomendación:</p>
                    <ul className="space-y-2">
                        {getRecommendationDetails(result).actions.map((action, idx) => (
                            <li key={idx} className="flex items-start text-gray-700">
                                <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-emerald rounded-full flex-shrink-0"></span>
                                {action}
                            </li>
                        ))}
                    </ul>
                 </div>
             </div>
          )}

          {error && <p className="text-warning font-bold mt-4 bg-red-100 p-3 rounded-lg w-full">{error}</p>}
          
          <button
            onClick={resetState}
            className="mt-6 bg-heavy-metal text-white font-bold py-3 px-8 rounded-xl hover:bg-gray-800 transition-transform transform hover:scale-105 shadow-lg"
          >
            Escanear Otro
          </button>
        </div>
      )}
    </div>
  );
};

export default ScanSection;