// Une src/ en un único index.html sin dependencias externas. Uso: node build.mjs
import {readFileSync as r,writeFileSync as w} from 'node:fs';
const f=(n,p)=>`@font-face{font-family:"${n}";src:url(data:font/woff2;base64,${r(`src/fonts/${p}.woff2`).toString('base64')}) format("woff2");font-weight:200 800;font-display:swap}`;
export const files=['core','gl','py','algos','gen','ui','t0','t1','t2','t3','t4','t5','trabajos','trabajos2','lab','exam'];
const js=files.map(n=>r(`src/${n}.js`,'utf8').replace(/^'use strict';\n/,'')).join('\n');
if(/<\/script/i.test(js))throw Error('cierre de script dentro del código');
w('index.html',`<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Algoritmos, de 0 a 10</title><meta name="description" content="Guía interactiva de Diseño de Algoritmos: lecciones, juegos, simuladores y exámenes con corrección automática.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%231f49d1'/%3E%3Cpath d='M7 24L16 7l9 17z' fill='%23ffe765'/%3E%3C/svg%3E">
<style>${f('Bricolage','display')}${f('Atkinson','body')}${f('JB','mono')}
${r('src/style.css','utf8')}</style></head><body><noscript>Esta guía necesita JavaScript.</noscript>
<script>'use strict';
${js}
start();
</script></body></html>`);
console.log('index.html',(r('index.html').length/1024).toFixed(0)+' KB');
