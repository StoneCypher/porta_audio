
import { spawn }   from "node:child_process";
import { resolve } from "node:path";





export const mac_play = (filePath: string) => 
  spawn(`afplay`, [resolve(filePath)]);
