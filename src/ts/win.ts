
import { spawn }   from "node:child_process";
import { resolve } from "node:path";





export const win_play = (filePath: string) => spawn(
  `powershell`, 
  [`-c`, `(`, `New-Object`, `Media.SoundPlayer`, `"${resolve(filePath)}"`, `).PlaySync();`]
);
