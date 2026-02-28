if ((process.argv.length < 3) || (process.argv.length > 3)) {
  console.error("Usage: node cli.js <path-to-audio-file>");
  process.exit(1);
}

import { play } from "./index.js";

play(process.argv[2]);  
