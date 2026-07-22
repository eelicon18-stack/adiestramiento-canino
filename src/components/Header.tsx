import React from 'react';
import { User } from 'firebase/auth';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  hasPlan: boolean;
  dogName?: string;
  user?: User | null;
  onLogin?: () => void;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  hasPlan,
  dogName = 'tu perro',
  user,
  onLogin,
  onLogout,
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
        <div className="hidden md:flex gap-5 items-center">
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

          {/* User Profile / Google Sign In */}
          {user ? (
            <div className="flex items-center gap-2 bg-[#f0eded] px-3 py-1.5 rounded-full border border-[#dbc2b0]/50">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || 'Usuario'} className="w-6 h-6 rounded-full" />
              ) : (
                <span className="material-symbols-outlined text-[18px] text-[#3b6934]">account_circle</span>
              )}
              <span className="font-['Inter'] text-xs font-semibold text-[#554336] max-w-[120px] truncate">
                {user.displayName || user.email}
              </span>
              <button
                onClick={onLogout}
                title="Cerrar sesión"
                className="text-[#554336] hover:text-[#914d00] ml-1 flex items-center"
              >
                <span className="material-symbols-outlined text-[16px]">logout</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onLogin}
              className="bg-white hover:bg-[#f6f3f2] text-[#554336] border border-[#dbc2b0] px-3.5 py-1.5 rounded-xl font-['Inter'] text-xs font-semibold transition-all flex items-center gap-2 shadow-2xs"
            >
              <svg className="w-4 h-4" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
              </svg>
              <span>Conectar Google</span>
            </button>
          )}

          <button
            onClick={() => setCurrentView('questionnaire')}
            className="bg-[#f28c28] text-white hover:bg-[#d9771c] active:scale-95 px-4 py-2 rounded-xl font-['Montserrat'] text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <span>Empieza Ahora</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>

        {/* Mobile Header Button */}
        <div className="md:hidden flex items-center gap-2">
          {user ? (
            <button
              onClick={onLogout}
              className="text-xs font-['Inter'] text-[#554336] underline"
            >
              Salir
            </button>
          ) : (
            <button
              onClick={onLogin}
              className="bg-white border border-[#dbc2b0] text-[#554336] text-xs px-2.5 py-1 rounded-lg font-['Inter'] font-semibold flex items-center gap-1"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
              </svg>
              <span>Google</span>
            </button>
          )}
          <button
            onClick={() => setCurrentView('questionnaire')}
            className="bg-[#f28c28] text-white text-xs px-3 py-1.5 rounded-lg font-['Montserrat'] font-semibold active:scale-95 transition-transform"
          >
            Plan
          </button>
        </div>
      </nav>
    </header>
  );
};
