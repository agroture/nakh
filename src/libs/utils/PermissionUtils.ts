/**
 * Checks if the specified field ID is present in the list of permitted IDs.
 *
 * @param {number} fieldId - The ID of the field to check for permission.
 * @param {number[]} permittedIds - An array of permitted field IDs.
 * @returns {boolean} - Returns true if the field ID is in the permitted list, or if the list is empty.
 */
export function checkPermission(
  fieldId: number,
  permittedIds: Array<number | never> | undefined,
): boolean {
  if (permittedIds == undefined) return false;
  if (permittedIds.length == 0) return true;
  return permittedIds.includes(fieldId);
}
