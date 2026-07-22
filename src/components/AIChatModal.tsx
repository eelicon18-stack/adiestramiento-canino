import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, DogProfile } from '../types';

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  dogProfile?: DogProfile;
}

export const AIChatModal: React.FC<AIChatModalProps> = ({
  isOpen,
  onClose,
  dogProfile,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `¡Hola! Soy el etólogo canino virtual de BarkAI. Estoy aquí para resolver cualquier duda sobre el comportamiento de ${
        dogProfile?.name || 'tu perro'
      } o adaptar los ejercicios de su plan de 7 días. ¿En qué te puedo ayudar hoy?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText.trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          dogProfile: dogProfile
            ? {
                dogName: dogProfile.name,
                dogBreed: dogProfile.breed,
                dogAge: dogProfile.age,
                mainProblem: dogProfile.problem,
              }
            : undefined,
        }),
      });

      const data = await response.json();

      const replyContent =
        data.reply ||
        'Recuerda utilizar premios de alto valor y mantener las sesiones cortas de 5 minutos para fijar el aprendizaje.';

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: replyContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Error sending chat message:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content:
            'Tuve un pequeño problema técnico al conectar. Te recomiendo practicar el ejercicio de mirada voluntaria y premiar cada conducta tranquila.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end transition-opacity">
      <div className="bg-white w-full max-w-lg h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Chat Header */}
        <div className="p-4 bg-[#fbf9f8] border-b border-[#dbc2b0]/40 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#3b6934] text-white flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[20px]">psychology</span>
            </div>
            <div>
              <h3 className="font-['Montserrat'] text-sm font-bold text-[#914d00]">
                Etólogo Canino BarkAI (IA)
              </h3>
              <p className="font-['Inter'] text-[11px] text-[#3b6934] flex items-center gap-1 font-semibold">
                <span className="w-2 h-2 bg-[#3b6934] rounded-full animate-pulse"></span>
                <span>En línea para {dogProfile?.name || 'tu perro'}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#e4e2e1] flex items-center justify-center text-[#554336] transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#fbf9f8]">
          {messages.map((m) => {
            const isUser = m.role === 'user';
            return (
              <div
                key={m.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 space-y-1 ${
                    isUser
                      ? 'bg-[#f28c28] text-white rounded-br-xs shadow-xs'
                      : 'bg-white text-[#1b1c1c] rounded-bl-xs border border-[#dbc2b0]/40 shadow-2xs'
                  }`}
                >
                  <p className="font-['Inter'] text-xs leading-relaxed whitespace-pre-wrap">
                    {m.content}
                  </p>
                  <span
                    className={`font-['Inter'] text-[10px] block text-right ${
                      isUser ? 'text-white/80' : 'text-[#554336]'
                    }`}
                  >
                    {m.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white p-3.5 rounded-2xl border border-[#dbc2b0]/40 flex items-center gap-2">
                <div className="w-2 h-2 bg-[#f28c28] rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-[#3b6934] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 bg-[#914d00] rounded-full animate-bounce [animation-delay:0.4s]"></div>
                <span className="font-['Inter'] text-xs text-[#554336] ml-1">
                  Escribiendo consejo...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-4 py-2 bg-[#f0eded] border-t border-[#dbc2b0]/30 flex gap-2 overflow-x-auto text-xs whitespace-nowrap scrollbar-none">
          <button
            onClick={() => handleSendMessage('¿Cómo actuar si tira mucho de la correa hoy?')}
            className="px-3 py-1 bg-white hover:bg-[#ffdcc3] border border-[#dbc2b0]/50 rounded-full font-['Inter'] text-[#554336] transition-colors"
          >
            ¿Qué hago si tira de la correa?
          </button>
          <button
            onClick={() => handleSendMessage('¿Qué premios de alto valor me recomiendas?')}
            className="px-3 py-1 bg-white hover:bg-[#ffdcc3] border border-[#dbc2b0]/50 rounded-full font-['Inter'] text-[#554336] transition-colors"
          >
            Premios recomendados
          </button>
          <button
            onClick={() => handleSendMessage('¿Cómo actuar si ladra a otros perros?')}
            className="px-3 py-1 bg-white hover:bg-[#ffdcc3] border border-[#dbc2b0]/50 rounded-full font-['Inter'] text-[#554336] transition-colors"
          >
            Ladridos a otros perros
          </button>
        </div>

        {/* Chat Input */}
        <div className="p-3 bg-white border-t border-[#dbc2b0]/40 flex gap-2 items-center">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={`Haz tu pregunta sobre ${dogProfile?.name || 'tu perro'}...`}
            className="flex-1 min-h-[44px] px-4 rounded-xl border border-[#dbc2b0] bg-[#fbf9f8] text-xs font-['Inter'] outline-none focus:border-[#3b6934]"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isLoading}
            className="w-11 h-11 bg-[#f28c28] hover:bg-[#d9771c] text-white rounded-xl flex items-center justify-center transition-transform active:scale-95 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[20px]">send</span>
          </button>
        </div>
      </div>
    </div>
  );
};
