import React, { useState, useRef } from 'react';
import { DogProfile } from '../types';

interface QuestionnaireFormProps {
  onSubmit: (profile: DogProfile) => void;
  isGenerating?: boolean;
}

export const QuestionnaireForm: React.FC<QuestionnaireFormProps> = ({
  onSubmit,
  isGenerating = false,
}) => {
  const [name, setName] = useState('Max');
  const [breed, setBreed] = useState('Golden Retriever');
  const [age, setAge] = useState('young');
  const [problem, setProblem] = useState(
    'Tira mucho de la correa durante los paseos y ladra cuando ve a otros perros.'
  );
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoBase64, setPhotoBase64] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('La imagen no debe superar los 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPhotoUrl(result);
        setPhotoBase64(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Por favor introduce el nombre de tu perro.');
      return;
    }
    if (!problem.trim()) {
      alert('Por favor describe el problema principal de conducta.');
      return;
    }

    const ageMap: Record<string, string> = {
      puppy: 'Cachorro (0-1 año)',
      young: 'Joven (1-3 años)',
      adult: 'Adulto (3-7 años)',
      senior: 'Senior (7+ años)',
    };

    onSubmit({
      name: name.trim(),
      breed: breed.trim() || 'Mestizo',
      age: ageMap[age] || 'Joven (1-3 años)',
      problem: problem.trim(),
      photoUrl: photoUrl || undefined,
      photoBase64: photoBase64 || undefined,
    });
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 my-6 md:my-10 space-y-8">
      {/* Stepper Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-[#e4e2e1] -z-10 -translate-y-1/2 rounded-full"></div>
          <div className="absolute top-1/2 left-0 w-[20%] h-1 bg-[#3b6934] -z-10 -translate-y-1/2 rounded-full transition-all duration-500"></div>

          {/* Step 1: Info (Active) */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-[#f28c28] border-4 border-white shadow-sm flex items-center justify-center text-white">
              <span className="material-symbols-outlined fill-1 text-[20px]">info</span>
            </div>
            <span className="font-['Inter'] text-xs font-bold text-[#914d00]">Información</span>
          </div>

          {/* Step 2: Payment */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-[#e4e2e1] border-4 border-white shadow-sm flex items-center justify-center text-[#554336]">
              <span className="material-symbols-outlined text-[20px]">payments</span>
            </div>
            <span className="font-['Inter'] text-xs font-semibold text-[#554336]">Pago</span>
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

      {/* Form Container */}
      <div className="bg-white rounded-2xl shadow-[0px_4px_20px_rgba(51,51,51,0.06)] p-6 md:p-10 border border-[#dbc2b0]/40">
        <div className="mb-8 space-y-2">
          <h1 className="font-['Montserrat'] text-2xl md:text-4xl font-bold text-[#914d00]">
            Cuéntanos sobre tu perro
          </h1>
          <p className="font-['Inter'] text-base text-[#554336]">
            La IA de BarkAI creará el plan perfecto basado en las necesidades específicas de tu compañero.
          </p>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Dog Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="dog_name" className="font-['Inter'] text-xs font-semibold text-[#554336]">
                Nombre de tu perro *
              </label>
              <input
                id="dog_name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Max"
                required
                className="w-full min-h-[52px] px-4 rounded-xl border border-[#dbc2b0] bg-white focus:border-[#3b6934] focus:ring-1 focus:ring-[#3b6934] outline-none font-['Inter'] text-sm transition-all"
              />
            </div>

            {/* Dog Breed */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="dog_breed" className="font-['Inter'] text-xs font-semibold text-[#554336]">
                Raza
              </label>
              <input
                id="dog_breed"
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                placeholder="Ej: Golden Retriever"
                className="w-full min-h-[52px] px-4 rounded-xl border border-[#dbc2b0] bg-white focus:border-[#3b6934] focus:ring-1 focus:ring-[#3b6934] outline-none font-['Inter'] text-sm transition-all"
              />
            </div>
          </div>

          {/* Dog Age Dropdown */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="dog_age" className="font-['Inter'] text-xs font-semibold text-[#554336]">
              Edad
            </label>
            <div className="relative">
              <select
                id="dog_age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full min-h-[52px] px-4 rounded-xl border border-[#dbc2b0] bg-white focus:border-[#3b6934] focus:ring-1 focus:ring-[#3b6934] outline-none font-['Inter'] text-sm transition-all appearance-none cursor-pointer"
              >
                <option value="puppy">Cachorro (0-1 año)</option>
                <option value="young">Joven (1-3 años)</option>
                <option value="adult">Adulto (3-7 años)</option>
                <option value="senior">Senior (7+ años)</option>
              </select>
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#554336]">
                expand_more
              </span>
            </div>
          </div>

          {/* Main Problem Textarea */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="main_problem" className="font-['Inter'] text-xs font-semibold text-[#554336]">
              Problema principal de conducta *
            </label>
            <textarea
              id="main_problem"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              rows={4}
              placeholder="Ej: Tira mucho de la correa durante los paseos o ladra excesivamente cuando ve a otros perros..."
              required
              className="w-full p-4 rounded-xl border border-[#dbc2b0] bg-white focus:border-[#3b6934] focus:ring-1 focus:ring-[#3b6934] outline-none font-['Inter'] text-sm transition-all resize-none"
            ></textarea>
          </div>

          {/* Upload Section */}
          <div className="flex flex-col gap-1.5">
            <label className="font-['Inter'] text-xs font-semibold text-[#554336]">
              Sube una foto de tu perro o del problema (opcional)
            </label>
            
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
            />

            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#dbc2b0] rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-[#f28c28]/5 hover:border-[#f28c28] transition-colors text-center"
            >
              {photoUrl ? (
                <div className="relative group">
                  <img
                    src={photoUrl}
                    alt="Preview de tu perro"
                    className="w-28 h-28 object-cover rounded-xl shadow-md border-2 border-[#3b6934]"
                  />
                  <div className="mt-2 text-xs font-['Inter'] font-semibold text-[#3b6934] flex items-center justify-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    <span>Imagen cargada con éxito</span>
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-14 h-14 bg-[#ffdcc3] rounded-full flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-[#914d00] text-[30px]">
                      photo_camera
                    </span>
                  </div>
                  <p className="font-['Inter'] text-sm font-semibold text-[#1b1c1c]">
                    Arrastra y suelta o haz clic para subir
                  </p>
                  <p className="font-['Inter'] text-xs text-[#554336] mt-1">
                    Formatos aceptados: JPG, PNG (máx. 5MB)
                  </p>
                </>
              )}
            </div>
          </div>

          {/* CTA */}
          <div className="pt-6 border-t border-[#dbc2b0]/40 space-y-3">
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full min-h-[60px] bg-[#f28c28] text-white rounded-xl font-['Montserrat'] text-lg font-bold flex items-center justify-center gap-2 hover:bg-[#d9771c] active:scale-95 transition-all shadow-md disabled:opacity-60"
            >
              {isGenerating ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Generando Plan por IA...</span>
                </div>
              ) : (
                <>
                  <span>Generar mi Plan Personalizado (4.95€)</span>
                  <span className="material-symbols-outlined text-[22px]">arrow_forward</span>
                </>
              )}
            </button>

            <p className="text-center font-['Inter'] text-xs text-[#554336] flex items-center justify-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">lock</span>
              <span>Pago seguro procesado por Stripe. Acceso instantáneo.</span>
            </p>
          </div>
        </form>
      </div>

      {/* Problem / Solution Preview Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl shadow-sm border border-[#dbc2b0]/40">
        <div className="bg-[#f0eded] p-6 space-y-2">
          <div className="flex items-center gap-1.5 text-[#ba1a1a]">
            <span className="material-symbols-outlined text-[18px]">warning</span>
            <span className="font-['Inter'] text-xs font-bold uppercase tracking-wider">El Problema</span>
          </div>
          <h3 className="font-['Montserrat'] text-lg font-bold text-[#1b1c1c]">Frustración Diaria</h3>
          <p className="font-['Inter'] text-xs text-[#554336] leading-relaxed">
            Los paseos estresantes y el mal comportamiento pueden dañar el vínculo con tu mascota.
          </p>
        </div>

        <div className="bg-white p-6 space-y-2 border-t md:border-t-0 md:border-l border-[#dbc2b0]/30">
          <div className="flex items-center gap-1.5 text-[#3b6934]">
            <span className="material-symbols-outlined fill-1 text-[18px]">check_circle</span>
            <span className="font-['Inter'] text-xs font-bold uppercase tracking-wider">La Solución BarkAI</span>
          </div>
          <h3 className="font-['Montserrat'] text-lg font-bold text-[#1b1c1c]">Armonía Total</h3>
          <p className="font-['Inter'] text-xs text-[#554336] leading-relaxed">
            Un plan paso a paso diseñado por IA para transformar el comportamiento en solo 7 días.
          </p>
        </div>
      </div>
    </main>
  );
};
