import Tesseract from 'tesseract.js';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { cleanOcrText } from './smart-format';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export const extractFromImage = async (file: File, onProgress?: (p: number) => void): Promise<string> => {
  // Simulate progress while OCR runs (Tesseract v5+ logger can't cross worker boundary)
  let progressInterval: ReturnType<typeof setInterval> | null = null;
  let simulatedProgress = 0;

  if (onProgress) {
    onProgress(0.05);
    progressInterval = setInterval(() => {
      simulatedProgress = Math.min(simulatedProgress + 0.06, 0.85);
      onProgress(simulatedProgress);
    }, 400);
  }

  try {
    // Tesseract.js v5+ API: createWorker(lang) — no logger option (causes DataCloneError)
    const worker = await Tesseract.createWorker('eng');
    const { data: { text } } = await worker.recognize(file);
    await worker.terminate();

    if (progressInterval) clearInterval(progressInterval);
    if (onProgress) onProgress(1);

    // Clean up common OCR artifacts before returning
    return cleanOcrText(text);
  } catch (err) {
    if (progressInterval) clearInterval(progressInterval);
    throw err;
  }
};

export const extractFromPdf = async (file: File, onProgress?: (p: number) => void): Promise<string> => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    if (onProgress) onProgress(i / pdf.numPages);
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items.map((item: any) => item.str).join(' ');
    fullText += pageText + '\n\n';
  }

  return fullText;
};

export const simulateAudioVideoExtraction = async (file: File, onProgress?: (p: number) => void): Promise<string> => {
  for (let i = 0; i <= 100; i += 10) {
    if (onProgress) onProgress(i / 100);
    await new Promise(r => setTimeout(r, 200));
  }
  return `[Media File: ${file.name}]\n\nAudio and video text extraction requires a backend service.\n\nTo extract text from spoken content, use the Live Dictation tab instead — it uses your browser's built-in speech recognition in real time.\n\nAlternatively, upload an Image or PDF for direct text extraction.`;
};

// Re-export the AI smart formatter as structureText for backwards compatibility
export { smartFormatText as structureText } from './smart-format';
