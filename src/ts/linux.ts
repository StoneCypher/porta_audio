
import { spawn, execSync } from "node:child_process";
import { resolve }         from "node:path";





/**
 * Checks whether a command is available on the system PATH.
 *
 * @param cmd - The command name to look up
 * @returns `true` if the command exists, `false` otherwise
 *
 * @example
 * ```typescript
 * isInstalled("ffplay"); // => true  (if ffmpeg is installed)
 * isInstalled("nope");   // => false
 * ```
 */
function isInstalled(cmd: string): boolean {
  try {
    execSync(`command -v ${cmd}`, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}





const ffplay = isInstalled('ffplay');

/**
 * Plays an audio file on Linux using `ffplay` if available, otherwise `aplay`.
 *
 * The player is selected once at module load time. `ffplay` (from ffmpeg)
 * supports mp3, wav, and many other formats. `aplay` (from ALSA) supports
 * wav only.
 *
 * @param filePath - Path to the audio file (resolved to absolute before playback)
 * @returns The spawned child process
 *
 * @example
 * ```typescript
 * import { lin_play } from "porta_audio/linux";
 *
 * const child = lin_play("alert.wav");
 * // => spawns: ffplay /absolute/path/to/alert.wav   (if ffplay is installed)
 * // => spawns: aplay  /absolute/path/to/alert.wav   (otherwise)
 *
 * child.on("close", (code) => {
 *   console.log(`playback finished with code ${code}`);
 *   // => playback finished with code 0
 * });
 * ```
 */
export const lin_play = (filePath: string) =>
  spawn(ffplay ? `ffplay` : `aplay`, [resolve(filePath)]);
