import { saveCustomCard } from './storage';
import type { PictureCard } from '@types';

const MAX_DIMENSION = 400;
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const COMPRESSION_QUALITY = 0.8;

interface UploadResult {
  success: boolean;
  card?: PictureCard;
  error?: string;
}

function validateFile(file: File): string | null {
  if (!file || !(file instanceof File)) {
    return 'No file provided';
  }

  if (!ACCEPTED_TYPES.includes(file.type)) {
    return `Invalid file type: ${file.type}. Use JPEG, PNG, or WebP.`;
  }

  if (file.size > MAX_FILE_SIZE) {
    return `File too large: ${(file.size / 1024 / 1024).toFixed(1)}MB. Maximum is ${MAX_FILE_SIZE / 1024 / 1024}MB.`;
  }

  if (file.size === 0) {
    return 'File is empty';
  }

  return null;
}

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('FileReader did not return a string'));
      }
    };

    reader.onerror = () => {
      reject(new Error(`FileReader error: ${reader.error?.message || 'Unknown error'}`));
    };

    reader.onabort = () => {
      reject(new Error('File read aborted'));
    };

    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image for processing'));
    img.onabort = () => reject(new Error('Image loading aborted'));
    img.src = src;
  });
}

function processImage(img: HTMLImageElement, maxDimension: number, quality: number, outputType: string): string {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Canvas 2D context not available');
  }

  let { width, height } = img;
  const aspectRatio = width / height;

  if (width > height) {
    if (width > maxDimension) {
      width = maxDimension;
      height = Math.round(width / aspectRatio);
    }
  } else {
    if (height > maxDimension) {
      height = maxDimension;
      width = Math.round(height * aspectRatio);
    }
  }

  width = Math.floor(width);
  height = Math.floor(height);
  canvas.width = width;
  canvas.height = height;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  const outputMimeType = outputType === 'image/png' ? 'image/jpeg' : outputType;
  return canvas.toDataURL(outputMimeType, quality);
}

function estimateBase64Size(base64String: string): number {
  const base64Data = base64String.split(',')[1] || base64String;
  return Math.ceil((base64Data.length * 3) / 4);
}

export async function uploadImageAsCard(
  file: File,
  label: string,
  categoryId: string
): Promise<UploadResult> {
  try {
    const validationError = validateFile(file);
    if (validationError) {
      return { success: false, error: validationError };
    }

    const originalDataUrl = await readFileAsDataURL(file);
    const img = await loadImage(originalDataUrl);
    const processedDataUrl = processImage(img, MAX_DIMENSION, COMPRESSION_QUALITY, file.type);
    const estimatedSize = estimateBase64Size(processedDataUrl);

    if (estimatedSize > MAX_FILE_SIZE) {
      return {
        success: false,
        error: `Processed image still too large (${(estimatedSize / 1024).toFixed(0)}KB). Try a smaller original image.`
      };
    }

    const card: PictureCard = {
      id: `custom-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      label: label.trim() || 'Custom',
      imageUrl: processedDataUrl,
      categoryId,
      isCustom: true,
      createdAt: Date.now()
    };

    await saveCustomCard(card);
    return { success: true, card };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown upload error';
    console.error('Image upload failed:', err);
    return { success: false, error: message };
  }
}

export function promptImageSelection(): Promise<File | null> {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = ACCEPTED_TYPES.join(',');
    input.capture = 'environment';

    input.onchange = () => {
      resolve(input.files?.[0] || null);
    };

    input.click();
  });
}

export async function deleteCustomCardById(cardId: string): Promise<void> {
  const { deleteCustomCard } = await import('./storage');
  await deleteCustomCard(cardId);
}

export async function getCustomCardsStorageSize(): Promise<number> {
  const { getCustomCards } = await import('./storage');
  const cards = await getCustomCards();
  return cards.reduce((total, card) => total + estimateBase64Size(card.imageUrl), 0);
}
