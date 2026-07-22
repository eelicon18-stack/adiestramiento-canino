import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini client server-side
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Default fallback 7-day plan generator if API fails or key is missing
function getDefaultPlan(dogName: string, mainProblem: string) {
  const name = dogName.trim() || "tu perro";
  const problem = mainProblem.trim() || "problemas generales de conducta";

  return {
    dogName: name,
    mainGoal: `Resolver: ${problem}`,
    summary: `Plan de 7 días diseñado por IA para ${name} enfocado en técnicas de refuerzo positivo y reducción de estrés.`,
    days: [
      {
        dayNumber: 1,
        title: "Día 1: Enfoque Inicial y Calma en Casa",
        focus: "Establecer la señal de atención y reducir niveles de cortisol",
        duration: "10-15 mins",
        status: "completed",
        description: `Comenzaremos enseñando a ${name} a responder a su nombre de forma voluntaria dentro de un entorno sin distracciones.`,
        steps: [
          `Prepárate con 10-15 trozos de alimento de alto valor (pollo, pavo o premios blandos).`,
          `Di el nombre de ${name} en tono neutro-alegre. Tan pronto como te mire a los ojos, marca con un '¡Sí!' y entrega el premio.`,
          `Repite este ejercicio en bloques de 3 minutos, 3 veces al día.`,
          `Evita repetir el nombre si no te mira; haz un sonido suave de llamada en su lugar.`
        ],
        tip: `Usa premios muy apetitosos para que la respuesta al nombre sea instantánea y automática.`,
        expectedOutcome: `${name} responderá a su nombre 8 de cada 10 veces mirando fijamente tus ojos.`
      },
      {
        dayNumber: 2,
        title: "Día 2: Conexión Visual y Autocontrol",
        focus: "Capturar la mirada voluntaria sin exigencias verbales",
        duration: "15 mins",
        status: "in_progress",
        description: `Aprenderemos a que ${name} descubra que la mirada voluntaria hacia ti abre todas las puertas a recompensas.`,
        steps: [
          `Ponte frente a ${name} con premios en tu mano cerrada.`,
          `No digas nada. Deja que intente olfatear tu mano. En cuanto vuelva a mirarte a la cara, marca con '¡Sí!' y abre la mano.`,
          `Practica el ejercicio con la correa puesta dentro de casa para simular paseos tranquilos.`,
          `Introduce una pausa de 2 segundos de contacto visual antes de otorgar el premio.`
        ],
        tip: `No pidas la mirada verbalmente. Espera a que ${name} te mire por decisión propia. Esto construye autocontrol genuino.`,
        expectedOutcome: `${name} ofrecerá contacto visual voluntario rápidamente cuando se enfrente a algo deseado.`
      },
      {
        dayNumber: 3,
        title: "Día 3: Desensibilización al Elemento Estresante",
        focus: "Cambiar la asociación emocional negativa por positiva",
        duration: "15 mins",
        status: "locked",
        description: `Identificamos los detonantes del problema (${problem}) y creamos una nueva asociación positiva a distancia segura.`,
        steps: [
          `Si el problema ocurre en el paseo o ante estímulos, busca una distancia donde ${name} vea el detonante sin reaccionar (zona de confort).`,
          `Cada vez que aparezca el estímulo a lo lejos, entrega premios continuamente mientras esté presente.`,
          `Cuando el estímulo desaparezca, cesa los premios inmediatamente.`,
          `Si ${name} se altera, aumenta la distancia. Nunca premies en estado de reactividad alta.`
        ],
        tip: `La distancia es tu mejor aliada. Si tu perro ladra o se bloquea, estás demasiado cerca.`,
        expectedOutcome: `${name} comenzará a mirar hacia ti al ver el estímulo esperando su premio en lugar de reaccionar.`
      },
      {
        dayNumber: 4,
        title: "Día 4: Protocolo de Sustitución de Conducta",
        focus: "Enseñar qué HACER en lugar de corregir qué NO hacer",
        duration: "15-20 mins",
        status: "locked",
        description: `Ofrecemos una alternativa física incompatible con el comportamiento no deseado (${problem}).`,
        steps: [
          `Enseña la posición 'Sentado y Mírame' o 'Target con la trufa en tu mano' como alternativa.`,
          `Practica la posición en casa hasta que sea fluida ante distracciones leves.`,
          `Pide la conducta alternativa antes de que se presente el comportamiento no deseado.`,
          `Recompensa generosamente mantener la calma durante 5 a 10 segundos.`
        ],
        tip: `Es mucho más fácil enseñar un hábito sustitutivo positivo que intentar apagar una emoción reprimida.`,
        expectedOutcome: `${name} ejecutará la conducta alternativa ante los primeros signos de inquietud.`
      },
      {
        dayNumber: 5,
        title: "Día 5: Generalización en Entornos Reales",
        focus: "Llevar los ejercicios aprendidos al paseo o ambiente cotidiano",
        duration: "20 mins",
        status: "locked",
        description: `Pondremos en práctica los ejercicios de atención, calma y conducta sustitutiva en paseos reales graduados.`,
        steps: [
          `Realiza un paseo de olfateo lento de 10 minutos para quemar energía mental.`,
          `Haz 3 pausas de entrenamiento de 2 minutos durante el recorrido.`,
          `Utiliza la técnica de 'Giro de 180 grados' tranquilo si se presenta una situación de alta tensión.`,
          `Finaliza el paseo con una sesión de masticación en casa (kONG u objeto para roer).`
        ],
        tip: `Masticar y olfatear liberan endorfinas que bajan la frecuencia cardíaca y calman el sistema nervioso.`,
        expectedOutcome: `${name} mostrará mayor capacidad de recuperación tras cruzarse con distracciones.`
      },
      {
        dayNumber: 6,
        title: "Día 6: Mantenimiento de la Zona de Calma",
        focus: "Reforzar estados de tranquilidad y descanso profundo",
        duration: "15 mins",
        status: "locked",
        description: `Trabajaremos la 'Colchoneta de Calma' para que ${name} sepa autorregularse cuando haya movimiento o visitas.`,
        steps: [
          `Coloca una cama o manta especial que solo usaremos para ejercicios de relajación.`,
          `Premia muy despacio (cada 5 segundos) que ${name} permanezca echado en la manta con postura blanda.`,
          `Baja la voz y mueve tus manos lentamente durante la entrega del premio.`,
          `Combina con música relajante o masajes TTouch en orejas y pecho.`
        ],
        tip: `Aprender a no hacer nada es la habilidad más valiosa de un perro equilibrado.`,
        expectedOutcome: `${name} se dirigirá a su zona de calma de forma espontánea cuando busque relajarse.`
      },
      {
        dayNumber: 7,
        title: "Día 7: Consolidación del Vínculo y Plan Futuro",
        focus: "Evaluar el progreso acumulado y fijar pautas permanentes",
        duration: "15 mins",
        status: "locked",
        description: `Repaso general del plan de 7 días, celebración de logros y guía para mantener los resultados en el tiempo.`,
        steps: [
          `Haz un test de 5 minutos repasando el nombre, la mirada voluntaria y la conducta alternativa.`,
          `Anota las mejoras observadas en una escala del 1 al 10 en comparación con el Día 1.`,
          `Establece la rutina diaria definitiva: 15 minutos de trabajo de olfato y juego interactivo al día.`,
          `Felicítate: Has transformado la convivencia usando el respeto y el refuerzo positivo.`
        ],
        tip: `El adiestramiento positivo no es un destino, es una forma diaria de comunicarse con tu mejor amigo.`,
        expectedOutcome: `Convivencia más armónica, reducción notable de la conducta problemática y un vínculo fuerte.`
      }
    ]
  };
}

