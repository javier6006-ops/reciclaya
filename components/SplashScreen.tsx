import React from 'react';
import { LogoIcon } from './icons';

interface SplashScreenProps {
  onStart: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen w-full bg-swans-down flex flex-col items-center justify-center text-heavy-metal p-8">
      <div className="text-center animate-fade-in-up">
        <div className="mb-6 inline-block">
             <LogoIcon className="w-32 h-32 drop-shadow-xl" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">ReciclaYA</h1>
        <p className="text-xl text-gray-600 font-medium">
          Reciclar nunca fue tan simple
        </p>
      </div>
      <button
        onClick={onStart}
        className="absolute bottom-20 bg-emerald text-white font-bold py-4 px-12 rounded-full shadow-lg hover:bg-green-600 transition-all transform hover:scale-105"
      >
        Comenzar
      </button>
    </div>
  );
};

export default SplashScreen;