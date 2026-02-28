
import { spawn }   from "node:child_process";
import { resolve } from "node:path";





/**
 * Plays an audio file on Windows using PowerShell's `Media.SoundPlayer`.
 *
 * @param filePath - Path to the audio file (resolved to absolute before playback)
 * @returns The spawned `powershell` child process
 *
 * @example
 * ```typescript
 * import { win_play } from "porta_audio/win";
 *
 * const child = win_play("alert.wav");
 * // => spawns: powershell -c ( New-Object Media.SoundPlayer "C:\path\to\alert.wav" ).PlaySync();
 *
 * child.on("close", (code) => {
 *   console.log(`playback finished with code ${code}`);
 *   // => playback finished with code 0
 * });
 * ```
 */
export const win_play = (filePath: string) => spawn(
  `powershell`, 
  [`-c`, `(`, `New-Object`, `Media.SoundPlayer`, `"${resolve(filePath)}"`, `).PlaySync();`]
);