// API Endpoint to Generate 7-Day Plan using Gemini
app.post("/api/generate-plan", async (req, res) => {
  try {
    const { dogName, dogBreed, dogAge, mainProblem, imageBase64 } = req.body;

    if (!dogName || !mainProblem) {
      return res.status(400).json({ error: "Faltan datos requeridos (nombre o problema del perro)." });
    }

    try {
      const ai = getGeminiClient();

      const promptText = `
Eres un etólogo canino y adiestrador experto en conducta animal y refuerzo positivo.
Crea un plan personalizado de adiestramiento de 7 DÍAS para el siguiente perro:
- Nombre: ${dogName}
- Raza: ${dogBreed || "Mestizo/No especificada"}
- Edad: ${dogAge || "No especificada"}
- Problema principal de conducta: ${mainProblem}

Requisitos estrictos del JSON de salida:
Retorna UNICAMENTE un objeto JSON estructurado con estas propiedades:
{
  "dogName": string,
  "mainGoal": string,
  "summary": string,
  "days": [
    {
      "dayNumber": number (1 a 7),
      "title": string,
      "focus": string,
      "duration": string (ej: "10-15 mins"),
      "status": string ("completed" para dia 1, "in_progress" para dia 2, "locked" para 3-7),
      "description": string,
      "steps": string[] (3 a 4 pasos detallados),
      "tip": string (consejo profesional de refuerzo positivo),
      "expectedOutcome": string
    }
  ]
}

Asegúrate de que las soluciones sean 100% amables, basadas en ciencia de bienestar animal y refuerzo positivo. Sin castigos.
`;

      const contents: any = imageBase64
        ? {
            parts: [
              {
                inlineData: {
                  mimeType: "image/jpeg",
                  data: imageBase64.replace(/^data:image\/\w+;base64,/, ""),
                },
              },
              { text: promptText },
            ],
          }
        : promptText;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: contents,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              dogName: { type: Type.STRING },
              mainGoal: { type: Type.STRING },
              summary: { type: Type.STRING },
              days: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    dayNumber: { type: Type.NUMBER },
                    title: { type: Type.STRING },
                    focus: { type: Type.STRING },
                    duration: { type: Type.STRING },
                    status: { type: Type.STRING },
                    description: { type: Type.STRING },
                    steps: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    tip: { type: Type.STRING },
                    expectedOutcome: { type: Type.STRING },
                  },
                  required: ["dayNumber", "title", "focus", "duration", "status", "description", "steps", "tip", "expectedOutcome"],
                },
              },
            },
            required: ["dogName", "mainGoal", "summary", "days"],
          },
        },
      });

      if (response.text) {
        const parsedPlan = JSON.parse(response.text);
        return res.json({ success: true, plan: parsedPlan });
      }
    } catch (err: any) {
      console.warn("Gemini API call failed or missing key, falling back to smart template:", err?.message || err);
    }

    // Fallback if API fails or no key
    const fallback = getDefaultPlan(dogName, mainProblem);
    return res.json({ success: true, plan: fallback, isFallback: true });

  } catch (error: any) {
    console.error("Error generating plan:", error);
    res.status(500).json({ error: "Error al generar el plan. Intenta nuevamente." });
  }
});

