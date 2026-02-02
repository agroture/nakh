import { Language, SensorDataCategory } from '@panel/types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function localizeDigits(lang: Language, str: any) {
  if (typeof str != 'string') str = str.toString();
  return str.replace(/\b\d+\b/g, function (num: string | number) {
    return Number(num).toLocaleString(lang);
  });
}

export function formatSensorValue(
  value: number,
  dataType: SensorDataCategory,
): string {
  let formattedValue: string;

  if (value >= 10000) formattedValue = (value / 1000).toFixed(1) + 'K';
  else if (
    dataType === SensorDataCategory.WATER_PH ||
    dataType === SensorDataCategory.OUTDOOR_TEMP ||
    dataType === SensorDataCategory.INDOOR_TEMP
  )
    formattedValue = value.toFixed(1);
  else formattedValue = value.toFixed(0);

  return formattedValue;
}

export function clamp(min: number, max: number, value: number): number {
  const range = max - min + 1;
  return ((((value - min) % range) + range) % range) + min;
}

/**
 * Helper function to check if a value is a positive number.
 * @param {any} value - The value to check.
 * @returns {boolean} True if the value is a positive number, false otherwise.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function isPositiveNumber(value: any): boolean {
  return typeof value === 'number' && isFinite(value) && value > 0;
}

export function formatBytes(bytes: number) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
}
