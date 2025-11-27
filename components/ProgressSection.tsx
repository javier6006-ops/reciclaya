import React from 'react';
import { TrophyIcon, StarIcon, ShieldCheckIcon, TrashIcon, GiftIcon } from './icons';

const ProgressSection: React.FC = () => {
  const user = {
    level: 5,
    points: 1250,
    progress: 60, // percentage
  };

  const medals = [
    { id: 1, name: 'Primer Reciclaje', icon: <TrashIcon />, earned: true },
    { id: 2, name: 'Rey del Plástico', icon: <StarIcon />, earned: true },
    { id: 3, name: 'Maestro del Papel', icon: <StarIcon />, earned: true },
    { id: 4, name: 'Guardián del Vidrio', icon: <ShieldCheckIcon />, earned: true },
    { id: 5, name: 'Eco-Amigo', icon: <GiftIcon />, earned: false },
    { id: 6, name: 'Semana Perfecta', icon: <StarIcon />, earned: false },
  ];

  return (
    <div className="flex flex-col items-center w-full">
      <h2 className="text-2xl font-bold mb-6 text-center">Mi Progreso</h2>
      
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg mb-6 text-center">
        <TrophyIcon className="w-12 h-12 mx-auto text-emerald mb-2" />
        <p className="text-lg text-gray-600">Nivel {user.level}</p>
        <p className="text-4xl font-bold text-heavy-metal my-1">{user.points.toLocaleString()} PTS</p>
        
        <div className="w-full bg-gray-200 rounded-full h-4 my-4 overflow-hidden">
          <div
            className="bg-emerald h-4 rounded-full"
            style={{ width: `${user.progress}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-500">
          {(2000 - user.points).toLocaleString()} puntos para el siguiente nivel
        </p>
      </div>
      
      <div className="w-full max-w-md">
        <h3 className="text-xl font-bold mb-4">Medallas Obtenidas</h3>
        <div className="grid grid-cols-3 gap-4">
          {medals.map(medal => (
            <div
              key={medal.id}
              className={`flex flex-col items-center p-4 rounded-xl text-center transition-opacity ${
                medal.earned ? 'bg-white shadow-md' : 'bg-gray-200 opacity-60'
              }`}
            >
              <div className={`w-12 h-12 ${medal.earned ? 'text-emerald' : 'text-gray-500'}`}>
                {medal.icon}
              </div>
              <p className={`mt-2 text-xs font-semibold ${medal.earned ? 'text-heavy-metal' : 'text-gray-600'}`}>
                {medal.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressSection;
