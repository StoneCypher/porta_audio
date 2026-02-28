
import { spawn, execSync } from "node:child_process";
import { resolve }         from "node:path";





function isInstalled(cmd: string): boolean {
  try {
    execSync(`command -v ${cmd}`, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}





const ffplay = isInstalled('ffplay');

export const lin_play = (filePath: string) => 
  spawn(ffplay ? `ffplay` : `aplay`, [resolve(filePath)]);
