
import { win_play } from "./win.js";
import { mac_play } from "./mac.js";
import { lin_play } from "./linux.js";





/**
 * Returns a function that throws a "not supported" error for the given OS.
 *
 * Used as a placeholder in the platform dispatch table for recognized
 * but unsupported operating systems.
 *
 * @param os - The platform name (e.g. `"aix"`, `"freebsd"`)
 * @returns A function that always throws
 *
 * @example
 * ```typescript
 * const fn = not_supported("aix");
 * fn(); // => throws Error("Audio playback is not supported on aix")
 * ```
 */
function not_supported(os: string) {
  return function() {
    throw new Error(`Audio playback is not supported on ${os}`);
  }
}

/**
 * Returns a function that throws an "unknown OS" error for the given platform.
 *
 * Used as the fallback when `process.platform` is not in the dispatch table.
 *
 * @param os - The unrecognized platform string
 * @returns A function that always throws
 *
 * @example
 * ```typescript
 * const fn = unknown_os("haiku");
 * fn(); // => throws Error("Audio playback is not supported on unknown OS haiku")
 * ```
 */
function unknown_os(os: string) {
  return function() {
    throw new Error(`Audio playback is not supported on unknown OS ${os}`);
  }
}





const { platform: os } = process;

const funcs = {

  'darwin'  : mac_play,
  'linux'   : lin_play,
  'win32'   : win_play,

  'aix'     : not_supported('aix'),
  'android' : not_supported('android'),
  'freebsd' : not_supported('freebsd'),
  'openbsd' : not_supported('openbsd'),
  'sunos'   : not_supported('sunos')

};

/**
 * Plays an audio file using the appropriate player for the current OS.
 *
 * Supported platforms:
 * - **macOS** (`darwin`) — uses `afplay`
 * - **Linux** — uses `ffplay` if installed, otherwise `aplay`
 * - **Windows** (`win32`) — uses PowerShell `Media.SoundPlayer`
 *
 * Throws on unsupported or unrecognized platforms.
 *
 * @param filePath - Path to the audio file (wav or mp3)
 * @returns The spawned child process
 * @throws {Error} If the current platform is not supported
 *
 * @example
 * ```typescript
 * import { play } from "porta_audio";
 *
 * // Fire and forget
 * play("notification.mp3");
 *
 * // Wait for playback to finish
 * const child = play("alert.wav");
 * child.on("close", (code) => {
 *   console.log(`done, exit code ${code}`);
 *   // => done, exit code 0
 * });
 * ```
 */
const play = (funcs as any)[os] || unknown_os(os);


export { play };
