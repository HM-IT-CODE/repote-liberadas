// esbuild.config.js
require('esbuild')
  .build({
    entryPoints: ['./src/main.ts'],
    bundle: true,
    platform: 'node',
    target: 'node18', // o tu versión de Node
    outfile: 'dist/bundle.js',
    minify: true,
    sourcemap: false,
    external: [
      '@nestjs/microservices',
      '@nestjs/websockets',
      'class-transformer',
      'class-validator',
      'pg-native',
    ], // agrega aquí dependencias nativas si las usas
  })
  .catch(() => process.exit(1));
