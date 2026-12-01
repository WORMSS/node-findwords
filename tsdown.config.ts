import { defineConfig } from 'tsdown';

export default defineConfig([
  {
    name: 'Findwords',
    entry: ['./src/index.ts'],
    format: ['cjs', 'esm'],
    dts: true,
    shims: true,
    clean: true,
    platform: 'node',
    fixedExtension: false,
    copy: ['public/**/*'],
  },
  {
    name: 'Findwords CLI',
    entry: ['./src/bin.ts'],
    format: ['cjs', 'esm'],
    dts: false,
    shims: true,
    clean: false,
    platform: 'node',
    fixedExtension: false,
  },
]);
