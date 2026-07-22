import { DogPlan } from '../types';

export const defaultMaxPlan: DogPlan = {
  dogName: "Max",
  dogBreed: "Golden Retriever",
  dogAge: "Joven (1-3 años)",
  mainGoal: "Eliminar el tirón de correa y controlar ladridos a otros perros",
  summary: "Plan de 7 días diseñado con inteligencia artificial y etología positiva para transformar los paseos estresantes de Max en momentos de calma y conexión.",
  createdAt: "Hace 2 min",
  days: [
    {
      dayNumber: 1,
      title: "Día 1: Enfoque Inicial y Calma en Casa",
      focus: "Atención básica y respuesta al nombre",
      duration: "10 mins",
      status: "completed",
      description: "Enfoque: Atención básica. Ejercicio: El juego del nombre en interiores sin distracciones.",
      steps: [
        "Ten preparados 10 trocitos de comida húmeda o pollo cocido.",
        "Di 'Max' una sola vez con voz alegre. Cuando te mire a los ojos, marca con '¡Sí!' y entrega la recompensa.",
        "Repite 3 sesiones de 3 minutos repartidas a lo largo del día.",
        "Si no te mira al primer llamado, no repitas su nombre; da dos palmadas suaves."
      ],
      tip: "Usa premios de alto valor (pollo o queso) para captar su atención rápidamente y fijar la asociación positiva.",
      expectedOutcome: "Max responderá al primer llamado mirando directo a tus ojos con entusiasmo."
    },
    {
      dayNumber: 2,
      title: "Día 2: Conexión Visual Voluntaria",
      focus: "Contacto visual espontáneo sin pedirlo verbalmente",
      duration: "15 mins",
      status: "in_progress",
      description: "Enfoque: Contacto visual espontáneo. Ejercicio: Capturar la mirada previa al movimiento (15 mins).",
      steps: [
        "Muestra una gominola canina en tu mano cerrada frente a Max a la altura del pecho.",
        "Permanece en silencio. Espera a que deje de olfatear la mano y te mire espontáneamente a la cara.",
        "Justo al cruzar miradas, marca '¡Muy bien!' y abre la mano para entregar el premio.",
        "Realiza el ejercicio con la correa puesta para simular la postura de salida a la calle."
      ],
      tip: "No pidas la mirada verbalmente, espera a que Max te mire por voluntad propia y premia instantáneamente. Esto entrena autocontrol real.",
      expectedOutcome: "Max ofrecerá miradas espontáneas para pedir permiso antes de avanzar."
    },
    {
      dayNumber: 3,
      title: "Día 3: El Caminado Inicial Tranquilo",
      focus: "Tensión de correa y giros de dirección",
      duration: "15 mins",
      status: "locked",
      description: "Enfoque: Tensión de correa. Ejercicio: Cambios de dirección constantes en el pasillo o jardín.",
      steps: [
        "Camina despacio con la correa holgada. En cuanto la correa se tense ligeramente, detén tu marcha por completo.",
        "Espera a que Max dé un paso atrás para aflojar la tensión y voltee a verte.",
        "Gira 180 grados hacia la dirección opuesta y premia al ponerse a tu lado.",
        "Repite 10 cambios de dirección fluidos."
      ],
      tip: "Tú decides el ritmo del paseo. Si hay tensión, la caminata se detiene. Correa floja = avance y premios.",
      expectedOutcome: "Max entenderá que la tensión detiene la marcha y buscará mantenerse a tu lado."
    },
    {
      dayNumber: 4,
      title: "Día 4: Distracciones Leves en el Portal",
      focus: "Ignorar ruidos y puerta exterior",
      duration: "10 mins",
      status: "locked",
      description: "Enfoque: Ignorar ruidos. Ejercicio: Entrenamiento de calma en el portal y salida (10 mins).",
      steps: [
        "Siéntate en el portal o entrada con Max amarrado con correa corta de descanso.",
        "Premia cada 5 segundos de permanecer sentado en calma sin llorar ni ladrar.",
        "Si pasa un vecino o ruido, usa el 'Mírame' aprendido en el Día 2.",
        "Recompensa antes de que sobrepase su umbral de tolerancia."
      ],
      tip: "Premia la tranquilidad ANTES de que comience a alterarse.",
      expectedOutcome: "Salida del hogar tranquila sin tirones ansiosos hacia la calle."
    },
    {
      dayNumber: 5,
      title: "Día 5: Control de Impulsos ante Otros Perros",
      focus: "Zona de seguridad y desensibilización gradual",
      duration: "20 mins",
      status: "locked",
      description: "Enfoque: Reactividad suave. Ejercicio: Observar a otros perros desde una distancia segura (20 metros).",
      steps: [
        "Mantén una distancia donde Max vea a otros perros pero no reaccione.",
        "Al ver al otro perro, dale premios seguidos mientras se mantenga enfocado en ti.",
        "Cesa los premios cuando el otro perro se aleje.",
        "Gira en 'U' si el otro perro se aproxima demasiado rápido."
      ],
      tip: "La distancia crea seguridad. Nunca fuerces la interacción si muestra orejas rígidas o tensión.",
      expectedOutcome: "Asociación de la presencia de otros perros con recompensas tranquilas."
    },
    {
      dayNumber: 6,
      title: "Día 6: Paseo Fluido con Olfateo Guiado",
      focus: "Paseo de descompresión y trabajo mental de olfato",
      duration: "20 mins",
      status: "locked",
      description: "Enfoque: Liberar cortisol. Ejercicio: Paseo de olfateo en zona verde con correa de 2-3 metros.",
      steps: [
        "Lleva a Max a un parque tranquilo con correa larga no extensible.",
        "Permite que olfatee árboles y césped a su ritmo sin tirones.",
        "Haz 3 búsquedas de premios esparcidos en la hierba ('Busca').",
        "Combina 5 minutos de caminata junto a ti con 10 minutos de olfateo libre."
      ],
      tip: "10 minutos de olfateo intenso ejercitan la mente de tu perro más que 1 hora de carrera agitada.",
      expectedOutcome: "Reducción significativa del estrés y respiración acompasada durante el paseo."
    },
    {
      dayNumber: 7,
      title: "Día 7: Consolidación y Vínculo de Armonía",
      focus: "Rutina diaria permanente y repaso general",
      duration: "15 mins",
      status: "locked",
      description: "Enfoque: Integración total. Ejercicio: Sesión mixta de 15 minutos en entorno cotidiano.",
      steps: [
        "Realiza un recorrido habitual aplicando todos los comandos aprendidos.",
        "Evalúa los avances en una escala del 1 al 10.",
        "Felicita a tu perro con caricias lentas en el pecho y un premio especial.",
        "Guarda tus hábitos de refuerzo positivo como estilo de vida diario."
      ],
      tip: "¡Enhorabuena! Has construido una comunicación basada en la confianza y el respeto mutuo.",
      expectedOutcome: "Convivencia armónica, paseos placenteros sin tirones y mayor felicidad mutua."
    }
  ]
};

export const happyOwnersTestimonials = [
  {
    name: "Elena y Bruno",
    breed: "Border Collie, 2 años",
    text: "Bruno tiraba tanto de la correa que me dolía el hombro. Con el plan de 7 días aprendimos el ejercicio del cambio de sentido y en solo 3 días el cambio fue brutal.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Carlos y Max",
    breed: "Golden Retriever, 1 año",
    text: "Pensaba que los ladridos a las visitas eran imposibles de solucionar sin gritos. La IA de BarkAI nos dio pautas sencillas y efectivas.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Sofía y Maya",
    breed: "Mestiza, 4 años",
    text: "La herramienta del chat de IA para resolver dudas al instante mientras entrenábamos en el parque nos dio la confianza que necesitábamos.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
  }
];
