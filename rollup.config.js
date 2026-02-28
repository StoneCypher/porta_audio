
import nodeResolve from '@rollup/plugin-node-resolve';
import commonjs    from '@rollup/plugin-commonjs';
import { builtinModules } from 'node:module';


const nodeBuiltins = [
  ...builtinModules,
  ...builtinModules.map(m => `node:${m}`)
];





const es_config = {

  input: 'build/ts/index.js',

  external: nodeBuiltins,

  output: {
    file   : 'build/rollup/index.mjs',
    format : 'es',
    name   : 'porta_audio'
  },

  plugins : [

    nodeResolve({
      mainFields     : ['module', 'main'],
      browser        : true,
      extensions     : [ '.ts' ],
      preferBuiltins : false
    }),

    commonjs()

  ]

};





const cjs_config = {

  input: 'build/ts/index.js',

  external: nodeBuiltins,

  output: {
    file   : 'build/rollup/index.cjs',
    format : 'commonjs',
    name   : 'porta_audio'
  },

  plugins : [

    nodeResolve({
      mainFields     : ['module', 'main'],
      browser        : true,
      extensions     : [ '.ts' ],
      preferBuiltins : false
    }),

    commonjs()

  ]

};





const cli_config = {

  input: 'build/ts/cli.js',

  output: {
    file   : 'build/rollup/cli.cjs',
    format : 'commonjs',
    banner : '#!/usr/bin/env node',
    name   : 'porta_audio_cli'
  },

  plugins : [

    nodeResolve({
      mainFields     : ['module', 'main'],
      browser        : false,
      extensions     : [ '.ts', '.js' ],
      preferBuiltins : true
    }),

    commonjs()

  ]

};




export default [ es_config, cjs_config, cli_config ];
