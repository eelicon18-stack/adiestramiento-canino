import React, { useState } from 'react';
import { AppView } from '../types';
import { happyOwnersTestimonials } from '../data/mockData';

interface HeroLandingProps {
  onStartQuestionnaire: () => void;
  onViewSamplePlan?: () => void;
}

export const HeroLanding: React.FC<HeroLandingProps> = ({
  onStartQuestionnaire,
  onViewSamplePlan,
}) => {
  const [activePreviewDay, setActivePreviewDay] = useState<number>(3);

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 space-y-16 md:space-y-24 py-6 md:py-10">
      {/* Hero Section: Asymmetric Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center pt-2">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#b9eeab] text-[#3f6d38] px-3.5 py-1.5 rounded-full font-['Inter'] text-xs font-semibold shadow-xs">
            <span className="material-symbols-outlined text-[18px] fill-1">verified</span>
            <span>Más de 500 dueños felices</span>
          </div>

          <h1 className="font-['Montserrat'] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1b1c1c] tracking-tight leading-[1.15]">
            Soluciona los problemas de conducta de tu perro en{' '}
            <span className="text-[#f28c28] underline decoration-[#f28c28]/30 underline-offset-4">
              7 días
            </span>
            .
          </h1>

          <p className="font-['Inter'] text-base sm:text-lg text-[#554336] leading-relaxed max-w-xl">
            Planes personalizados creados por IA y etólogos profesionales por solo{' '}
            <span className="font-bold text-[#1b1c1c]">4.95€</span>. Refuerzo positivo garantizado.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2 items-stretch sm:items-center">
            <button
              onClick={onStartQuestionnaire}
              className="bg-[#f28c28] text-white px-8 py-4 rounded-2xl font-['Montserrat'] text-lg font-bold shadow-lg hover:bg-[#d9771c] hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Crear mi Plan de 7 Días</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>

            <div className="flex -space-x-3 items-center justify-center sm:justify-start pt-2 sm:pt-0">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120"
                alt="Owner profile"
                className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-xs"
              />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"
                alt="Owner profile"
                className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-xs"
              />
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
                alt="Owner profile"
                className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-xs"
              />
              <span className="pl-5 font-['Inter'] text-xs font-semibold text-[#554336]">
                +500 otros
              </span>
            </div>
          </div>
        </div>

        {/* Hero Image Showcase */}
        <div className="relative">
          <div className="absolute -top-10 -right-10 w-72 h-72 bg-[#f28c28]/15 rounded-full blur-3xl -z-10"></div>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl floating-interaction aspect-[4/5] sm:aspect-square border border-[#dbc2b0]/30">
            <img
              className="w-full h-full object-cover"
              alt="Happy Labrador with owner in living room"
              src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-white/40 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-[#3b6934] rounded-full animate-ping"></div>
                <div className="flex-1">
                  <span className="font-['Inter'] text-xs font-bold text-[#3b6934] block">
                    Plan de Max generado
                  </span>
                  <span className="font-['Inter'] text-[11px] text-[#554336]">
                    Objetivo: Eliminar el tirón de correa • Hace 2m
                  </span>
                </div>
                {onViewSamplePlan && (
                  <button
                    onClick={onViewSamplePlan}
                    className="bg-[#fbf9f8] text-[#914d00] hover:bg-[#ffdcc3] px-3 py-1 rounded-lg text-xs font-['Montserrat'] font-semibold transition-colors"
                  >
                    Ver Plan
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <h2 className="font-['Montserrat'] text-2xl md:text-3xl font-bold text-[#1b1c1c]">
            Tecnología punta para el mejor amigo
          </h2>
          <p className="font-['Inter'] text-sm md:text-base text-[#554336]">
            Unimos la ciencia del comportamiento animal con inteligencia artificial y apoyo experto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="bg-[#f6f3f2] p-8 rounded-3xl border border-[#dbc2b0]/60 floating-interaction space-y-4">
            <div className="w-12 h-12 bg-[#f28c28] rounded-2xl flex items-center justify-center text-white shadow-sm">
              <span className="material-symbols-outlined text-[28px] fill-1">psychology</span>
            </div>
            <h3 className="font-['Montserrat'] text-xl font-bold text-[#1b1c1c]">Análisis por IA</h3>
            <p className="font-['Inter'] text-sm text-[#554336] leading-relaxed">
              Nuestra IA procesa los síntomas de conducta de tu mascota para identificar la raíz del problema de forma instantánea.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-[#f6f3f2] p-8 rounded-3xl border border-[#dbc2b0]/60 floating-interaction space-y-4">
            <div className="w-12 h-12 bg-[#3b6934] rounded-2xl flex items-center justify-center text-white shadow-sm">
              <span className="material-symbols-outlined text-[28px] fill-1">favorite</span>
            </div>
            <h3 className="font-['Montserrat'] text-xl font-bold text-[#1b1c1c]">Refuerzo Positivo</h3>
            <p className="font-['Inter'] text-sm text-[#554336] leading-relaxed">
              Basado estrictamente en métodos de bienestar animal. Sin castigos, solo comunicación efectiva y premios.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-[#f6f3f2] p-8 rounded-3xl border border-[#dbc2b0]/60 floating-interaction space-y-4">
            <div className="w-12 h-12 bg-[#426657] rounded-2xl flex items-center justify-center text-white shadow-sm">
              <span className="material-symbols-outlined text-[28px] fill-1">bolt</span>
            </div>
            <h3 className="font-['Montserrat'] text-xl font-bold text-[#1b1c1c]">Resultados Inmediatos</h3>
            <p className="font-['Inter'] text-sm text-[#554336] leading-relaxed">
              Empieza a ver cambios en la interacción desde el primer día con ejercicios de solo 15 minutos diarios.
            </p>
          </div>
        </div>
      </section>

      {/* Specialized Problem / Solution Section */}
      <section className="bg-[#e4e2e1] rounded-[32px] overflow-hidden shadow-sm border border-[#dbc2b0]/40">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Problem */}
          <div className="p-8 md:p-12 space-y-6 border-b lg:border-b-0 lg:border-r border-[#dbc2b0]">
            <div className="flex items-center gap-2 text-[#ba1a1a]">
              <span className="material-symbols-outlined text-[22px]">warning</span>
              <span className="font-['Inter'] text-xs font-bold uppercase tracking-wider">El Problema</span>
            </div>
            <h2 className="font-['Montserrat'] text-2xl md:text-3xl font-bold text-[#1b1c1c]">
              Estrés, ladridos y frustración diaria.
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-[#554336] font-['Inter'] text-sm md:text-base">
                <span className="material-symbols-outlined text-[#ba1a1a] mt-0.5">close</span>
                <span>Ladridos excesivos en casa o al pasear ante otros perros.</span>
              </li>
              <li className="flex items-start gap-3 text-[#554336] font-['Inter'] text-sm md:text-base">
                <span className="material-symbols-outlined text-[#ba1a1a] mt-0.5">close</span>
                <span>Destrucción de muebles u objetos personales cuando se queda solo.</span>
              </li>
              <li className="flex items-start gap-3 text-[#554336] font-['Inter'] text-sm md:text-base">
                <span className="material-symbols-outlined text-[#ba1a1a] mt-0.5">close</span>
                <span>Ansiedad por separación, tirones constantes de correa y falta de atención.</span>
              </li>
            </ul>
          </div>

          {/* Solution */}
          <div className="bg-white p-8 md:p-12 space-y-6">
            <div className="flex items-center gap-2 text-[#3b6934]">
              <span className="material-symbols-outlined fill-1 text-[22px]">check_circle</span>
              <span className="font-['Inter'] text-xs font-bold uppercase tracking-wider">La Solución BarkAI</span>
            </div>
            <h2 className="font-['Montserrat'] text-2xl md:text-3xl font-bold text-[#1b1c1c]">
              Un perro equilibrado y una convivencia feliz.
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-[#1b1c1c] font-['Inter'] text-sm md:text-base">
                <span className="material-symbols-outlined text-[#3b6934] fill-1 mt-0.5">check_circle</span>
                <span>Pautas de calma personalizadas paso a paso para cada día.</span>
              </li>
              <li className="flex items-start gap-3 text-[#1b1c1c] font-['Inter'] text-sm md:text-base">
                <span className="material-symbols-outlined text-[#3b6934] fill-1 mt-0.5">check_circle</span>
                <span>Sustitución de conductas no deseadas por hábitos positivos.</span>
              </li>
              <li className="flex items-start gap-3 text-[#1b1c1c] font-['Inter'] text-sm md:text-base">
                <span className="material-symbols-outlined text-[#3b6934] fill-1 mt-0.5">check_circle</span>
                <span>Asesoría 24/7 con nuestro chat asistido por IA etológica.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7-Day Tracker Preview Component */}
      <section className="bg-[#f6f3f2] rounded-[32px] p-6 md:p-10 border border-[#dbc2b0]/60 space-y-8">
        <div className="text-center space-y-1">
          <h2 className="font-['Montserrat'] text-xl md:text-2xl font-bold text-[#1b1c1c]">
            Tu camino al éxito
          </h2>
          <p className="font-['Inter'] text-xs text-[#554336] uppercase tracking-widest font-medium">
            Visualiza tu Plan de 7 Días
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto px-2 md:px-6 py-4">
          {/* Progress Line */}
          <div className="absolute h-1.5 bg-[#e4e2e1] left-6 right-6 top-1/2 -translate-y-1/2 z-0 rounded-full"></div>
          <div
            className="absolute h-1.5 bg-[#3b6934] left-6 top-1/2 -translate-y-1/2 z-0 rounded-full transition-all duration-700"
            style={{ width: `${((activePreviewDay - 1) / 6) * 100}%` }}
          ></div>

          {/* Days */}
          <div className="relative z-10 flex justify-between items-center">
            {[1, 2, 3, 4, 7].map((dayNum) => {
              const isCompleted = dayNum < activePreviewDay;
              const isActive = dayNum === activePreviewDay;

              return (
                <button
                  key={dayNum}
                  onClick={() => setActivePreviewDay(dayNum)}
                  className="flex flex-col items-center gap-2 group focus:outline-none"
                >
                  {isCompleted ? (
                    <div className="w-10 h-10 rounded-full bg-[#3b6934] text-white flex items-center justify-center shadow-md transition-transform group-hover:scale-110">
                      <span className="material-symbols-outlined text-[20px]">check</span>
                    </div>
                  ) : isActive ? (
                    <div className="w-12 h-12 rounded-full border-4 border-[#f28c28] bg-white flex items-center justify-center shadow-xl scale-110">
                      <span className="w-3.5 h-3.5 bg-[#f28c28] rounded-full animate-ping"></span>
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#e4e2e1] text-[#554336] flex items-center justify-center font-bold text-sm transition-transform group-hover:scale-105">
                      {dayNum}
                    </div>
                  )}

                  <span
                    className={`font-['Inter'] text-xs font-semibold ${
                      isActive
                        ? 'text-[#f28c28] font-bold'
                        : isCompleted
                        ? 'text-[#3b6934]'
                        : 'text-[#554336]'
                    }`}
                  >
                    {isActive ? 'Hoy' : `Día ${dayNum}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Day Preview Card */}
        <div className="bg-white p-6 rounded-2xl border border-[#dbc2b0]/50 max-w-xl mx-auto shadow-sm space-y-3 text-center">
          <div className="inline-block px-3 py-1 bg-[#ffdcc3] text-[#6e3900] rounded-full text-xs font-['Montserrat'] font-bold">
            Vista Previa: Día {activePreviewDay}
          </div>
          <h3 className="font-['Montserrat'] text-lg font-bold text-[#1b1c1c]">
            {activePreviewDay === 1 && "Día 1: Enfoque Inicial y Respuesta al Nombre"}
            {activePreviewDay === 2 && "Día 2: Conexión Visual Voluntaria"}
            {activePreviewDay === 3 && "Día 3: El Caminado Inicial Tranquilo sin Tirones"}
            {activePreviewDay === 4 && "Día 4: Control de Impulsos ante Distracciones"}
            {activePreviewDay === 7 && "Día 7: Consolidación y Convivencia en Armonía"}
          </h3>
          <p className="font-['Inter'] text-sm text-[#554336]">
            {activePreviewDay === 1 && "Entrenamos la respuesta inmediata al nombre en interiores con premios de alto valor."}
            {activePreviewDay === 2 && "Enseñamos al perro a buscar contacto visual espontáneo antes de recibir recompensas."}
            {activePreviewDay === 3 && "Pautas para detener la marcha ante la tensión de la correa y girar de dirección."}
            {activePreviewDay === 4 && "Ejercicios de calma en el portal y ante ruidos cotidianos."}
            {activePreviewDay === 7 && "Evaluación del progreso de 7 días y establecimiento de la rutina definitiva."}
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="font-['Montserrat'] text-2xl md:text-3xl font-bold text-[#1b1c1c]">
            Historias de éxito reales
          </h2>
          <p className="font-['Inter'] text-sm text-[#554336]">
            Dueños que han transformado la conducta de sus mascotas en 7 días.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {happyOwnersTestimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-[#dbc2b0]/50 shadow-sm space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex gap-1 text-[#f28c28]">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined fill-1 text-[18px]">star</span>
                  ))}
                </div>
                <p className="font-['Inter'] text-sm text-[#1b1c1c] italic leading-relaxed">
                  "{t.text}"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-[#f0eded]">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-['Montserrat'] text-sm font-bold text-[#1b1c1c]">{t.name}</h4>
                  <span className="font-['Inter'] text-xs text-[#554336]">{t.breed}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Widget */}
      <section className="flex flex-col items-center text-center space-y-6 py-8 bg-[#f6f3f2] rounded-[32px] p-8 border border-[#dbc2b0]/60">
        <h2 className="font-['Montserrat'] text-2xl sm:text-3xl font-bold text-[#1b1c1c] max-w-2xl leading-tight">
          ¿Listo para transformar vuestro vínculo por solo{' '}
          <span className="text-[#3b6934]">4.95€</span>?
        </h2>
        <button
          onClick={onStartQuestionnaire}
          className="bg-[#f28c28] text-white px-10 py-5 rounded-2xl font-['Montserrat'] text-xl font-bold shadow-lg hover:shadow-2xl hover:-translate-y-1 active:scale-95 transition-all flex items-center gap-2"
        >
          <span>Crear mi Plan de 7 Días Ahora</span>
          <span className="material-symbols-outlined text-[24px]">arrow_forward</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#3b6934] fill-1 text-[20px]">shield</span>
          <span className="font-['Inter'] text-xs font-semibold text-[#554336]">
            Pago 100% seguro y garantizado • Acceso instantáneo
          </span>
        </div>
      </section>
    </div>
  );
};
