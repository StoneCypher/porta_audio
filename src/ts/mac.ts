
import { spawn }   from "node:child_process";
import { resolve } from "node:path";





/**
 * Plays an audio file on macOS using the built-in `afplay` command.
 *
 * @param filePath - Path to the audio file (resolved to absolute before playback)
 * @returns The spawned `afplay` child process
 *
 * @example
 * ```typescript
 * import { mac_play } from "porta_audio/mac";
 *
 * const child = mac_play("alert.wav");
 * // => spawns: afplay /absolute/path/to/alert.wav
 *
 * child.on("close", (code) => {
 *   console.log(`playback finished with code ${code}`);
 *   // => playback finished with code 0
 * });
 * ```
 */
export const mac_play = (filePath: string) =>
  spawn(`afplay`, [resolve(filePath)]);
