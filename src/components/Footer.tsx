import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-10 mt-16 bg-[#ffffff] border-t border-[#dbc2b0]/40">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-6 md:px-8 gap-6 max-w-[1200px] mx-auto">
        <div className="space-y-3 max-w-lg">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#f28c28] flex items-center justify-center text-white text-xs">
              <span className="material-symbols-outlined text-[14px] fill-1">pets</span>
            </div>
            <span className="font-['Montserrat'] text-lg font-bold text-[#914d00]">BarkAI</span>
          </div>
          <p className="font-['Inter'] text-xs text-[#554336] leading-relaxed">
            © 2026 BarkAI. Professional AI-assisted pet training & positive reinforcement methods.
          </p>
          <p className="font-['Inter'] text-[11px] text-[#554336]/80 italic border-l-2 border-[#dbc2b0] pl-3 py-0.5">
            Esta herramienta utiliza IA para proporcionar pautas generales de adiestramiento basadas en refuerzo positivo. No sustituye la evaluación presencial de un profesional veterinario o etólogo titulado.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs text-[#554336]">
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#914d00] transition-colors">Términos de Servicio</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#914d00] transition-colors">Política de Privacidad</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#914d00] transition-colors">Aviso de IA</a>
        </div>
      </div>
    </footer>
  );
};
