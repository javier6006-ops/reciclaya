import React from 'react';
import type { Section } from '../types';
import { CameraIcon, MapPinIcon, TrophyIcon, BookOpenIcon } from './icons';

interface BottomNavProps {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-1/4 pt-2 pb-1 transition-colors duration-200 ${
      isActive ? 'text-emerald' : 'text-gray-500 hover:text-emerald'
    }`}
  >
    {icon}
    <span className={`text-xs font-medium mt-1 ${isActive ? 'font-bold' : ''}`}>{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ activeSection, setActiveSection }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.1)] flex justify-around h-16 border-t border-gray-200 z-50">
      <NavItem
        label="Escanear"
        icon={<CameraIcon className="w-6 h-6" />}
        isActive={activeSection === 'scan'}
        onClick={() => setActiveSection('scan')}
      />
      <NavItem
        label="Puntos"
        icon={<MapPinIcon className="w-6 h-6" />}
        isActive={activeSection === 'map'}
        onClick={() => setActiveSection('map')}
      />
      <NavItem
        label="Progreso"
        icon={<TrophyIcon className="w-6 h-6" />}
        isActive={activeSection === 'progress'}
        onClick={() => setActiveSection('progress')}
      />
      <NavItem
        label="Guía"
        icon={<BookOpenIcon className="w-6 h-6" />}
        isActive={activeSection === 'guide'}
        onClick={() => setActiveSection('guide')}
      />
    </nav>
  );
};

export default BottomNav;
