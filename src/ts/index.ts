
import { win_play } from "./win.js";
import { mac_play } from "./mac.js";
import { lin_play } from "./linux.js";





function not_supported(os: string) {
  return function() {
    throw new Error(`Audio playback is not supported on ${os}`);
  }
}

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

const play = (funcs as any)[os] || unknown_os(os);




export { play };
