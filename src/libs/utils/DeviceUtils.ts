/**
 * Triggers a vibration on devices that support the Vibration API.
 *
 * @param {number|number[]} [time=100] - The duration of the vibration in milliseconds. Defaults to 100ms if not provided.
 * @returns {void} This function does not return a value.
 *
 * @example
 * // Vibrate the device for 200 milliseconds
 * vibrateDevice(200);
 *
 * @example
 * // Use the default vibration duration (100 milliseconds)
 * vibrateDevice();
 *
 * @note The Vibration API is only supported in certain environments (e.g., mobile devices)
 *       and is **not** supported on iOS devices.
 */
export function vibrateDevice(time: number | number[] = 10): void {
  const canVibrate = window.navigator.vibrate;
  if (!!canVibrate) window.navigator.vibrate(time);
}
