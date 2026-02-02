import path from 'path';

function resolvePath(envValue: string | undefined, fallback: string) {
  if (envValue) {
    return path.isAbsolute(envValue)
      ? envValue
      : path.join(process.cwd(), envValue);
  }
  return path.join(process.cwd(), fallback);
}

export const DB_PATH = resolvePath(process.env.DB_PATH, 'data');

export const UPLOADS_DIR = resolvePath(process.env.UPLOADS_DIR, 'uploads');
