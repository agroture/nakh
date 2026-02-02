import { z } from 'zod';

// Error codes enum for better type safety and maintainability
export enum ErrorCode {
  DUPLICATE_ENTRY = 200,
  ENTRY_NOT_FOUND = 201,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  VALIDATION_FAILED = 422,
  NETWORK = 0,
  TIMEOUT = 100,
  UNEXPECTED = 500,
}

// Error messages enum
export enum ErrorMessage {
  UNAUTHORIZED = 'Unauthorized access. Please log in again.',
  FORBIDDEN = 'You do not have permission to access this resource.',
  UNEXPECTED = 'An unexpected error occurred. Please try again later.',
  VALIDATION_FAILED = 'Data validation failed.',
  NETWORK = 'Network error. Please check your connection.',
  TIMEOUT = 'Request timed out. Please try again.',
  NOT_IMPLEMENTED = 'This feature is not implemented yet.',
  REQUEST_FAILURE = 'The request failed to complete.',
}

// Base Zod schema for API error responses
export const ApiErrorSchema = z.object({
  errorCode: z.number(),
  errorMessage: z.string().optional(),
  errorMsg: z.string(), // Keep for backward compatibility
});

// Extended schemas with additional fields
export const EntryNotFoundErrorSchema = ApiErrorSchema.extend({
  entryName: z.string(),
});

export const DuplicateErrorSchema = ApiErrorSchema.extend({
  entryName: z.string(),
});

// Types inferred from Zod schemas
export type ApiErrorType = z.infer<typeof ApiErrorSchema>;
export type EntryNotFoundErrorType = z.infer<typeof EntryNotFoundErrorSchema>;
export type DuplicateErrorType = z.infer<typeof DuplicateErrorSchema>;

// Base error class with common properties
export class BaseError extends Error {
  errorCode: number;

  constructor(message: string, errorCode: number) {
    super(message);
    this.name = this.constructor.name;
    this.errorCode = errorCode;

    // Properly maintain prototype chain for instanceof checks
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// Network and client-side errors
export class NetworkError extends BaseError {
  constructor(message: string = ErrorMessage.NETWORK) {
    super(message, ErrorCode.NETWORK);
  }
}

export class TimeoutError extends BaseError {
  constructor(message: string = ErrorMessage.TIMEOUT) {
    super(message, ErrorCode.TIMEOUT);
  }
}

export class ValidationError extends BaseError {
  constructor(message: string = ErrorMessage.VALIDATION_FAILED) {
    super(message, ErrorCode.VALIDATION_FAILED);
  }
}

// HTTP status code errors
export class UnauthorizedError extends BaseError {
  constructor(message: string = ErrorMessage.UNAUTHORIZED) {
    super(message, ErrorCode.UNAUTHORIZED);
  }
}

export class ForbiddenError extends BaseError {
  constructor(message: string = ErrorMessage.FORBIDDEN) {
    super(message, ErrorCode.FORBIDDEN);
  }
}

export class UnexpectedError extends BaseError {
  constructor(message: string = ErrorMessage.UNEXPECTED) {
    super(message, ErrorCode.UNEXPECTED);
  }
}

// API specific errors
export class ApiError extends BaseError {
  constructor(apiError: ApiErrorType) {
    const errorMessage =
      apiError.errorMessage || apiError.errorMsg || 'API Error';
    super(errorMessage, apiError.errorCode);
  }
}

export class DuplicateEntryError extends ApiError {
  entryName: string;

  constructor(result: DuplicateErrorType) {
    super(result);
    this.entryName = result.entryName;
    this.name = 'DuplicateEntryError';
  }
}

export class EntryNotFoundError extends ApiError {
  entryName: string;

  constructor(result: EntryNotFoundErrorType) {
    super(result);
    this.entryName = result.entryName;
    this.name = 'EntryNotFoundError';
  }
}

// Other utility errors
export class NotImplementedError extends BaseError {
  constructor(message: string = ErrorMessage.NOT_IMPLEMENTED) {
    super(message, 501);
  }
}

// Exporting the unused class for backward compatibility
export class RequestFailureError extends BaseError {
  constructor(message: string = ErrorMessage.REQUEST_FAILURE) {
    super(message, 0);
  }
}

// Unused in the request handler but keeping for backward compatibility
export class EntryNameNotFoundError extends ApiError {
  entryName: string;

  constructor(result: EntryNotFoundErrorType) {
    super(result);
    this.entryName = result.entryName;
    this.name = 'EntryNameNotFoundError';
  }
}
/**
 * Standardized error messages for the changelog system
 */
export const CHANGELOG_ERROR_MESSAGES = {
  // File system errors
  DIRECTORY_READ: 'Failed to read changelog directory',
  FILE_READ: 'Failed to read changelog file',
  MISSING_FILE: 'Changelog file not found',

  // Parsing errors
  INVALID_FORMAT: 'Invalid changelog file format',
  MISSING_FRONTMATTER: 'Missing frontmatter section (needs "---" delimiters)',
  INVALID_DATE: 'Invalid date format (must be YYYY-MM-DD)',
  MISSING_DATE: 'Date field is required in frontmatter',
  INVALID_SHOW: 'Invalid show field value (must be true or false)',
  INVALID_VERSION: 'Invalid version format in filename (must be X.Y.Z.md)',

  // Version errors
  VERSION_COMPARISON: 'Version comparison failed',

  // API errors
  SERVER_ERROR: 'Changelog service unavailable',
} as const;

export type ChangelogErrorCode = keyof typeof CHANGELOG_ERROR_MESSAGES;

export class ChangelogError extends Error {
  public readonly code: ChangelogErrorCode;
  public readonly details?: string;

  constructor(code: ChangelogErrorCode, details?: string) {
    const message = details
      ? `${CHANGELOG_ERROR_MESSAGES[code]} (${details})`
      : CHANGELOG_ERROR_MESSAGES[code];
    super(message);
    this.code = code;
    this.details = details;
    this.name = 'ChangelogError';
  }

  public toJSON() {
    return {
      error: this.message,
      code: this.code,
      ...(this.details && { details: this.details }),
    };
  }
}

/*
 * Base class for all image processing errors
 */
export class ImageProcessingError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ImageProcessingError';

    // This is necessary for proper instanceof checks with custom Error subclasses
    Object.setPrototypeOf(this, ImageProcessingError.prototype);
  }
}

