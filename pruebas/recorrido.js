/* chispa · prueba automática (COD-05, 2.13.0).
   Recorre los pasos de todos los episodios en un celular de 360 × 640, en los dos niveles, y falla si:
   - hay errores de JavaScript,
   - una pantalla se sale de lado,
   - axe encuentra fallas graves (serious o critical) nuevas, fuera de la lista conocida.
   Uso: npm test (levanta un servidor local en el puerto 8765). */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const RAIZ = path.join(__dirname, '..'), PUERTO = 8765, B = `http://127.0.0.1:${PUERTO}/index.html`;
// Fallas conocidas y aceptadas: la barra de abajo fija siempre tapa algo al desplazarse (ver UX-04 del informe).
const CONOCIDAS = new Set(['target-size']);
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' };
const servidor = http.createServer((q, r) => {
  const f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(RAIZ) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
(async () => {
  await new Promise(ok => servidor.listen(PUERTO, ok));
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 360, height: 640 }, serviceWorkers: 'block' })).newPage();
  const fallas = [];
  p.on('pageerror', e => fallas.push('Error JS: ' + e.message));
  const axe = async n => {
    await p.addScriptTag({ content: AXE });
    const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations.filter(x => x.impact === 'serious' || x.impact === 'critical').map(x => x.id));
    v.filter(id => !CONOCIDAS.has(id)).forEach(id => fallas.push(`axe ${id} en ${n}`));
  };
  await p.goto(B); await p.evaluate(() => localStorage.clear()); await p.goto(B); await p.waitForTimeout(500);
  await axe('apertura'); await p.click('[data-sig]'); await p.waitForTimeout(700); await axe('elección'); await p.click('[data-ok]'); await p.waitForTimeout(400);
  for (const h of ['barrio', 'zona/casa', 'album', 'album/indice', 'reto', 'casillero', 'bitacora', 'galeria', 'manglar', 'diploma', 'stickers']) { await p.goto(B + '#' + h); await p.waitForTimeout(500); await axe(h); }
  let pasos = 0;
  for (const nivel of ['explorador', 'experto']) {
    const eps = await p.evaluate(n => { const o = []; for (const z in CH.RUTAS) CH.RUTAS[z].forEach(e => o.push([e.id, e.pasos.map((x, i) => (!x.solo || x.solo === n) ? i : -1).filter(i => i >= 0)])); return o; }, nivel);
    await p.evaluate(n => { CH.E.nivel = n; CH.E.aj.abrirTodo = true; CH.guardar(); }, nivel);
    const vistos = new Set();
    for (const [id, idx] of eps) for (const k of idx) {
      await p.evaluate(([id, k]) => { CH.E.enCurso = { ep: id, paso: k, errores: 0 }; CH.guardar(); }, [id, k]);
      await p.goto('about:blank'); await p.goto(B + '#ep/' + id); await p.waitForTimeout(700); pasos++;
      const tipo = await p.evaluate(([id, k]) => CH.RUTAS[id.split('-')[0]].find(e => e.id === id).pasos[k].tipo, [id, k]);
      if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) fallas.push(`Se sale de lado: ${id} paso ${k}`);
      if (!vistos.has(tipo)) { vistos.add(tipo); await axe(`${id}-${k} (${tipo}, ${nivel})`); }
    }
  }
  await b.close(); servidor.close();
  console.log(`${pasos} pasos recorridos.`);
  if (fallas.length) { console.error('Fallas:\n- ' + fallas.join('\n- ')); process.exit(1); }
  console.log('Todo bien.');
})().catch(e => { console.error(e); process.exit(1); });