// API Endpoint for AI Behavior Expert Chat
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, dogProfile } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Mensajes no válidos." });
    }

    try {
      const ai = getGeminiClient();

      let systemPrompt = `Eres un etólogo y adiestrador canino profesional experto en conducta animal y refuerzo positivo para BarkAI. 
Respondes siempre en español con empatía, tono positivo, cálido y profesional. Jamás recomiendes castigos físicos, collares de ahogo o métodos aversivos.
Brinda soluciones prácticas, claras y motivadoras.`;

      if (dogProfile && dogProfile.dogName) {
        systemPrompt += `\nEl perro del usuario se llama ${dogProfile.dogName}, es de raza ${dogProfile.dogBreed || "Mestizo"}, edad: ${dogProfile.dogAge || "no especificada"}, y su consulta principal es: ${dogProfile.mainProblem || "mejora de conducta"}.`;
      }

      const formattedContents = messages.map((m: any) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: formattedContents,
        config: {
          systemInstruction: systemPrompt,
        },
      });

      return res.json({
        success: true,
        reply: response.text || "Entiendo perfectamente. Vamos a trabajar paso a paso con paciencia y premios de alto valor.",
      });

    } catch (err: any) {
      console.warn("Gemini Chat call failed, sending friendly fallback:", err?.message || err);
      return res.json({
        success: true,
        reply: `¡Hola! Como experto en conducta canina de BarkAI, te sugiero dividir los ejercicios en sesiones cortas de 5 minutos con premios muy apetitosos. ¿Tienes alguna duda específica sobre los ejercicios de hoy?`,
      });
    }

  } catch (error: any) {
    console.error("Error in chat:", error);
    res.status(500).json({ error: "Error al procesar la respuesta del asistente." });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BarkAI server running on http://localhost:${PORT}`);
  });
}

startServer();
