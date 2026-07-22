import { DogPlan } from '../types';

export interface DriveExportResult {
  id: string;
  name: string;
  webViewLink?: string;
}

/**
 * Formats a 7-day DogPlan into a clean plain text document
 */
export function formatPlanAsText(plan: DogPlan): string {
  let content = `=================================================\n`;
  content += `     PLAN DE ADIESTRAMIENTO CANINO BARK AI       \n`;
  content += `=================================================\n\n`;
  content += `Nombre del perro: ${plan.dogName}\n`;
  content += `Meta principal: ${plan.mainGoal}\n`;
  content += `Resumen del plan: ${plan.summary}\n\n`;
  content += `-------------------------------------------------\n`;
  content += `DETALLE DE LOS 7 DÍAS DE EJERCICIO\n`;
  content += `-------------------------------------------------\n\n`;

  plan.days.forEach((day) => {
    content += `DÍA ${day.dayNumber}: ${day.title.toUpperCase()}\n`;
    content += `Enfoque: ${day.focus} | Duración: ${day.duration}\n`;
    content += `Descripción: ${day.description}\n`;
    content += `Pasos a seguir:\n`;
    day.steps.forEach((step, idx) => {
      content += `  ${idx + 1}. ${step}\n`;
    });
    if (day.tip) {
      content += `Consejo de Etología: ${day.tip}\n`;
    }
    content += `Resultado esperado: ${day.expectedOutcome}\n`;
    content += `-------------------------------------------------\n\n`;
  });

  content += `Generado por BarkAI - Adiestramiento Canino con Refuerzo Positivo\n`;
  return content;
}

/**
 * Uploads a DogPlan to Google Drive as a text document
 */
export async function exportPlanToDrive(
  accessToken: string,
  plan: DogPlan
): Promise<DriveExportResult> {
  const fileName = `BarkAI_Plan_${plan.dogName}_${new Date().toISOString().slice(0, 10)}.txt`;
  const fileContent = formatPlanAsText(plan);

  const metadata = {
    name: fileName,
    mimeType: 'text/plain',
    description: `Plan de adiestramiento canino de 7 días para ${plan.dogName} generado por BarkAI.`,
  };

  const boundary = 'foo_bar_baz_barkai';
  const delimiter = `\r\n--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;

  const body =
    delimiter +
    'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
    JSON.stringify(metadata) +
    delimiter +
    'Content-Type: text/plain; charset=UTF-8\r\n\r\n' +
    fileContent +
    closeDelimiter;

  const response = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body,
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.error?.message || `Error en Google Drive API (${response.status})`
    );
  }

  const data = await response.json();
  return {
    id: data.id,
    name: data.name,
    webViewLink: data.webViewLink,
  };
}

/**
 * Searches user's Google Drive for existing BarkAI plans
 */
export async function listDrivePlans(accessToken: string) {
  const queryParam = encodeURIComponent("name contains 'BarkAI'");
  const response = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${queryParam}&fields=files(id,name,mimeType,createdTime,webViewLink)&pageSize=10`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  if (!response.ok) {
    throw new Error('No se pudieron consultar los archivos de Google Drive');
  }

  const data = await response.json();
  return data.files || [];
}

/**
 * Sends a DogPlan via Gmail API
 */
export async function sendPlanViaGmail(
  accessToken: string,
  recipientEmail: string,
  plan: DogPlan,
  customNote?: string
): Promise<{ id: string }> {
  const subject = `Plan de Adiestramiento BarkAI para ${plan.dogName}`;
  const planText = formatPlanAsText(plan);

  let bodyText = `¡Hola!\n\n`;
  if (customNote) {
    bodyText += `Nota personalizada:\n"${customNote}"\n\n`;
  }
  bodyText += `Adjuntamos el plan de adiestramiento de 7 días para ${plan.dogName}:\n\n`;
  bodyText += planText;

  const emailLines = [
    `To: ${recipientEmail}`,
    `Subject: =?utf-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`,
    `Content-Type: text/plain; charset=utf-8`,
    `MIME-Version: 1.0`,
    ``,
    bodyText,
  ];

  const emailContent = emailLines.join('\r\n');

  // Convert to Base64URL
  const encodedEmail = btoa(unescape(encodeURIComponent(emailContent)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  const response = await fetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw: encodedEmail }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.error?.message || `Error enviando correo por Gmail (${response.status})`
    );
  }

  const data = await response.json();
  return { id: data.id };
}
