#!/usr/bin/env node
'use strict';

var node_child_process = require('node:child_process');
var node_path = require('node:path');

const win_play = (filePath) => node_child_process.spawn(`powershell`, [`-c`, `(`, `New-Object`, `Media.SoundPlayer`, `"${node_path.resolve(filePath)}"`, `).PlaySync();`]);

const mac_play = (filePath) => node_child_process.spawn(`afplay`, [node_path.resolve(filePath)]);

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
const lin_play = (filePath) => node_child_process.spawn(ffplay ? `ffplay` : `aplay`, [node_path.resolve(filePath)]);

function not_supported(os) {
    return function () {
        throw new Error(`Audio playback is not supported on ${os}`);
    };
}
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
const play = funcs[os] || unknown_os(os);

if ((process.argv.length < 3) || (process.argv.length > 3)) {
    console.error("Usage: node cli.js <path-to-audio-file>");
    process.exit(1);
}
play(process.argv[2]);
