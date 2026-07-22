import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { DogPlan, DayPlan } from '../types';
import { getAccessToken } from '../lib/firebase';
import { exportPlanToDrive, sendPlanViaGmail } from '../lib/googleWorkspace';

interface MyPlanDashboardProps {
  plan: DogPlan;
  onUpdatePlan: (updatedPlan: DogPlan) => void;
  onOpenChat: () => void;
  onRegeneratePlan?: () => void;
  user?: User | null;
  onLogin?: () => void;
  onSaveToFirebase?: () => Promise<void>;
}

export const MyPlanDashboard: React.FC<MyPlanDashboardProps> = ({
  plan,
  onUpdatePlan,
  onOpenChat,
  onRegeneratePlan,
  user,
  onLogin,
  onSaveToFirebase,
}) => {
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(
    plan.days.find((d) => d.status === 'in_progress')?.dayNumber || 2
  );
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  // Google Workspace modal states
  const [isDriveModalOpen, setIsDriveModalOpen] = useState(false);
  const [isExportingDrive, setIsExportingDrive] = useState(false);
  const [driveSuccessUrl, setDriveSuccessUrl] = useState<string | null>(null);

  const [isGmailModalOpen, setIsGmailModalOpen] = useState(false);
  const [isSendingGmail, setIsSendingGmail] = useState(false);
  const [gmailRecipient, setGmailRecipient] = useState(user?.email || '');
  const [gmailNote, setGmailNote] = useState('');
  const [gmailSuccess, setGmailSuccess] = useState(false);

  const [isSyncingFirebase, setIsSyncingFirebase] = useState(false);
  const [firebaseSyncSuccess, setFirebaseSyncSuccess] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  // Toggle step checklist
  const toggleStep = (dayNum: number, stepIndex: number) => {
    const key = `${dayNum}-${stepIndex}`;
    setCompletedSteps((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Toggle Day completion
  const handleToggleDayComplete = (dayNum: number) => {
    const updatedDays = plan.days.map((day) => {
      if (day.dayNumber === dayNum) {
        const newStatus: DayPlan['status'] =
          day.status === 'completed' ? 'in_progress' : 'completed';
        return { ...day, status: newStatus };
      }
      if (day.dayNumber === dayNum + 1 && day.status === 'locked') {
        return { ...day, status: 'in_progress' as const };
      }
      return day;
    });

    onUpdatePlan({
      ...plan,
      days: updatedDays,
    });
  };

  // Google Drive Export Handler
  const handleConfirmDriveExport = async () => {
    const token = getAccessToken();
    if (!token) {
      setActionError('Debes iniciar sesión con tu cuenta de Google para exportar a Drive.');
      if (onLogin) onLogin();
      return;
    }

    setIsExportingDrive(true);
    setActionError(null);
    try {
      const res = await exportPlanToDrive(token, plan);
      setDriveSuccessUrl(res.webViewLink || 'https://drive.google.com');
    } catch (err: any) {
      console.error('Error exportando a Drive:', err);
      setActionError(err.message || 'Error al exportar el plan a Google Drive');
    } finally {
      setIsExportingDrive(false);
    }
  };

  // Gmail Send Handler
  const handleConfirmGmailSend = async () => {
    const token = getAccessToken();
    if (!token) {
      setActionError('Debes iniciar sesión con tu cuenta de Google para enviar por Gmail.');
      if (onLogin) onLogin();
      return;
    }

    if (!gmailRecipient) {
      setActionError('Por favor ingresa un correo electrónico de destino.');
      return;
    }

    setIsSendingGmail(true);
    setActionError(null);
    try {
      await sendPlanViaGmail(token, gmailRecipient, plan, gmailNote);
      setGmailSuccess(true);
    } catch (err: any) {
      console.error('Error enviando correo por Gmail:', err);
      setActionError(err.message || 'Error al enviar el correo por Gmail');
    } finally {
      setIsSendingGmail(false);
    }
  };

  // Firebase Save Handler
  const handleSaveFirebase = async () => {
    if (!onSaveToFirebase) return;
    setIsSyncingFirebase(true);
    try {
      await onSaveToFirebase();
      setFirebaseSyncSuccess(true);
      setTimeout(() => setFirebaseSyncSuccess(false), 3000);
    } catch (err: any) {
      console.error('Error guardando en Firebase:', err);
      setActionError('Error guardando plan en Firebase');
    } finally {
      setIsSyncingFirebase(false);
    }
  };

  const completedCount = plan.days.filter((d) => d.status === 'completed').length;
  const progressPercent = Math.round((completedCount / 7) * 100);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 md:py-10 space-y-8">
      {/* Hero Summary Section */}
      <section className="text-center md:text-left space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-['Montserrat'] text-2xl md:text-4xl font-bold text-[#914d00]">
              Plan Personalizado de <span className="text-[#3b6934]">{plan.dogName}</span>
            </h1>
            <p className="font-['Inter'] text-xs md:text-sm text-[#554336] mt-1 max-w-2xl">
              {plan.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            {onRegeneratePlan && (
              <button
                onClick={onRegeneratePlan}
                className="bg-[#e4e2e1] hover:bg-[#f28c28] hover:text-white text-[#554336] px-3 py-2 rounded-xl text-xs font-['Montserrat'] font-semibold transition-all flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">refresh</span>
                <span>Regenerar con IA</span>
              </button>
            )}
          </div>
        </div>

        {/* Integration Bar (Drive, Gmail, Firebase Cloud) */}
        <div className="bg-white p-4 rounded-2xl border border-[#dbc2b0]/50 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#3b6934] text-[20px]">cloud_sync</span>
            <span className="font-['Montserrat'] text-xs font-bold text-[#1b1c1c]">
              Integraciones Google Workspace & Firebase:
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Google Drive Export Button */}
            <button
              onClick={() => {
                setDriveSuccessUrl(null);
                setActionError(null);
                setIsDriveModalOpen(true);
              }}
              className="bg-[#f0eded] hover:bg-[#ffdcc3] text-[#914d00] border border-[#dbc2b0]/60 px-3 py-1.5 rounded-xl font-['Montserrat'] text-xs font-semibold transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px] text-[#4285F4]">add_to_drive</span>
              <span>Guardar en Drive</span>
            </button>

            {/* Gmail Send Button */}
            <button
              onClick={() => {
                setGmailSuccess(false);
                setActionError(null);
                if (user?.email) setGmailRecipient(user.email);
                setIsGmailModalOpen(true);
              }}
              className="bg-[#f0eded] hover:bg-[#ffdcc3] text-[#914d00] border border-[#dbc2b0]/60 px-3 py-1.5 rounded-xl font-['Montserrat'] text-xs font-semibold transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px] text-[#EA4335]">mail</span>
              <span>Enviar por Gmail</span>
            </button>

            {/* Firebase Save Button */}
            {user && (
              <button
                onClick={handleSaveFirebase}
                disabled={isSyncingFirebase}
                className="bg-[#3b6934] hover:bg-[#2d5228] text-white px-3 py-1.5 rounded-xl font-['Montserrat'] text-xs font-semibold transition-all flex items-center gap-1.5 shadow-2xs"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {firebaseSyncSuccess ? 'check_circle' : 'cloud_upload'}
                </span>
                <span>{firebaseSyncSuccess ? '¡Guardado!' : 'Sincronizar Cloud'}</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#b9eeab] rounded-full text-[#3f6d38] shadow-2xs">
            <span className="material-symbols-outlined text-sm font-bold">target</span>
            <span className="font-['Inter'] text-xs font-bold">{plan.mainGoal}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#ffdcc3] rounded-full text-[#6e3900]">
            <span className="material-symbols-outlined text-sm">auto_graph</span>
            <span className="font-['Inter'] text-xs font-semibold">
              Progreso: {completedCount}/7 Días ({progressPercent}%)
            </span>
          </div>
        </div>
      </section>

      {/* 7-Day Plan Progression Bar */}
      <div className="hidden md:flex items-center justify-between px-4 py-3 bg-white rounded-2xl border border-[#dbc2b0]/40 shadow-xs">
        {plan.days.map((day, idx) => {
          const isCompleted = day.status === 'completed';
          const isInProgress = day.status === 'in_progress';
          const isSelected = day.dayNumber === selectedDayNumber;

          return (
            <React.Fragment key={day.dayNumber}>
              <button
                onClick={() => setSelectedDayNumber(day.dayNumber)}
                className="flex flex-col items-center gap-1.5 focus:outline-none group"
              >
                {isCompleted ? (
                  <div
                    className={`w-9 h-9 rounded-full bg-[#3b6934] text-white flex items-center justify-center transition-transform group-hover:scale-110 ${
                      isSelected ? 'ring-4 ring-[#b9eeab]' : ''
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">check</span>
                  </div>
                ) : isInProgress ? (
                  <div
                    className={`w-10 h-10 rounded-full border-2 border-[#f28c28] bg-white flex items-center justify-center shadow-sm animate-pulse ${
                      isSelected ? 'ring-4 ring-[#ffdcc3]' : ''
                    }`}
                  >
                    <div className="w-3 h-3 bg-[#f28c28] rounded-full"></div>
                  </div>
                ) : (
                  <div
                    className={`w-8 h-8 rounded-full border-2 border-[#dbc2b0] bg-[#f6f3f2] text-[#554336] flex items-center justify-center text-xs font-bold transition-transform group-hover:scale-105 ${
                      isSelected ? 'ring-2 ring-[#f28c28]' : ''
                    }`}
                  >
                    {day.dayNumber}
                  </div>
                )}
                <span
                  className={`font-['Inter'] text-[11px] font-semibold ${
                    isSelected ? 'text-[#f28c28] font-bold' : 'text-[#554336]'
                  }`}
                >
                  Día {day.dayNumber}
                </span>
              </button>

              {idx < plan.days.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 rounded-full transition-colors ${
                    plan.days[idx + 1].status === 'completed' || isCompleted
                      ? 'bg-[#3b6934]'
                      : 'bg-[#dbc2b0]/50'
                  }`}
                ></div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Vertical Timeline Cards */}
      <div className="space-y-6 relative">
        {plan.days.map((day) => {
          const isCompleted = day.status === 'completed';
          const isInProgress = day.status === 'in_progress';
          const isLocked = day.status === 'locked';

          return (
            <div key={day.dayNumber} className="day-connector relative flex gap-4 items-start">
              <button
                onClick={() => setSelectedDayNumber(day.dayNumber)}
                className="focus:outline-none"
              >
                {isCompleted ? (
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#3b6934] text-white flex items-center justify-center z-10 shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">check</span>
                  </div>
                ) : isInProgress ? (
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#f28c28] text-white flex items-center justify-center z-10 shadow-md ring-4 ring-[#ffdcc3] animate-pulse">
                    <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                  </div>
                ) : (
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#e4e2e1] text-[#887364] flex items-center justify-center z-10">
                    <span className="material-symbols-outlined text-[20px]">lock</span>
                  </div>
                )}
              </button>

              <div
                className={`flex-grow p-6 rounded-2xl border transition-all ${
                  isCompleted
                    ? 'bg-[#f6f3f2] border-[#dbc2b0]/60 opacity-90'
                    : isInProgress
                    ? 'bg-white border-2 border-[#f28c28] shadow-[0px_4px_20px_rgba(51,51,51,0.06)]'
                    : 'bg-[#f6f3f2] border-[#dbc2b0]/40 opacity-70 grayscale'
                }`}
              >
                <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                  <div>
                    <h3
                      className={`font-['Montserrat'] text-lg md:text-xl font-bold ${
                        isInProgress ? 'text-[#914d00]' : 'text-[#1b1c1c]'
                      }`}
                    >
                      {day.title}
                    </h3>
                    <span className="font-['Inter'] text-xs text-[#554336] block mt-0.5">
                      ⏱️ Duración: {day.duration} • Enfoque: {day.focus}
                    </span>
                  </div>

                  <span
                    className={`text-xs font-['Inter'] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                      isCompleted
                        ? 'bg-[#b9eeab] text-[#3f6d38]'
                        : isInProgress
                        ? 'bg-[#ffdcc3] text-[#6e3900]'
                        : 'bg-[#e4e2e1] text-[#554336]'
                    }`}
                  >
                    {isCompleted ? 'Completado' : isInProgress ? 'En Curso' : 'Próximamente'}
                  </span>
                </div>

                <p className="font-['Inter'] text-sm text-[#554336] mb-4 leading-relaxed">
                  {day.description}
                </p>

                {!isLocked && (
                  <div className="space-y-2 mb-4 bg-white/80 p-4 rounded-xl border border-[#dbc2b0]/30">
                    <h4 className="font-['Montserrat'] text-xs font-bold text-[#1b1c1c] uppercase tracking-wider mb-2">
                      Pasos del Ejercicio:
                    </h4>
                    {day.steps.map((step, sIdx) => {
                      const stepKey = `${day.dayNumber}-${sIdx}`;
                      const isChecked = !!completedSteps[stepKey];

                      return (
                        <label
                          key={sIdx}
                          className="flex items-start gap-3 text-xs font-['Inter'] text-[#1b1c1c] cursor-pointer group"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleStep(day.dayNumber, sIdx)}
                            className="mt-0.5 accent-[#3b6934] w-4 h-4 rounded cursor-pointer"
                          />
                          <span
                            className={
                              isChecked ? 'line-through text-[#554336]/60' : 'group-hover:text-[#914d00]'
                            }
                          >
                            {step}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}

                {!isLocked && day.tip && (
                  <div className="p-3.5 bg-[#fbf9f8] rounded-xl flex items-start gap-2.5 border border-[#dbc2b0]/30 mb-4">
                    <span className="material-symbols-outlined text-[#3b6934] text-[20px] mt-0.5">
                      lightbulb
                    </span>
                    <p className="text-xs font-['Inter'] italic text-[#554336]">
                      <strong className="text-[#3b6934]">Consejo de Etología:</strong> {day.tip}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-3 items-center pt-1">
                  <button
                    onClick={() => handleToggleDayComplete(day.dayNumber)}
                    className={`px-5 py-2.5 rounded-xl font-['Montserrat'] text-xs font-bold transition-all active:scale-95 flex items-center gap-1.5 ${
                      isCompleted
                        ? 'bg-[#e4e2e1] text-[#554336] hover:bg-[#dbc2b0]'
                        : 'bg-[#3b6934] text-white hover:bg-[#2d5228] shadow-sm'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {isCompleted ? 'undo' : 'check_circle'}
                    </span>
                    <span>
                      {isCompleted ? 'Marcar como Pendiente' : 'Completar Día ' + day.dayNumber}
                    </span>
                  </button>

                  <button
                    onClick={onOpenChat}
                    className="px-4 py-2.5 bg-[#fbf9f8] text-[#914d00] hover:bg-[#ffdcc3] border border-[#dbc2b0]/50 rounded-xl font-['Montserrat'] text-xs font-semibold transition-colors flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">psychology</span>
                    <span>Consultar duda sobre este día</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Upsell / AI Chat Banner */}
      <aside className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#3b6934] to-[#1e4235] text-white relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
          <span className="material-symbols-outlined text-[18px] fill-1 text-[200px]">pets</span>
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <h2 className="font-['Montserrat'] text-xl md:text-2xl font-bold text-white">
              ¿Necesitas ayuda extra con {plan.dogName}?
            </h2>
            <p className="font-['Inter'] text-sm text-white/90">
              Consulta con nuestro Asistente Experto en Etología IA las 24 horas del día.
            </p>
          </div>
          <button
            onClick={onOpenChat}
            className="bg-[#f28c28] text-white px-6 py-3.5 rounded-xl font-['Montserrat'] text-sm font-bold shadow-xl hover:scale-105 transition-transform active:scale-95 whitespace-nowrap flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
            <span>Hablar con Experto IA Ahora</span>
          </button>
        </div>
      </aside>

      {/* Google Drive Export Confirmation Modal */}
      {isDriveModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-[#f0eded] pb-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#4285F4] text-[24px]">add_to_drive</span>
                <h3 className="font-['Montserrat'] text-base font-bold text-[#1b1c1c]">
                  Confirmar Exportación a Google Drive
                </h3>
              </div>
              <button
                onClick={() => setIsDriveModalOpen(false)}
                className="text-[#554336] hover:text-[#1b1c1c]"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <p className="font-['Inter'] text-xs text-[#554336] leading-relaxed">
              ¿Deseas guardar el plan de adiestramiento de 7 días de <strong>{plan.dogName}</strong> en tu unidad de Google Drive?
              Se creará el archivo <code>BarkAI_Plan_{plan.dogName}.txt</code>.
            </p>

            {actionError && (
              <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs font-['Inter']">
                {actionError}
              </div>
            )}

            {driveSuccessUrl ? (
              <div className="p-4 bg-emerald-50 rounded-xl space-y-2 border border-emerald-200">
                <p className="font-['Inter'] text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  ¡Guardado con éxito en Google Drive!
                </p>
                <a
                  href={driveSuccessUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-['Montserrat'] font-bold text-[#4285F4] hover:underline"
                >
                  <span>Abrir archivo en Google Drive</span>
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              </div>
            ) : (
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setIsDriveModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-[#dbc2b0] font-['Inter'] text-xs font-semibold text-[#554336] hover:bg-[#f6f3f2]"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmDriveExport}
                  disabled={isExportingDrive}
                  className="flex-1 py-2.5 rounded-xl bg-[#4285F4] hover:bg-[#3367d6] text-white font-['Montserrat'] text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-60"
                >
                  {isExportingDrive ? (
                    <span>Guardando...</span>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[16px]">cloud_upload</span>
                      <span>Confirmar y Guardar</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Gmail Send Confirmation Modal */}
      {isGmailModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-[#f0eded] pb-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#EA4335] text-[24px]">mail</span>
                <h3 className="font-['Montserrat'] text-base font-bold text-[#1b1c1c]">
                  Confirmar Envío por Gmail
                </h3>
              </div>
              <button
                onClick={() => setIsGmailModalOpen(false)}
                className="text-[#554336] hover:text-[#1b1c1c]"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <p className="font-['Inter'] text-xs text-[#554336] leading-relaxed">
              ¿Deseas enviar por Gmail el plan de adiestramiento de 7 días de <strong>{plan.dogName}</strong>?
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-['Inter'] font-semibold text-[#554336] mb-1">
                  Correo del Destinatario:
                </label>
                <input
                  type="email"
                  value={gmailRecipient}
                  onChange={(e) => setGmailRecipient(e.target.value)}
                  placeholder="ejemplo@correo.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#dbc2b0] text-xs font-['Inter'] outline-none focus:border-[#3b6934]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-['Inter'] font-semibold text-[#554336] mb-1">
                  Nota Adicional (Opcional):
                </label>
                <textarea
                  value={gmailNote}
                  onChange={(e) => setGmailNote(e.target.value)}
                  placeholder="Ejemplo: ¡Aquí tienes el plan que creé para nuestro perro!"
                  rows={2}
                  className="w-full p-3 rounded-xl border border-[#dbc2b0] text-xs font-['Inter'] outline-none focus:border-[#3b6934] resize-none"
                />
              </div>
            </div>

            {actionError && (
              <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs font-['Inter']">
                {actionError}
              </div>
            )}

            {gmailSuccess ? (
              <div className="p-4 bg-emerald-50 rounded-xl space-y-1 border border-emerald-200">
                <p className="font-['Inter'] text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  ¡Correo enviado exitosamente a {gmailRecipient}!
                </p>
              </div>
            ) : (
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setIsGmailModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-[#dbc2b0] font-['Inter'] text-xs font-semibold text-[#554336] hover:bg-[#f6f3f2]"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmGmailSend}
                  disabled={isSendingGmail}
                  className="flex-1 py-2.5 rounded-xl bg-[#EA4335] hover:bg-[#d93025] text-white font-['Montserrat'] text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-60"
                >
                  {isSendingGmail ? (
                    <span>Enviando...</span>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[16px]">send</span>
                      <span>Confirmar y Enviar</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
