/**
 * Classifies the properties of an object based on a given classifier.
 * Each property is assigned to the classifier and retains its identifier and other properties.
 *
 * @template T - The type of the input object.
 * @param {string} classifier - The classifier to assign the properties to.
 * @param {T} obj - The object to classify.
 * @returns {Record<string, Record<string, any>>} - The classified object.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
export function classifyObject<
  T extends Record<string, any>,
  K extends keyof T[keyof T],
>(classifier: K, obj: T): Record<string, Record<string, T[keyof T]>> {
  return Object.keys(obj).reduce(
    (acc, key) => {
      const item = obj[key];
      const classifierValue = item[classifier];
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [classifier]: _, ...rest } = item;
      if (!acc[classifierValue]) acc[classifierValue] = {};
      acc[classifierValue][key] = {
        [classifier]: classifierValue,
        ...rest,
      } as T[keyof T];
      return acc;
    },
    {} as Record<string, Record<string, T[keyof T]>>,
  );
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/**
 * Checks if an object is empty.
 *
 * @param {Object} obj - The object to check.
 * @returns {boolean} Returns `true` if the object is empty, `false` otherwise.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function isObjectEmpty(obj: Record<any, any>): boolean {
  return Object.keys(obj).length === 0;
}

/** Type guard function to check if an object is a NestedObject.
 *
 * @param {any} obj - The object to check.
 * @returns {obj is NestedObject} - Returns true if the object is a NestedObject, otherwise false.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function isNestedObject<T>(obj: any): obj is T {
  if (typeof obj !== 'object' || obj === null) {
    return false;
  }

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key];
      if (
        typeof value !== 'number' &&
        value !== null &&
        !isNestedObject(value)
      ) {
        return false;
      }
    }
  }

  return true;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function isObjectsEqual(obj1: any, obj2: any): boolean {
  // Check if both are the same object reference
  if (obj1 === obj2) return true;

  // Check if either is null or not an object
  if (
    obj1 === null ||
    obj2 === null ||
    typeof obj1 !== 'object' ||
    typeof obj2 !== 'object'
  ) {
    return false;
  }

  const keys1 = Object.keys(obj1 as object);
  const keys2 = Object.keys(obj2 as object);

  // Check if they have the same number of properties
  if (keys1.length !== keys2.length) return false;

  // Check if all properties are deeply equal
  for (const key of keys1) {
    if (
      !keys2.includes(key) ||
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      !isObjectsEqual((obj1 as any)[key], (obj2 as any)[key])
    ) {
      return false;
    }
  }

  return true;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function typedEntries<T extends Record<string, any>>(
  obj: T,
): [keyof T, T[keyof T]][] {
  return Object.entries(obj) as [keyof T, T[keyof T]][];
}
