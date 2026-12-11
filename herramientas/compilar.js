/* chispa · compilar (REN-02, 2.14.0).
   Minifica la hoja de estilos y cada script, sin juntarlos ni cambiar su orden, para que el celular descargue y lea menos.
   Los originales siguen en css/ y js/ para editarlos; la app carga las versiones de css/chispa.min.css y js/min/.
   Uso: npm run compilar (después de cualquier cambio en css/ o js/). La prueba automática revisa que estén al día. */
'use strict';
const esbuild = require('esbuild'), fs = require('fs'), path = require('path');
const RAIZ = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/src="js\/min\/([^"]+)"/g)].map(m => m[1]);
fs.rmSync(path.join(RAIZ, 'js/min'), { recursive: true, force: true });
let antes = 0, despues = 0;
const uno = (de, a, loader) => {
  const src = fs.readFileSync(path.join(RAIZ, de), 'utf8');
  const { code } = esbuild.transformSync(src, { loader, minify: true, legalComments: 'none', charset: 'utf8' });
  fs.mkdirSync(path.dirname(path.join(RAIZ, a)), { recursive: true });
  fs.writeFileSync(path.join(RAIZ, a), code); antes += Buffer.byteLength(src); despues += Buffer.byteLength(code);
};
uno('css/chispa.css', 'css/chispa.min.css', 'css');
scripts.forEach(s => uno('js/' + s, 'js/min/' + s, 'js'));
console.log(`${scripts.length} scripts y la hoja de estilos: ${Math.round(antes / 1024)} KB → ${Math.round(despues / 1024)} KB`);
