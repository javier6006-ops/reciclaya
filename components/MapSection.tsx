import React, { useState, useEffect } from 'react';
import type { Geolocation } from '../types';
import { MapPinIcon, GlobeAltIcon } from './icons';

// Database from MVP Requirements
const POINTS_DB = [
  {
    id: 1,
    nombre: "Punto Limpio Vitacura",
    direccion: "Av. Américo Vespucio 1201, Vitacura",
    lat: -33.383411,
    lng: -70.579515,
    acepta: ["Papel", "Plástico", "Vidrio", "Metal"]
  },
  {
    id: 2,
    nombre: "Punto Limpio Las Condes",
    direccion: "Av. Las Condes 13451",
    lat: -33.365024,
    lng: -70.507610,
    acepta: ["Vidrio", "Papel", "Cartón", "PET"]
  },
  {
    id: 3,
    nombre: "Punto Limpio Providencia",
    direccion: "Av. Tobalaba 1000",
    lat: -33.434147,
    lng: -70.580214,
    acepta: ["Vidrio", "Plástico"]
  },
  {
    id: 4,
    nombre: "Punto Limpio Ñuñoa Plaza Egaña",
    direccion: "Av. Ossa 123",
    lat: -33.463312,
    lng: -70.565010,
    acepta: ["Plástico", "Metal", "Papel"]
  },
  {
    id: 5,
    nombre: "Punto Limpio Santiago Centro",
    direccion: "Av. Matta 700",
    lat: -33.455412,
    lng: -70.648520,
    acepta: ["Vidrio", "Plástico", "Metal", "Papel"]
  }
];

const MapSection: React.FC = () => {
  const [location, setLocation] = useState<Geolocation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('La geolocalización no es soportada por tu navegador.');
      setLoading(false);
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setLoading(false);
        },
        () => {
          setError('No se pudo obtener tu ubicación. Mostrando puntos de Santiago por defecto.');
          setLoading(false);
        }
      );
    }
  }, []);

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-2xl font-bold mb-4 text-center">Puntos Limpios</h2>
      
      {/* Mock Map Visual */}
      <div className="bg-gray-200 w-full h-56 rounded-2xl mb-6 flex flex-col items-center justify-center shadow-inner border-2 border-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Image_created_with_a_mobile_phone.png/1200px-Image_created_with_a_mobile_phone.png')] bg-cover bg-center"></div>
        <GlobeAltIcon className="w-12 h-12 text-emerald z-10" />
        <p className="text-heavy-metal font-bold z-10 mt-2">Mapa Interactivo</p>
        <p className="text-xs text-gray-600 z-10">(Vista Previa MVP)</p>
      </div>

      <div className="flex-grow overflow-y-auto pb-20">
        <ul className="space-y-4">
          {POINTS_DB.map((point) => (
            <li key={point.id} className="bg-white p-5 rounded-xl shadow-md border-l-4 border-emerald flex flex-col">
              <div className="flex items-start justify-between mb-2">
                 <div>
                    <h3 className="font-bold text-lg text-heavy-metal">{point.nombre}</h3>
                    <p className="text-gray-500 text-sm flex items-center mt-1">
                        <MapPinIcon className="w-4 h-4 mr-1" />
                        {point.direccion}
                    </p>
                 </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {point.acepta.map((material, idx) => (
                    <span key={idx} className="px-2 py-1 bg-swans-down text-emerald text-xs font-semibold rounded-md">
                        {material}
                    </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MapSection;