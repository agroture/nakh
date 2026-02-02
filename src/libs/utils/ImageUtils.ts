import {
  ImageFileValidationError,
  ImageFileReadError,
  ImageDimensionError,
  CanvasOperationError,
  CompressionError,
  wrapError,
  ImageProcessingError,
} from '@panel/types';

/**
 * Asynchronously retrieves the dimensions (width and height) of an image file.
 * @param {File} file - The image file for which dimensions are to be determined.
 * @returns {Promise<[number, number]>} A Promise that resolves with an array containing the width and height of the image.
 * @throws {ImageProcessingError} If there is an error processing the image.
 */
export async function getImageDimensions(
  file: File,
): Promise<[number, number]> {
  // Validate file input
  if (!file) {
    throw new ImageFileValidationError(ImageFileValidationError.NO_FILE);
  }

  // Validate that the file is an image
  if (!file.type.startsWith('image/')) {
    throw new ImageFileValidationError(
      ImageFileValidationError.INVALID_FILE_TYPE,
    );
  }

  try {
    // Read the file as data URL
    const dataUrl = await readFileAsDataURL(file);

    // Get image dimensions from the data URL
    const [width, height] = await retriveDimensions(dataUrl);

    return [width, height];
  } catch (error) {
    throw wrapError(error, 'Failed to get image dimensions');
  }
}

/**
 * Reads a file as a data URL.
 * @param {File} file - The file to read.
 * @returns {Promise<string>} A Promise that resolves with the data URL.
 * @throws {ImageFileReadError} If the file cannot be read.
 */
function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = event => {
      if (!event.target?.result) {
        reject(new ImageFileReadError(ImageFileReadError.DATA_URL_FAILED));
        return;
      }
      resolve(event.target.result as string);
    };

    reader.onerror = () => {
      reject(new ImageFileReadError(ImageFileReadError.READ_FAILED));
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Loads an image from a data URL and returns its dimensions.
 * @param {string} dataUrl - The data URL of the image.
 * @returns {Promise<[number, number]>} A Promise that resolves with an array containing the width and height of the image.
 * @throws {ImageDimensionError} If there is an issue with the image dimensions.
 */
function retriveDimensions(dataUrl: string): Promise<[number, number]> {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => {
      const width = img.naturalWidth || img.width;
      const height = img.naturalHeight || img.height;

      // Validate dimensions
      if (width <= 0 || height <= 0) {
        reject(new ImageDimensionError(ImageDimensionError.ZERO_DIMENSION));
        return;
      }

      resolve([width, height]);
    };

    img.onerror = () => {
      reject(new ImageFileReadError(ImageFileReadError.LOAD_FAILED));
    };

    img.src = dataUrl;
  });
}

/**
 * Calculates the new dimensions of an image to fit within a maximum size while maintaining aspect ratio.
 * @param {number} imageWidth - The width of the image.
 * @param {number} imageHeight - The height of the image.
 * @param {number} maxSize - The maximum size (either width or height) the image should fit within.
 * @returns {[number, number]} An array containing the new width and height of the image.
 * @throws {ImageDimensionError} If input dimensions or maxSize are not positive numbers.
 */
export function calculateSize(
  imageWidth: number,
  imageHeight: number,
  maxSize: number,
): [number, number] {
  // Validate inputs
  if (
    typeof imageWidth !== 'number' ||
    typeof imageHeight !== 'number' ||
    typeof maxSize !== 'number'
  ) {
    throw new ImageDimensionError('Width, height, and maxSize must be numbers');
  }

  if (imageWidth <= 0 || imageHeight <= 0 || maxSize <= 0) {
    throw new ImageDimensionError(ImageDimensionError.INVALID_DIMENSIONS);
  }

  // If already smaller than maxSize, return original dimensions
  if (Math.max(imageWidth, imageHeight) <= maxSize)
    return [imageWidth, imageHeight];

  // Calculate new dimensions based on the larger dimension
  const aspectRatio = imageWidth / imageHeight;

  let newWidth: number = 0;
  let newHeight: number = 0;

  if (imageHeight > imageWidth) {
    // Portrait orientation: height is the limiting factor
    newHeight = maxSize;
    newWidth = Math.round(maxSize * aspectRatio);
  } else {
    // Landscape or square orientation: width is the limiting factor
    newWidth = maxSize;
    newHeight = Math.round(maxSize / aspectRatio);
  }

  return [newWidth, newHeight];
}

