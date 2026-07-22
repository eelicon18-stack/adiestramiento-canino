import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { DogPlan } from '../types';
import { addJournalEntryToFirestore, getUserJournalFromFirestore } from '../lib/firebase';

interface ProgressViewProps {
  plan: DogPlan;
  onOpenChat: () => void;
  user?: User | null;
}

export const ProgressView: React.FC<ProgressViewProps> = ({ plan, onOpenChat, user }) => {
  const [journalText, setJournalText] = useState('');
  const [journalEntries, setJournalEntries] = useState<
    Array<{ date: string; text: string; mood: string }>
  >([
    {
      date: 'Ayer',
      text: `${plan.dogName} respondió muy bien al juego del nombre en la cocina. Recibió 8 premios de pechuga de pavo.`,
      mood: '😊 Calmado',
    },
  ]);

  // Load user journal from Firestore if logged in
  useEffect(() => {
    if (user?.uid) {
      getUserJournalFromFirestore(user.uid).then((entries) => {
        if (entries && entries.length > 0) {
          setJournalEntries(entries);
        }
      });
    }
  }, [user]);

  const completedCount = plan.days.filter((d) => d.status === 'completed').length;
  const progressPercent = Math.round((completedCount / 7) * 100);

  const handleAddJournal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalText.trim()) return;

    const newEntry = {
      date: 'Hoy',
      text: journalText.trim(),
      mood: '🌟 Muy Positivo',
    };

    setJournalEntries([newEntry, ...journalEntries]);
    setJournalText('');

    if (user?.uid) {
      try {
        await addJournalEntryToFirestore(
          user.uid,
          plan.dogName,
          newEntry.text,
          newEntry.mood
        );
      } catch (err) {
        console.error('Error guardando diario en Firestore:', err);
      }
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 md:py-10 space-y-8">
      {/* Title */}
      <div className="space-y-1 text-center md:text-left">
        <h1 className="font-['Montserrat'] text-2xl md:text-3xl font-bold text-[#914d00]">
          Progreso y Diario de <span className="text-[#3b6934]">{plan.dogName}</span>
        </h1>
        <p className="font-['Inter'] text-xs md:text-sm text-[#554336]">
          Registra la evolución diaria de {plan.dogName} y celebra cada pequeño gran logro.
        </p>
      </div>

      {/* Metrics Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-[#dbc2b0]/40 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-[#f28c28]">
            <span className="material-symbols-outlined text-[28px]">auto_graph</span>
            <span className="font-['Montserrat'] text-2xl font-bold">{progressPercent}%</span>
          </div>
          <h3 className="font-['Montserrat'] text-sm font-bold text-[#1b1c1c]">Plan de 7 Días</h3>
          <p className="font-['Inter'] text-xs text-[#554336]">
            {completedCount} de 7 días completados con éxito.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#dbc2b0]/40 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-[#3b6934]">
            <span className="material-symbols-outlined text-[28px]">local_fire_department</span>
            <span className="font-['Montserrat'] text-2xl font-bold">
              {completedCount > 0 ? `${completedCount} Días` : 'Día 1'}
            </span>
          </div>
          <h3 className="font-['Montserrat'] text-sm font-bold text-[#1b1c1c]">Racha de Calma</h3>
          <p className="font-['Inter'] text-xs text-[#554336]">
            Entrenamiento continuo de refuerzo positivo.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#dbc2b0]/40 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-[#426657]">
            <span className="material-symbols-outlined text-[28px]">psychology</span>
            <span className="font-['Montserrat'] text-2xl font-bold">24/7</span>
          </div>
          <h3 className="font-['Montserrat'] text-sm font-bold text-[#1b1c1c]">Asesoría IA</h3>
          <p className="font-['Inter'] text-xs text-[#554336]">
            Consultas ilimitadas disponibles.
          </p>
        </div>
      </div>

      {/* Behavioral Score Bar */}
      <div className="bg-white p-6 rounded-2xl border border-[#dbc2b0]/40 shadow-xs space-y-4">
        <h3 className="font-['Montserrat'] text-base font-bold text-[#1b1c1c]">
          Evaluación de Indicadores de Bienestar
        </h3>

        <div className="space-y-3 font-['Inter'] text-xs text-[#554336]">
          <div>
            <div className="flex justify-between font-semibold mb-1">
              <span>Atención al Nombre y Respuesta Verbal</span>
              <span className="text-[#3b6934]">85%</span>
            </div>
            <div className="w-full h-2 bg-[#f0eded] rounded-full overflow-hidden">
              <div className="h-full bg-[#3b6934] w-[85%] rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between font-semibold mb-1">
              <span>Control de Tensión de Correa en Paseos</span>
              <span className="text-[#f28c28]">65%</span>
            </div>
            <div className="w-full h-2 bg-[#f0eded] rounded-full overflow-hidden">
              <div className="h-full bg-[#f28c28] w-[65%] rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between font-semibold mb-1">
              <span>Nivel de Calma y Relajación en Casa</span>
              <span className="text-[#3b6934]">90%</span>
            </div>
            <div className="w-full h-2 bg-[#f0eded] rounded-full overflow-hidden">
              <div className="h-full bg-[#3b6934] w-[90%] rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Training Journal */}
      <div className="bg-white p-6 rounded-2xl border border-[#dbc2b0]/40 shadow-xs space-y-4">
        <h3 className="font-['Montserrat'] text-base font-bold text-[#1b1c1c]">
          Diario de Entrenamiento de {plan.dogName}
        </h3>

        <form onSubmit={handleAddJournal} className="space-y-3">
          <textarea
            value={journalText}
            onChange={(e) => setJournalText(e.target.value)}
            placeholder={`Escribe aquí las observaciones de la sesión de hoy con ${plan.dogName} (ej: "Hoy caminó con la correa suelta durante 5 minutos")...`}
            rows={3}
            className="w-full p-3.5 rounded-xl border border-[#dbc2b0] bg-[#fbf9f8] text-xs font-['Inter'] outline-none focus:border-[#3b6934] resize-none"
          ></textarea>
          <button
            type="submit"
            className="bg-[#3b6934] text-white px-5 py-2.5 rounded-xl font-['Montserrat'] text-xs font-bold hover:bg-[#2d5228] transition-colors"
          >
            Guardar Observación en el Diario
          </button>
        </form>

        <div className="space-y-3 pt-2">
          {journalEntries.map((j, idx) => (
            <div
              key={idx}
              className="p-4 bg-[#f6f3f2] rounded-xl border border-[#dbc2b0]/30 space-y-1 text-xs font-['Inter']"
            >
              <div className="flex justify-between font-bold text-[#914d00]">
                <span>{j.date}</span>
                <span className="text-[#3b6934]">{j.mood}</span>
              </div>
              <p className="text-[#554336] leading-relaxed">{j.text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
