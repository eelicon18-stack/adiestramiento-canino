import React from 'react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  hasPlan: boolean;
  dogName?: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  hasPlan,
  dogName = 'tu perro',
}) => {
  return (
    <header className="w-full sticky top-0 z-50 bg-[#fbf9f8] shadow-[0px_4px_20px_rgba(51,51,51,0.06)] border-b border-[#dbc2b0]/30 transition-all">
      <nav className="flex justify-between items-center px-4 sm:px-6 md:px-8 py-3.5 w-full max-w-[1200px] mx-auto">
        {/* Logo */}
        <button
          onClick={() => setCurrentView('landing')}
          className="flex items-center gap-2.5 group text-left focus:outline-none"
        >
          <div className="relative w-10 h-10 rounded-full bg-[#f28c28] flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
            <span className="material-symbols-outlined fill-1 text-[22px]">pets</span>
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#3b6934] rounded-full border-2 border-white flex items-center justify-center text-[10px] text-white">
              <span className="material-symbols-outlined text-[10px]">psychology</span>
            </div>
          </div>
          <span className="font-['Montserrat'] text-2xl font-bold text-[#914d00] tracking-tight">
            Bark<span className="text-[#3b6934]">AI</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-6 items-center">
          <button
            onClick={() => setCurrentView('landing')}
            className={`font-['Inter'] text-sm font-semibold transition-colors ${
              currentView === 'landing'
                ? 'text-[#914d00] border-b-2 border-[#f28c28] pb-0.5'
                : 'text-[#554336] hover:text-[#914d00]'
            }`}
          >
            Inicio
          </button>
          
          <button
            onClick={() => setCurrentView('questionnaire')}
            className={`font-['Inter'] text-sm font-semibold transition-colors ${
              currentView === 'questionnaire'
                ? 'text-[#914d00] border-b-2 border-[#f28c28] pb-0.5'
                : 'text-[#554336] hover:text-[#914d00]'
            }`}
          >
            Crear Plan
          </button>

          {hasPlan && (
            <button
              onClick={() => setCurrentView('my-plan')}
              className={`font-['Inter'] text-sm font-semibold transition-colors ${
                currentView === 'my-plan'
                  ? 'text-[#914d00] border-b-2 border-[#f28c28] pb-0.5'
                  : 'text-[#554336] hover:text-[#914d00]'
              }`}
            >
              Plan de {dogName}
            </button>
          )}

          {hasPlan && (
            <button
              onClick={() => setCurrentView('progress')}
              className={`font-['Inter'] text-sm font-semibold transition-colors ${
                currentView === 'progress'
                  ? 'text-[#914d00] border-b-2 border-[#f28c28] pb-0.5'
                  : 'text-[#554336] hover:text-[#914d00]'
              }`}
            >
              Progreso
            </button>
          )}

          <button
            onClick={() => setCurrentView('questionnaire')}
            className="bg-[#f28c28] text-white hover:bg-[#d9771c] active:scale-95 px-5 py-2 rounded-xl font-['Montserrat'] text-sm font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <span>Empieza Ahora</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>

        {/* Mobile Header Button */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setCurrentView('questionnaire')}
            className="bg-[#f28c28] text-white text-xs px-3.5 py-1.5 rounded-lg font-['Montserrat'] font-semibold active:scale-95 transition-transform"
          >
            Get Started
          </button>
        </div>
      </nav>
    </header>
  );
};