/**
 * Error for issues related to file validation
 */
export class ImageFileValidationError extends ImageProcessingError {
  constructor(message: string) {
    super(message);
    this.name = 'ImageFileValidationError';
    Object.setPrototypeOf(this, ImageFileValidationError.prototype);
  }

  static readonly NO_FILE = 'No image file provided';
  static readonly INVALID_FILE_TYPE = 'File is not a valid image type';
  static readonly FILE_TOO_LARGE = 'Image file exceeds maximum allowed size';
  static readonly EMPTY_FILE = 'Image file is empty';
}

/**
 * Error for issues related to loading and reading files
 */
export class ImageFileReadError extends ImageProcessingError {
  constructor(message: string) {
    super(message);
    this.name = 'ImageFileReadError';
    Object.setPrototypeOf(this, ImageFileReadError.prototype);
  }

  static readonly READ_FAILED = 'Failed to read the image file';
  static readonly DATA_URL_FAILED = 'Failed to convert image to data URL';
  static readonly LOAD_FAILED = 'Failed to load image data';
}

/**
 * Error for issues related to image dimensions
 */
export class ImageDimensionError extends ImageProcessingError {
  constructor(message: string) {
    super(message);
    this.name = 'ImageDimensionError';
    Object.setPrototypeOf(this, ImageDimensionError.prototype);
  }

  static readonly INVALID_DIMENSIONS =
    'Image dimensions must be positive numbers';
  static readonly ZERO_DIMENSION = 'Image has zero width or height';
  static readonly TOO_LARGE = 'Image dimensions exceed maximum allowed size';
  static readonly TOO_SMALL =
    'Image dimensions are smaller than minimum required size';
}

/**
 * Error for issues related to canvas operations
 */
export class CanvasOperationError extends ImageProcessingError {
  constructor(message: string) {
    super(message);
    this.name = 'CanvasOperationError';
    Object.setPrototypeOf(this, CanvasOperationError.prototype);
  }

  static readonly CONTEXT_FAILED = 'Could not get canvas context';
  static readonly DRAW_FAILED = 'Failed to draw image on canvas';
  static readonly BLOB_CONVERSION_FAILED = 'Canvas to Blob conversion failed';
}

/**
 * Error for issues related to compression
 */
export class CompressionError extends ImageProcessingError {
  constructor(message: string) {
    super(message);
    this.name = 'CompressionError';
    Object.setPrototypeOf(this, CompressionError.prototype);
  }

  static readonly INVALID_QUALITY =
    'Compression quality must be between 0 and 1';
  static readonly INVALID_MIME_TYPE = 'Invalid MIME type for compression';
  static readonly COMPRESSION_FAILED = 'Image compression failed';
}

/**
 * Helper function to wrap errors with context
 * @param {Error} error - The original error
 * @param {string} contextMessage - Additional context to add to the error
 * @returns {Error} A new error with context
 */
export function wrapError(error: unknown, contextMessage: string): Error {
  if (error instanceof ImageProcessingError) {
    return error;
  } else if (error instanceof Error) {
    return new ImageProcessingError(`${contextMessage}: ${error.message}`);
  } else {
    return new ImageProcessingError(`${contextMessage}: ${String(error)}`);
  }
}
