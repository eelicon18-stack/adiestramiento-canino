import React from 'react';
import { AppView } from '../types';

interface MobileBottomBarProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  hasPlan: boolean;
  onOpenChat: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  currentView,
  setCurrentView,
  hasPlan,
  onOpenChat,
}) => {
  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 bg-[#fbf9f8] border-t border-[#dbc2b0]/50 shadow-[0px_-4px_20px_rgba(51,51,51,0.06)] flex justify-around items-center h-[72px] px-2">
      {/* Home */}
      <button
        onClick={() => setCurrentView('landing')}
        className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-xl transition-all active:scale-90 ${
          currentView === 'landing'
            ? 'bg-[#f28c28] text-white shadow-sm'
            : 'text-[#554336] hover:bg-[#e4e2e1]'
        }`}
      >
        <span className="material-symbols-outlined text-[22px]">home</span>
        <span className="font-['Inter'] text-[11px] font-semibold mt-0.5">Inicio</span>
      </button>

      {/* Questionnaire / Plan */}
      <button
        onClick={() => setCurrentView(hasPlan ? 'my-plan' : 'questionnaire')}
        className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-xl transition-all active:scale-90 ${
          currentView === 'my-plan' || currentView === 'questionnaire'
            ? 'bg-[#f28c28] text-white shadow-sm'
            : 'text-[#554336] hover:bg-[#e4e2e1]'
        }`}
      >
        <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
          assignment
        </span>
        <span className="font-['Inter'] text-[11px] font-semibold mt-0.5">Mi Plan</span>
      </button>

      {/* Progreso */}
      <button
        onClick={() => setCurrentView(hasPlan ? 'progress' : 'questionnaire')}
        className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-xl transition-all active:scale-90 ${
          currentView === 'progress'
            ? 'bg-[#f28c28] text-white shadow-sm'
            : 'text-[#554336] hover:bg-[#e4e2e1]'
        }`}
      >
        <span className="material-symbols-outlined text-[22px]">auto_graph</span>
        <span className="font-['Inter'] text-[11px] font-semibold mt-0.5">Progreso</span>
      </button>

      {/* AI Chat */}
      <button
        onClick={onOpenChat}
        className="flex flex-col items-center justify-center px-3 py-1.5 rounded-xl text-[#3b6934] hover:bg-[#b9eeab]/40 transition-all active:scale-90"
      >
        <div className="relative">
          <span className="material-symbols-outlined text-[22px]">psychology</span>
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#f28c28] rounded-full animate-ping"></span>
        </div>
        <span className="font-['Inter'] text-[11px] font-semibold mt-0.5">Experto IA</span>
      </button>
    </nav>
  );
};
