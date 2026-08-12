import heic2any from 'heic2any';

/**
 * Converts a File object (including HEIC/HEIF) to a web-friendly Data URL.
 * Handles JPG, PNG, WEBP directly, and uses heic2any for HEIC files.
 */
export async function processImageFile(file: File): Promise<string> {
  const fileName = file.name.toLowerCase();
  const fileType = file.type.toLowerCase();

  const isHeic =
    fileName.endsWith('.heic') ||
    fileName.endsWith('.heif') ||
    fileType.includes('heic') ||
    fileType.includes('heif');

  if (isHeic) {
    try {
      const convertedBlob = await heic2any({
        blob: file,
        toType: 'image/jpeg',
        quality: 0.9
      });

      const blob = Array.isArray(convertedBlob) ? convertedBlob[0] : convertedBlob;
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = (err) => reject(err);
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.warn('heic2any conversion error, falling back to direct FileReader:', error);
      // Fallback
    }
  }

  // Regular JPG, PNG, WEBP or fallback
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}
