/**
 * Checks if two arrays are equal by comparing their elements.
 * @param {T[]} array1 - The first array to compare.
 * @param {T[]} array2 - The second array to compare.
 * @returns {boolean} True if the arrays are equal, false otherwise.
 */
export function areArraysEqual<T>(array1: T[], array2: T[]): boolean {
  return JSON.stringify(array1) === JSON.stringify(array2);
}

/**
 * Sets a value in a nested array based on the given address.
 * @param array - The input array.
 * @param address - An array representing the address of the value to be set.
 * @param value - The value to be set at the specified address.
 */
export function setByAddress<T>(array: T[], address: number[], value: T): void {
  for (let i = 0; i < address.length - 1; i++) {
    array = array[address[i]] as T[];
  }
  array[address[address.length - 1]] = value;
}

/**
 * Retrieves a value from a nested array or object based on the provided address.
 * @param {T[]} array The array or object to retrieve the value from.
 * @param {(string|number)[]} address The array representing the nested address.
 * @returns The value at the specified address.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getByAddress(array: any[], address: (string | number)[]) {
  for (let i = 0; i < address.length; i++) {
    array = array[Number(address[i])];
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return array as any;
}

/**
 * Deletes an item from an array at a specific index.
 *
 * @param arr The array from which to delete the item.
 * @param indexToDelete The index of the item to delete.
 * @returns The modified array with the item deleted.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function deleteItemFromArray(arr: any[], indexToDelete: number): any[] {
  arr.splice(indexToDelete, 1);
  return arr;
}

/**
 * Groups an array of objects by a specified property key.
 *
 * @template T - The type of objects in the array
 * @param {T[]} array - The array of objects to group
 * @param {keyof T} key - The property key to group by
 * @returns {Map<T[keyof T], T[]>} A Map where keys are the grouped values and values are arrays of objects
 */
export function groupBy<T>(array: T[], key: keyof T): Map<T[keyof T], T[]> {
  return array.reduce((groups, item) => {
    const group = item[key];
    if (!groups.has(group)) {
      groups.set(group, []);
    }
    groups.get(group)!.push(item);
    return groups;
  }, new Map<T[keyof T], T[]>());
}

/**
 * Groups an array of objects by a specified property key and returns the result as a plain object.
 *
 * @template T - The type of objects in the array
 * @param {T[]} array - The array of objects to group
 * @param {keyof T} key - The property key to group by
 * @returns {Record<string, T[]>} A plain object where keys are stringified grouped values and values are arrays of objects
 */
export function groupByAsObject<T>(
  array: T[],
  key: keyof T,
): Record<string, T[]> {
  const groupsMap = groupBy(array, key);
  return Object.fromEntries(
    Array.from(groupsMap.entries()).map(([k, v]) => [String(k), v]),
  );
}
