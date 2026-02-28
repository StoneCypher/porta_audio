#!/usr/bin/env node
'use strict';

var node_child_process = require('node:child_process');
var node_path = require('node:path');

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
const win_play = (filePath) => node_child_process.spawn(`powershell`, [`-c`, `(`, `New-Object`, `Media.SoundPlayer`, `"${node_path.resolve(filePath)}"`, `).PlaySync();`]);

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
const mac_play = (filePath) => node_child_process.spawn(`afplay`, [node_path.resolve(filePath)]);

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
function isInstalled(cmd) {
    try {
        node_child_process.execSync(`command -v ${cmd}`, { stdio: 'ignore' });
        return true;
    }
    catch {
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
const lin_play = (filePath) => node_child_process.spawn(ffplay ? `ffplay` : `aplay`, [node_path.resolve(filePath)]);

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
function not_supported(os) {
    return function () {
        throw new Error(`Audio playback is not supported on ${os}`);
    };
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
function unknown_os(os) {
    return function () {
        throw new Error(`Audio playback is not supported on unknown OS ${os}`);
    };
}
const { platform: os } = process;
const funcs = {
    'darwin': mac_play,
    'linux': lin_play,
    'win32': win_play,
    'aix': not_supported('aix'),
    'android': not_supported('android'),
    'freebsd': not_supported('freebsd'),
    'openbsd': not_supported('openbsd'),
    'sunos': not_supported('sunos')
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
const play = funcs[os] || unknown_os(os);

if ((process.argv.length < 3) || (process.argv.length > 3)) {
    console.error("Usage: node cli.js <path-to-audio-file>");
    process.exit(1);
}
play(process.argv[2]);