/**
 * Loads an image from a File object
 * @param {File} file - The image file to load
 * @returns {Promise<HTMLImageElement>} A Promise that resolves with the loaded image
 * @throws {ImageFileReadError} If the image fails to load
 */
function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      // Clean up the object URL
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };

    img.onerror = () => {
      // Clean up the object URL
      URL.revokeObjectURL(objectUrl);
      reject(new ImageFileReadError(ImageFileReadError.LOAD_FAILED));
    };

    img.src = objectUrl;
  });
}

/**
 * Converts a canvas to a Blob
 * @param {HTMLCanvasElement} canvas - The canvas element
 * @param {string} type - The MIME type of the output image
 * @param {number} quality - The quality of the output image (0-1)
 * @returns {Promise<Blob>} A Promise that resolves with the blob
 * @throws {CanvasOperationError} If the canvas cannot be converted to a blob
 */
function canvasToBlob(
  canvas: HTMLCanvasElement,
  type: string,
  quality: number,
): Promise<Blob> {
  // Validate quality
  if (quality < 0 || quality > 1) {
    throw new CompressionError(CompressionError.INVALID_QUALITY);
  }

  // Validate mime type
  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!validTypes.includes(type)) {
    throw new CompressionError(CompressionError.INVALID_MIME_TYPE);
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      blob => {
        if (blob) resolve(blob);
        else {
          reject(
            new CanvasOperationError(
              CanvasOperationError.BLOB_CONVERSION_FAILED,
            ),
          );
        }
      },
      type,
      quality,
    );
  });
}

/**
 * Compresses and resizes an image using native Canvas API
 * @param {File} file - The image file to compress
 * @param {Object} options - Compression options
 * @param {number} options.maxSize - Maximum width of the compressed image
 * @param {number} options.quality - Compression quality (0-1)
 * @param {string} options.mimeType - Output MIME type (e.g., 'image/jpeg', 'image/png')
 * @returns {Promise<Blob>} A Promise that resolves with the compressed image blob
 * @throws {ImageProcessingError} If there is an error compressing the image
 */
export async function compressImage(
  file: File,
  options: {
    maxSize: number;
    quality?: number;
    mimeType?: string;
  } = {
    maxSize: 1024,
  },
): Promise<Blob> {
  try {
    // Validate file
    if (!file) {
      throw new ImageFileValidationError(ImageFileValidationError.NO_FILE);
    }

    if (!file.type.startsWith('image/')) {
      throw new ImageFileValidationError(
        ImageFileValidationError.INVALID_FILE_TYPE,
      );
    }

    if (file.size === 0) {
      throw new ImageFileValidationError(ImageFileValidationError.EMPTY_FILE);
    }

    // Default options
    const { maxSize, quality = 0.6, mimeType = 'image/jpeg' } = options;

    // Validate options
    if (quality < 0 || quality > 1) {
      throw new CompressionError(CompressionError.INVALID_QUALITY);
    }

    // Get image dimensions
    const [originalWidth, originalHeight] = await getImageDimensions(file);

    // Calculate new dimensions while maintaining aspect ratio
    const [newWidth, newHeight] = calculateSize(
      originalWidth,
      originalHeight,
      maxSize,
    );

    // Create a new canvas
    const canvas = document.createElement('canvas');
    canvas.width = newWidth;
    canvas.height = newHeight;

    // Get the canvas context
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new CanvasOperationError(CanvasOperationError.CONTEXT_FAILED);
    }

    // Load the image
    const img = await loadImage(file);

    // Draw image onto canvas with new dimensions
    try {
      ctx.drawImage(img, 0, 0, newWidth, newHeight);
    } catch {
      throw new CanvasOperationError(CanvasOperationError.DRAW_FAILED);
    }

    // Convert canvas to blob
    const blob = await canvasToBlob(canvas, mimeType, quality);

    return blob;
  } catch (error) {
    if (error instanceof ImageProcessingError) throw error;
    else {
      throw new CompressionError(
        `${CompressionError.COMPRESSION_FAILED}: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }
}
