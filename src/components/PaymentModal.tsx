import React, { useState } from 'react';
import { DogProfile } from '../types';

interface PaymentModalProps {
  dogProfile: DogProfile;
  onConfirmPayment: () => void;
  onBack: () => void;
  isProcessing?: boolean;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  dogProfile,
  onConfirmPayment,
  onBack,
  isProcessing = false,
}) => {
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [cvc, setCvc] = useState('***');

  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 my-6 md:my-10 space-y-8">
      {/* Stepper Progress Bar */}
      <div>
        <div className="flex justify-between items-center relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-[#e4e2e1] -z-10 -translate-y-1/2 rounded-full"></div>
          <div className="absolute top-1/2 left-0 w-[60%] h-1 bg-[#3b6934] -z-10 -translate-y-1/2 rounded-full transition-all duration-500"></div>

          {/* Step 1: Info (Completed) */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-[#3b6934] text-white flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-[20px]">check</span>
            </div>
            <span className="font-['Inter'] text-xs font-semibold text-[#3b6934]">Información</span>
          </div>

          {/* Step 2: Payment (Active) */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-[#f28c28] border-4 border-white shadow-sm flex items-center justify-center text-white">
              <span className="material-symbols-outlined fill-1 text-[20px]">payments</span>
            </div>
            <span className="font-['Inter'] text-xs font-bold text-[#914d00]">Pago</span>
          </div>

          {/* Step 3: Plan */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-[#e4e2e1] border-4 border-white shadow-sm flex items-center justify-center text-[#554336]">
              <span className="material-symbols-outlined text-[20px]">auto_graph</span>
            </div>
            <span className="font-['Inter'] text-xs font-semibold text-[#554336]">Plan</span>
          </div>
        </div>
      </div>

      {/* Payment Card */}
      <div className="bg-white rounded-2xl shadow-[0px_4px_20px_rgba(51,51,51,0.06)] p-6 md:p-8 border border-[#dbc2b0]/40 space-y-6">
        <div className="flex justify-between items-start border-b border-[#f0eded] pb-4">
          <div>
            <h1 className="font-['Montserrat'] text-2xl font-bold text-[#914d00]">
              Confirmar mi Plan para {dogProfile.name}
            </h1>
            <p className="font-['Inter'] text-xs text-[#554336] mt-1">
              Raza: {dogProfile.breed} • Edad: {dogProfile.age}
            </p>
          </div>
          <div className="text-right">
            <span className="font-['Montserrat'] text-3xl font-bold text-[#f28c28]">4.95€</span>
            <span className="font-['Inter'] text-[11px] text-[#554336] block">Pago único</span>
          </div>
        </div>

        {/* What's Included */}
        <div className="bg-[#f6f3f2] p-4 rounded-xl space-y-2 border border-[#dbc2b0]/30">
          <h3 className="font-['Montserrat'] text-xs font-bold text-[#1b1c1c] uppercase tracking-wider">
            Tu compra incluye:
          </h3>
          <ul className="space-y-1.5 text-xs font-['Inter'] text-[#554336]">
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#3b6934] fill-1 text-[16px]">check_circle</span>
              <span>Plan de 7 días 100% personalizado por IA para: <b>{dogProfile.problem}</b></span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#3b6934] fill-1 text-[16px]">check_circle</span>
              <span>Ejercicios diarios de 15 minutos con pautas de refuerzo positivo</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#3b6934] fill-1 text-[16px]">check_circle</span>
              <span>Acceso ilimitado al Asistente Etólogo IA para resolver dudas en tiempo real</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#3b6934] fill-1 text-[16px]">check_circle</span>
              <span>Garantía de satisfacción de 14 días</span>
            </li>
          </ul>
        </div>

        {/* Payment Form */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-['Inter'] font-semibold text-[#554336]">
            <span>Tarjeta de crédito / débito</span>
            <div className="flex gap-1.5 text-[#554336]">
              <span className="px-2 py-0.5 bg-[#e4e2e1] rounded font-mono text-[10px]">VISA</span>
              <span className="px-2 py-0.5 bg-[#e4e2e1] rounded font-mono text-[10px]">MC</span>
              <span className="px-2 py-0.5 bg-[#e4e2e1] rounded font-mono text-[10px]">APPLE PAY</span>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="font-['Inter'] text-[11px] font-semibold text-[#554336]">
                Número de tarjeta
              </label>
              <div className="relative mt-1">
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 pr-10 rounded-xl border border-[#dbc2b0] bg-white font-mono text-sm outline-none focus:border-[#3b6934]"
                />
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#3b6934] text-[18px]">
                  lock
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-['Inter'] text-[11px] font-semibold text-[#554336]">
                  Caducidad
                </label>
                <input
                  type="text"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 mt-1 rounded-xl border border-[#dbc2b0] bg-white font-mono text-sm outline-none focus:border-[#3b6934]"
                />
              </div>
              <div>
                <label className="font-['Inter'] text-[11px] font-semibold text-[#554336]">
                  CVC / CVV
                </label>
                <input
                  type="text"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 mt-1 rounded-xl border border-[#dbc2b0] bg-white font-mono text-sm outline-none focus:border-[#3b6934]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="space-y-3 pt-2">
          <button
            onClick={onConfirmPayment}
            disabled={isProcessing}
            className="w-full min-h-[56px] bg-[#f28c28] text-white rounded-xl font-['Montserrat'] text-base font-bold flex items-center justify-center gap-2 hover:bg-[#d9771c] active:scale-95 transition-all shadow-md disabled:opacity-60"
          >
            {isProcessing ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Procesando Pago Seguro...</span>
              </div>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">check_circle</span>
                <span>Pagar 4.95€ y Acceder al Plan Instantáneo</span>
              </>
            )}
          </button>

          <button
            onClick={onBack}
            className="w-full text-center text-xs font-['Inter'] font-semibold text-[#554336] hover:text-[#914d00] py-1 transition-colors"
          >
            ← Volver a editar información de {dogProfile.name}
          </button>
        </div>
      </div>
    </main>
  );
};
