/* chispa 2.0 · reto de 14 días, cromos, accesorios, modo aula e íconos de objetos.
   Los íconos son respaldos sencillos mientras llegan las ilustraciones finales. */
'use strict';

/* ---------- Reto de 14 días: una acción pequeña por día, en casa. Sin rachas que se pierden. ---------- */
CH.RETO = [
  'Encuentra tres cosas reciclables en tu casa.',
  'Enjuaga un envase antes de botarlo.',
  'Apaga una luz que nadie esté usando.',
  'Dibuja un animal del manglar.',
  'Cuenta las bolsas de basura de hoy en la bitácora.',
  'Busca el lugar con más sombra y más fresco de tu casa.',
  'Pregunta a un adulto qué hacen en casa con las pilas usadas.',
  'Dale un segundo uso a un frasco.',
  'Revisa tu medidor de lluvia, desde la casa.',
  'Desconecta con un adulto un cargador que no se esté usando.',
  'Cuéntale a alguien un dato que aprendiste.',
  'Mira desde la ventana un árbol cercano y ponle nombre.',
  'Compara tu bitácora del primer día con la de hoy.',
  'Presenta tu invento a tu familia.'
];

// 2.23.14: cada sello del reto muestra a Cocuyo en una pose y el objeto de la acción del día.
CH.RETO_ARTE = [['botella', 'saludando'], ['yogurLimpio', 'contento'], ['bombilloApagado', 'senalando'], ['garza', 'feliz'], ['bolsaNegra', 'pensando'], ['arbol', 'dormido'],
  ['pila', 'curioso'], ['frascoLapices', 'celebrando'], ['pluviometro', 'sorprendido'], ['cargador', 'pulgar'], ['libreta', 'explicando'], ['ventana', 'curioso'], ['grafica', 'pensando'], ['trofeo', 'celebrando']];

/* ---------- Cromos: 33 de episodios + 14 sellos + 7 de minijuegos + 6 sorpresas = 60 ---------- */
CH.JUEGOS_INFO = [
  { id: 'banda', nombre: 'Banda clasificadora', zona: 'casa', o: 'canecas', oc: 'bandaClasif' },
  { id: 'reciclador', nombre: 'Ruta del reciclador', zona: 'cuadra', o: 'reciclador' },
  { id: 'arroyo', nombre: 'La trampa del arroyo', zona: 'arroyo', o: 'trampa', oc: 'canalLimpio' },
  { id: 'manglar', nombre: 'Manglar vivo', zona: 'cienaga', o: 'mangle', oc: 'garza' },
  { id: 'red', nombre: 'Red del barrio', zona: 'techos', o: 'panel' },
  { id: 'sombra', nombre: 'Sombra para todos', zona: 'parque', o: 'arbol', oc: 'banca' },
  { id: 'detective', nombre: 'Detective de datos', zona: 'colegio', o: 'lupa', oc: 'kitDetective' }
];
CH.SORPRESAS = [
  { id: 'sorpresa-cuadra', zona: 'cuadra', p: 'rosa', arte: 'sorpresaRosa', t: 'Rosa en tu cuadra', dato: 'Rosa ahora pasa por tu cuadra y te saluda.' },
  { id: 'sorpresa-arroyo', zona: 'arroyo', p: 'lina', arte: 'sorpresaLina', t: 'Lina mide la lluvia', dato: 'Lina anota la lluvia de tu barrio cada día.' },
  { id: 'sorpresa-cienaga', zona: 'cienaga', p: 'tomas', arte: 'sorpresaTomas', t: 'Tomás en su canoa', dato: 'Tomás cuida la ciénaga que ayudaste a limpiar.' },
  { id: 'sorpresa-techos', zona: 'techos', p: 'vale', arte: 'sorpresaVale', t: 'Vale en los techos', dato: 'Vale encendió los paneles de tu barrio.' },
  { id: 'sorpresa-parque', zona: 'parque', p: 'don-abel', arte: 'sorpresaAbel', t: 'Don Abel siembra', dato: 'Don Abel sembró un árbol con tu nombre de inventor.' },
  { id: 'sorpresa-colegio', zona: 'colegio', p: 'seno-ines', arte: 'sorpresaInes', t: 'La seño y tu infografía', dato: 'La seño Inés pegó tu infografía en el salón.' },
  { id: 'sorpresa-plaza', zona: 'plaza', p: 'julian', arte: 'sorpresaJulian', t: 'Julián en su taller', dato: 'Julián guardó tu boceto en la vitrina del taller.' }
];
CH.cromos = () => {
  const L = [];
  // Orden del álbum: por zona (episodios, minijuego, sorpresa) y el reto al final. Así cada página va numerada en orden.
  CH.ZONAS.forEach(z => {
    (CH.RUTAS[z.id] || []).forEach(ep => L.push({ id: ep.id, zona: z.id, tipo: ep.dorado ? 'dorado' : 'episodio', ...ep.cromo }));
    CH.JUEGOS_INFO.filter(j => j.zona === z.id).forEach(j => L.push({ id: 'juego-' + j.id, zona: j.zona, tipo: 'juego', t: j.nombre, o: j.oc || j.o, dato: 'Llegaste al nivel 8.', f: null }));
    CH.SORPRESAS.filter(s => s.zona === z.id).forEach(s => L.push({ ...s, tipo: 'sorpresa', f: null }));
  });
  CH.RETO.forEach((t, i) => L.push({ id: 'reto-' + (i + 1), zona: 'reto', tipo: 'sello', t: 'Día ' + (i + 1), dia: i + 1, o: CH.RETO_ARTE[i][0], pose: CH.RETO_ARTE[i][1], dato: t, f: null }));
  return CH.genero ? L.map(c => ({ ...c, t: CH.genero(c.t), dato: CH.genero(c.dato) })) : L;
};

/* ---------- Casillero: accesorios que se abren con chispas (sin tienda ni monedas) ---------- */
CH.ACCESORIOS = [
  { id: 'gafas', n: 'Gafas de soldar', estrellas: 10, o: 'gafas' },
  { id: 'casco', n: 'Casco solar', estrellas: 25, o: 'casco' },
  { id: 'botas', n: 'Botas de manglar', estrellas: 40, o: 'botas' },
  { id: 'guantes', n: 'Guantes de recicladora', estrellas: 55, o: 'guantes' },
  { id: 'regadera', n: 'Regadera de jardinero', estrellas: 70, o: 'regadera' },
  { id: 'farol', n: 'Farol de luciérnaga', estrellas: 90, o: 'bombillo' },
  // 2.23.17: seis más para cuando se puedan vestir (Cocuyo y los 6 avatares). Por ahora salen como «Próximamente».
  { id: 'vueltiao', n: 'Sombrero vueltiao', estrellas: 0, o: 'sombrero' },
  { id: 'mochila', n: 'Mochila wayuu', estrellas: 0, o: 'mochila' },
  { id: 'capa', n: 'Capa de hojas', estrellas: 0, o: 'hojas' },
  { id: 'lupa', n: 'Lupa de detective', estrellas: 0, o: 'lupa' },
  { id: 'cinturon', n: 'Cinturón de herramientas', estrellas: 0, o: 'herramientas' },
  { id: 'chaleco', n: 'Chaleco de brigada', estrellas: 0, o: 'chaleco' }
];
/* 2.14.0 (PED-05): marcos para el avatar. 2.23.17: más baratos, porque por ahora son lo único que se puede poner. */
CH.MARCOS = [
  { id: 'cocuyo', n: 'Marco Cocuyo', estrellas: 20 },
  { id: 'manglar', n: 'Marco Manglar', estrellas: 40 },
  { id: 'arroyo', n: 'Marco Arroyo', estrellas: 60 },
  { id: 'sol', n: 'Marco Sol', estrellas: 80 },
  { id: 'feria', n: 'Marco Feria', estrellas: 100 }
];

/* ---------- Modo aula: 8 sesiones de 45 minutos ---------- */
CH.AULA = [
  { z: 'casa', t: 'Separar en la fuente', g: 'En grupos, clasifiquen en tres cajas (blanca, negra y verde) un kit de empaques limpios traídos de casa.' },
  { z: 'cuadra', t: 'El viaje de la basura', g: 'Dramaticen el viaje de una botella: casa, recicladora, estación y fábrica. Inviten a hablar del trabajo de los recicladores con respeto.' },
  { z: 'arroyo', t: 'Agua de lluvia', g: 'Construyan un medidor de lluvia con una botella para el patio del colegio. Repasen la regla: con lluvia, lejos del arroyo.' },
  { z: 'cienaga', t: 'El manglar', g: 'Dibujen en un mural la franja del manglar: mangle rojo en la orilla, negro más adentro y blanco en lo alto, con sus animales.' },
  { z: 'techos', t: 'Energía limpia', g: 'Hagan un recorrido por el colegio contando luces y aparatos prendidos sin uso. Propongan tres acciones.' },
  { z: 'parque', t: 'Calor y sombra', g: 'Con permiso, comparen al tacto (sin quemarse) una banca al sol y otra a la sombra. Marquen en un plano del colegio dónde falta sombra.' },
  { z: 'colegio', t: 'Detectives de datos', g: 'Cada grupo convierte un dato de la app en un pictograma honesto, con eje en cero y fuente.' },
  { z: 'plaza', t: 'Feria de inventos', g: 'Cada grupo presenta un invento: problema, tecnología verde, para quién y cómo lo probaron.' }
];

/* ---------- Íconos de objetos (respaldo). Trazo café de Cocuyo. ---------- */
(() => {
  const K = '#5A3526', W = 'stroke="#5A3526" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  const v = c => `<svg viewBox="0 0 48 48" aria-hidden="true">${c}</svg>`;
  CH.ICO = {
    canecas: v(`<rect x="3" y="18" width="13" height="24" rx="3" fill="#FFF" ${W}/><rect x="17.5" y="18" width="13" height="24" rx="3" fill="#2B2B2B" ${W}/><rect x="32" y="18" width="13" height="24" rx="3" fill="#2E7D45" ${W}/><path d="M2 15h15M16.5 15h15M31 15h15" ${W}/>`),
    camion: v(`<rect x="3" y="14" width="26" height="20" rx="3" fill="#2E7D45" ${W}/><path d="M29 20h9l6 7v7H29z" fill="#FFF0D6" ${W}/><circle cx="12" cy="36" r="5" fill="#5A3526"/><circle cx="36" cy="36" r="5" fill="#5A3526"/>`),
    saco: v(`<path d="M14 12c4 3 16 3 20 0l3 26c0 4-26 4-26 0z" fill="#E7C89B" ${W}/><path d="M17 10h14" ${W}/>`),
    sumidero: v(`<rect x="6" y="16" width="36" height="20" rx="4" fill="#8C8C8C" ${W}/><path d="M13 20v12M19 20v12M25 20v12M31 20v12M37 20v12" stroke="#3A3A3A" stroke-width="3" stroke-linecap="round"/>`),
    gota: v(`<path d="M24 6C18 16 12 22 12 29a12 12 0 0 0 24 0c0-7-6-13-12-23z" fill="#7CC4E8" ${W}/><path d="M19 30a5 5 0 0 0 5 5" stroke="#FFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>`),
    trampa: v(`<path d="M4 34h40" stroke="#1F6FA8" stroke-width="5" stroke-linecap="round"/><rect x="8" y="10" width="32" height="26" rx="2" fill="none" ${W}/><path d="M14 10v26M20 10v26M26 10v26M32 10v26" ${W}/><circle cx="17" cy="28" r="3" fill="#E85D2A"/>`),
    regla: v(`<rect x="18" y="4" width="12" height="40" rx="2" fill="#FFD34D" ${W}/><path d="M18 11h5M18 18h7M18 25h5M18 32h7M18 39h5" ${W}/>`),
    patio: v(`<rect x="6" y="20" width="36" height="22" fill="#F8E6CB" ${W}/><path d="M4 21 24 7l20 14" fill="#D9667B" ${W}/><rect x="19" y="28" width="10" height="14" fill="#7CC4E8" ${W}/>`),
    medusa: v(`<path d="M10 24a14 12 0 0 1 28 0z" fill="#E7B6E0" ${W}/><path d="M15 25c0 6 3 8 0 14M22 25c0 7 3 9 0 15M29 25c0 6 3 8 0 14M35 25c0 5 2 7 0 11" fill="none" ${W}/>`),
    mangle: v(`<circle cx="24" cy="15" r="11" fill="#2E8B57" ${W}/><path d="M24 24v8M24 28c-6 2-9 8-12 14M24 28c6 2 9 8 12 14M24 30c-2 4-3 8-3 12M24 30c2 4 3 8 3 12" fill="none" stroke="#8A4B2A" stroke-width="2.5" stroke-linecap="round"/><path d="M4 42h40" stroke="#1F6FA8" stroke-width="3" stroke-linecap="round"/>`),
    ostra: v(`<path d="M8 28c4-12 28-12 32 0-4 8-28 8-32 0z" fill="#CFC6B8" ${W}/><path d="M14 26c6-4 14-4 20 0" fill="none" ${W}/>`),
    cangrejo: v(`<ellipse cx="24" cy="28" rx="13" ry="9" fill="#E85D2A" ${W}/><circle cx="19" cy="18" r="2.5" fill="#2B211D"/><circle cx="29" cy="18" r="2.5" fill="#2B211D"/><path d="M11 26 5 20M37 26l6-6M13 33l-6 5M35 33l6 5" ${W}/>`),
    garza: v(`<path d="M28 8c4 0 5 3 3 6-3 4-6 6-6 12 4 0 10 2 10 8s-6 8-12 6l-6-4" fill="#FFF" ${W}/><path d="M31 10l9 2" stroke="#FFB627" stroke-width="3" stroke-linecap="round"/><path d="M22 38v8M26 38v8" ${W}/>`),
    barro: v(`<path d="M4 30c6-4 12 2 20-2s14 2 20-2v14H4z" fill="#8A6A4A" ${W}/><circle cx="16" cy="34" r="2" fill="#5A3526"/><circle cx="30" cy="37" r="2" fill="#5A3526"/>`),
    raices: v(`<path d="M24 4v14M24 18c-8 4-12 12-16 22M24 18c8 4 12 12 16 22M24 20c-3 6-4 12-4 20M24 20c3 6 4 12 4 20" fill="none" stroke="#8A4B2A" stroke-width="3" stroke-linecap="round"/><path d="M4 38c6-2 10 2 20 0s14 2 20 0" stroke="#1F6FA8" stroke-width="3" fill="none" stroke-linecap="round"/>`),
    ola: v(`<path d="M2 30c6-10 14-10 18 0 4-10 12-10 16 0 4-6 8-6 10-2v12H2z" fill="#4BA3D3" ${W}/><path d="M8 26c4-4 8-4 10 0" stroke="#FFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>`),
    propagulo: v(`<path d="M24 6c3 8 3 22 0 36-3-14-3-28 0-36z" fill="#6E8B3D" ${W}/><path d="M24 6c-3-2-6-2-8 0M24 6c3-2 6-2 8 0" fill="none" ${W}/>`),
    arbol: v(`<circle cx="24" cy="18" r="14" fill="#3E9B5E" ${W}/><rect x="21" y="28" width="6" height="16" fill="#8A4B2A" ${W}/>`),
    represa: v(`<path d="M6 12h36l-6 30H12z" fill="#CFC6B8" ${W}/><path d="M16 42c2-6 6-10 8-14 2 4 6 8 8 14" fill="#7CC4E8" ${W}/>`),
    cable: v(`<path d="M10 42 16 8h2l6 34M30 42l6-34h2l6 34" fill="none" ${W}/><path d="M17 12c6 6 14 6 20 0" fill="none" stroke="#2B211D" stroke-width="2"/>`),
    bombillo: v(`<path d="M24 5a13 13 0 0 0-7 24c2 2 2 4 2 6h10c0-2 0-4 2-6A13 13 0 0 0 24 5z" fill="#FFE58A" ${W}/><rect x="19" y="35" width="10" height="7" rx="2" fill="#CFC6B8" ${W}/>`),
    luna: v(`<path d="M30 6a16 16 0 1 0 12 26A14 14 0 0 1 30 6z" fill="#FFE58A" ${W}/>`),
    nube: v(`<path d="M12 36a8 8 0 0 1 0-16 10 10 0 0 1 19-3 9 9 0 0 1 5 19z" fill="#E6EDF2" ${W}/>`),
    lluvia: v(`<path d="M12 26a8 8 0 0 1 0-16 10 10 0 0 1 19-3 9 9 0 0 1 5 19z" fill="#C9D6DF" ${W}/><path d="M14 32l-2 6M24 32l-2 6M34 32l-2 6" stroke="#1F6FA8" stroke-width="3" stroke-linecap="round"/>`),
    cargador: v(`<rect x="10" y="8" width="16" height="22" rx="3" fill="#FFF" ${W}/><path d="M14 4v4M22 4v4M18 30c0 8 6 10 14 10h8" fill="none" ${W}/>`),
    tele: v(`<rect x="5" y="9" width="38" height="25" rx="3" fill="#4BA3D3" ${W}/><path d="M18 42h12M24 34v8" ${W}/>`),
    ventilador: v(`<circle cx="24" cy="20" r="14" fill="#FFF" ${W}/><path d="M24 20c0-8 6-10 6-4s-6 4-6 4 8 0 6 6-6-2-6-6c0 6-8 6-6 0s6-6 6-6" fill="#7CC4E8" ${W}/><path d="M24 34v8M16 44h16" ${W}/>`),
    nevera: v(`<rect x="12" y="4" width="24" height="40" rx="3" fill="#F2F2F2" ${W}/><path d="M12 18h24M16 10v4M16 22v6" ${W}/>`),
    termometro: v(`<path d="M20 30V9a4 4 0 0 1 8 0v21a8 8 0 1 1-8 0z" fill="#FFF" ${W}/><circle cx="24" cy="36" r="5" fill="#E85D2A"/><path d="M24 34V14" stroke="#E85D2A" stroke-width="3" stroke-linecap="round"/>`),
    banca: v(`<path d="M6 22h36M6 28h36" stroke="#B5763F" stroke-width="5" stroke-linecap="round"/><path d="M10 28v12M38 28v12M6 34h36" ${W}/>`),
    mangoFruta: v(`<path d="M14 18c8-10 24-4 22 10s-18 16-24 8 0-12 2-18z" fill="#FFB627" ${W}/><path d="M28 12c2-4 6-6 10-5-1 4-5 6-10 5z" fill="#3E9B5E" ${W}/>`),
    nido: v(`<path d="M8 26c0 10 32 10 32 0z" fill="#B5763F" ${W}/><ellipse cx="18" cy="24" rx="4" ry="5" fill="#E7F0F6" ${W}/><ellipse cx="28" cy="24" rx="4" ry="5" fill="#E7F0F6" ${W}/>`),
    pajaro: v(`<path d="M10 26c0-8 8-12 16-10l8-4-2 8c4 6-2 14-10 14-6 0-12-2-12-8z" fill="#1F6FA8" ${W}/><circle cx="28" cy="20" r="2" fill="#FFF"/><path d="M36 22l6 1" stroke="#FFB627" stroke-width="3" stroke-linecap="round"/>`),
    fuente: v(`<path d="M8 36h32l-4 8H12z" fill="#CFC6B8" ${W}/><path d="M24 36V16M24 16c-6 0-10 6-10 12M24 16c6 0 10 6 10 12" fill="none" stroke="#4BA3D3" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="12" r="3" fill="#7CC4E8"/>`),
    lupa: v(`<circle cx="20" cy="20" r="12" fill="#DDEFF7" ${W}/><path d="M29 29l12 12" stroke="#5A3526" stroke-width="5" stroke-linecap="round"/>`),
    libreta: v(`<rect x="10" y="5" width="28" height="38" rx="3" fill="#FFF0D6" ${W}/><path d="M16 14h16M16 21h16M16 28h10" ${W}/>`),
    grafica: v(`<path d="M8 6v34h34" fill="none" ${W}/><rect x="13" y="24" width="6" height="16" fill="#5B4BD6"/><rect x="22" y="14" width="6" height="26" fill="#1F7A5C"/><rect x="31" y="20" width="6" height="20" fill="#E85D2A"/>`),
    velcro: v(`<rect x="6" y="14" width="36" height="9" rx="2" fill="#5B4BD6" ${W}/><rect x="6" y="25" width="36" height="9" rx="2" fill="#E85D2A" ${W}/>`),
    cadillo: v(`<circle cx="24" cy="24" r="9" fill="#8A6A4A" ${W}/><path d="M24 9v6M24 33v6M9 24h6M33 24h6M13 13l4 4M31 31l4 4M13 35l4-4M31 17l4-4" ${W}/>`),
    tren: v(`<path d="M4 34h28c10 0 14-6 12-10-2-6-14-10-26-10H4z" fill="#FFF" ${W}/><path d="M10 20h20" stroke="#1F6FA8" stroke-width="4"/><path d="M4 40h40" ${W}/>`),
    martin: v(`<path d="M8 28c0-8 6-12 14-12l20-4-16 10c4 6 0 12-8 12-6 0-10-2-10-6z" fill="#1F6FA8" ${W}/><path d="M12 30c4 2 8 2 12 0" fill="#E85D2A" ${W}/><circle cx="20" cy="22" r="2" fill="#FFF"/>`),
    edificio: v(`<rect x="12" y="6" width="24" height="38" fill="#CFC6B8" ${W}/><path d="M18 12h4M26 12h4M18 20h4M26 20h4M18 28h4M26 28h4" ${W}/><path d="M24 6V2" ${W}/>`),
    termitero: v(`<path d="M10 44c2-14 6-34 14-40 8 6 12 26 14 40z" fill="#C98B52" ${W}/><path d="M24 14v26M18 24c4 2 8 2 12 0" fill="none" ${W}/>`),
    ventana: v(`<rect x="8" y="6" width="32" height="36" fill="#BFE3F2" ${W}/><path d="M24 6v36M8 24h32" ${W}/>`),
    arana: v(`<circle cx="24" cy="24" r="16" fill="none" ${W}/><circle cx="24" cy="24" r="9" fill="none" ${W}/><path d="M24 8v32M8 24h32M13 13l22 22M35 13 13 35" ${W}/>`),
    sensor: v(`<rect x="14" y="16" width="20" height="24" rx="4" fill="#FFF" ${W}/><circle cx="24" cy="28" r="4" fill="#E85D2A"/><path d="M16 10c5-4 11-4 16 0M19 6c3-2 7-2 10 0" fill="none" ${W}/>`),
    escuela: v(`<rect x="8" y="18" width="32" height="24" fill="#F8E6CB" ${W}/><path d="M5 19 24 6l19 13" fill="#5B4BD6" ${W}/><rect x="20" y="30" width="8" height="12" fill="#5B4BD6" ${W}/>`),
    lapiz: v(`<path d="M8 40l3-10L32 9l7 7-21 21z" fill="#FFB627" ${W}/><path d="M8 40l3-10 7 7z" fill="#F8E6CB" ${W}/>`),
    abono: v(`<path d="M10 20h28l-3 22H13z" fill="#8A6A4A" ${W}/><path d="M18 18c0-6 6-10 6-10s6 4 6 10" fill="#3E9B5E" ${W}/>`),
    gafas: v(`<circle cx="15" cy="24" r="8" fill="#7CC4E8" ${W}/><circle cx="33" cy="24" r="8" fill="#7CC4E8" ${W}/><path d="M23 24h2M4 22h3M41 22h3" ${W}/>`),
    casco: v(`<path d="M8 32a16 16 0 0 1 32 0z" fill="#FFB627" ${W}/><path d="M4 32h40M24 16v6" ${W}/>`),
    botas: v(`<path d="M10 8h10v26h10v8H10z" fill="#FFD34D" ${W}/><path d="M28 8h8v34" fill="none" ${W}/>`),
    guantes: v(`<path d="M14 42V20c0-3 4-3 4 0V10c0-3 4-3 4 0v8-10c0-3 4-3 4 0v12-6c0-3 4-3 4 0v16c0 6-4 12-10 12z" fill="#F8E6CB" ${W}/>`),
    regadera: v(`<path d="M10 20h22v18H10z" fill="#3E9B5E" ${W}/><path d="M32 24l10-8M10 24c-6 0-6 10 0 10" fill="none" ${W}/>`),
    cocuyo: (window.ARTE && ARTE.cocuyo.bien) || ''
  };
})();

/* 2.17.0 (AUD-03): voces grabadas para frases que no tienen id propio (charlas, saludos de los minijuegos y datos de los cromos).
   Se buscan por el texto ya resuelto (con género y nivel). Si el archivo no existe, habla la voz del sistema. */
(() => {
  window.CH.VOZ_TEXTO = {
    "¿Separar la basura? Uy, mijo, eso es mucho trabajo.": "ch-casa-4-0-n0-m",
    "¿Separar la basura? Uy, mija, eso es mucho trabajo.": "ch-casa-4-0-n0-f",
    "Bueno, si tú me ayudas… ¿y para qué sirve?": "ch-casa-4-0-n0-r0",
    "Así no me convences. Explícame mejor.": "ch-casa-4-0-n0-r1",
    "¿Y para qué sirve separar?": "ch-casa-4-0-n1",
    "¡Ah! Entonces no es basura, es material.": "ch-casa-4-0-n1-r0",
    "Mmm, ¿y qué más? Algo más importante.": "ch-casa-4-0-n1-r1",
    "¿Y dónde ponemos tres canecas en esta cocina tan chiquita?": "ch-casa-4-0-n2",
    "¡Eso sí cabe! Mañana mismo empezamos.": "ch-casa-4-0-n2-r0",
    "Uy, eso cuesta. ¿No habrá algo más sencillo?": "ch-casa-4-0-n2-r1",
    "Bueno… ¿y de verdad sirve?": "ch-casa-4-0-x0-r0",
    "¿De verdad sirve? Si al final todo se lo lleva el camión.": "ch-casa-4-0-x1",
    "¡No sabía que era tan poquito! Entonces sí ayuda.": "ch-casa-4-0-x1-r0",
    "¿Seguro? Revuelto se ensucia todo. Piénsalo.": "ch-casa-4-0-x1-r1",
    "¿Y las pilas viejas que tengo en el cajón?": "ch-casa-4-0-x2",
    "Las guardo aparte y las llevamos juntos.": "ch-casa-4-0-x2-r0",
    "Mmm, las pilas son peligrosas en la basura común.": "ch-casa-4-0-x2-r1",
    "¿Sabes qué es lo que más me ayuda?": "ch-cuadra-2-1-n0",
    "¡Exacto! Así el cartón no se moja y lo puedo vender.": "ch-cuadra-2-1-n0-r0",
    "Uy, no. Revuelto se ensucia y se pierde.": "ch-cuadra-2-1-n0-r1",
    "A veces la gente no me saluda, como si no me viera.": "ch-cuadra-2-1-n1",
    "¡Gracias! Eso me alegra el día.": "ch-cuadra-2-1-n1-r0",
    "Es material que vale. Y cuidar el barrio es un trabajo importante.": "ch-cuadra-2-1-n1-r1",
    "¿Sabes por qué el cartón mojado me sirve menos?": "ch-cuadra-2-1-x0",
    "¡Exacto! Por eso la bolsa blanca va limpia y seca.": "ch-cuadra-2-1-x0-r0",
    "Pesa más, sí, pero mojado casi nadie lo compra.": "ch-cuadra-2-1-x0-r1",
    "En Colombia, los recicladores de oficio prestamos un servicio público. ¿Sabes qué quiere decir?": "ch-cuadra-2-1-x2",
    "¡Eso! Como el agua o la luz: lo necesitamos todos.": "ch-cuadra-2-1-x2-r0",
    "Jaja, no. Quiere decir que mi trabajo sirve a toda la ciudad.": "ch-cuadra-2-1-x2-r1",
    "¡Hola! Soy Rosa. Recojo las bolsas blancas y las llevo a la estación. Toca una casilla junto a mí para caminar.": "jg-reciclador",
    "La Alcaldía dice que está armando refugios del calor. ¿Qué crees que tiene uno?": "ch-parque-4-0-n0",
    "¡Eso! Con fuentes, árboles y sombra.": "ch-parque-4-0-n0-r0",
    "Uy, eso calienta más. Piensa en lo que refresca.": "ch-parque-4-0-n0-r1",
    "Y en tu casa, ¿dónde te refugias cuando hace mucho calor?": "ch-parque-4-0-n1",
    "¡Muy bien! Y toma agua seguido.": "ch-parque-4-0-n1-r0",
    "¡No! Al mediodía el techo es el lugar más caliente.": "ch-parque-4-0-n1-r1",
    "¿Por qué una calle con árboles es más fresca que una de puro cemento?": "ch-parque-4-0-x1",
    "¡Muy bien! Son como aires acondicionados naturales.": "ch-parque-4-0-x1-r0",
    "No es eso. Piensa en la sombra y en lo que hacen las hojas.": "ch-parque-4-0-x1-r1",
    "¿A qué hora conviene no jugar al sol?": "ch-parque-4-0-x2",
    "¡Exacto! A esa hora, sombra y agua.": "ch-parque-4-0-x2-r0",
    "Temprano el sol todavía es suave. ¿Cuándo pega más fuerte?": "ch-parque-4-0-x2-r1",
    "¡Buenas! Soy Don Abel. Un árbol da sombra a su alrededor: arriba, abajo y a los lados. ¿Dónde siembras uno solo para dar sombra a la banca y al paradero?": "jg-sombra",
    "¡Llueve fuerte! ¿Qué le pasa a tu invento?": "ch-plaza-4-1-n0",
    "¡Buena mejora! Resiste la lluvia.": "ch-plaza-4-1-n0-r0",
    "¡No! Con lluvia, lejos del arroyo. Busca otra idea.": "ch-plaza-4-1-n0-r1",
    "Ahora hace un sol durísimo. ¿Aguanta?": "ch-plaza-4-1-n1",
    "¡Muy bien pensado!": "ch-plaza-4-1-n1-r0",
    "Mmm, entonces no duraría. ¿Cómo lo proteges?": "ch-plaza-4-1-n1-r1",
    "Llegó la noche. ¿Funciona sin sol?": "ch-plaza-4-1-n2",
    "¡Exacto! Como en los techos de Vale.": "ch-plaza-4-1-n2-r0",
    "También vale: no todo invento tiene que funcionar de noche.": "ch-plaza-4-1-n2-r1",
    "¡Buena mejora! Ni la lluvia ni el arroyo lo alcanzan.": "ch-plaza-4-1-x0-r0",
    "El techo sirve, pero el agua de la calle pasa por debajo.": "ch-plaza-4-1-x0-r1",
    "¡Muy bien pensado! Lo claro se calienta menos.": "ch-plaza-4-1-x1-r0",
    "El negro se calienta mucho más al sol. ¿Qué color usarías?": "ch-plaza-4-1-x1-r1",
    "Tus compañeros dicen que les sale muy caro. ¿Qué haces?": "ch-plaza-4-1-x3",
    "¡Eso! Más barato y con menos basura.": "ch-plaza-4-1-x3-r0",
    "Si cuesta mucho, pocos lo usan. ¿Cómo lo harías más barato?": "ch-plaza-4-1-x3-r1",
    "La caneca de la cocina. En Colombia, de cada 10 kilos de basura solo 1 se aprovecha.": "cr-casa-1",
    "Tres canecas. Blanca, negra y verde: el código de todo el país desde 2021.": "cr-casa-2",
    "Limpio y seco. La bolsa blanca es para lo aprovechable, limpio y seco.": "cr-casa-3",
    "Mi casa separa. Separar en casa es el primer paso para que algo tenga otra vida.": "cr-casa-4",
    "Banda clasificadora. Llegaste al nivel 8.": "cr-juego-banda",
    "El camión de la basura. Lo que llega al relleno sanitario se entierra y ya no se recicla.": "cr-cuadra-1",
    "Rosa. En Colombia hay casi 77.000 recicladores de oficio registrados.": "cr-cuadra-2",
    "La estación. Barranquilla tiene 82 estaciones de clasificación.": "cr-cuadra-3",
    "Segunda vida. El vidrio se recicla sin fin y vuelve como frasco nuevo en unos 30 días.": "cr-cuadra-4",
    "Ruta del reciclador. Llegaste al nivel 8.": "cr-juego-reciclador",
    "Rosa en tu cuadra. Rosa ahora pasa por tu cuadra y te saluda.": "cr-sorpresa-cuadra",
    "Lina y su medidor. Con lluvia: lejos del arroyo y de la calle.": "cr-arroyo-1",
    "El sumidero. Según la Alcaldía, Barranquilla ha canalizado unos 70 kilómetros de arroyos desde 2008.": "cr-arroyo-2",
    "La trampa. Según la Alcaldía, la trampa del arroyo León sacó cerca de 4.000 toneladas de basura.": "cr-arroyo-3",
    "Agua que vuelve a vivir. Con el agua más limpia, en Mallorquín volvieron medusas y mantarrayas.": "cr-arroyo-4",
    "La trampa del arroyo. Llegaste al nivel 8.": "cr-juego-arroyo",
    "Lina mide la lluvia. Lina anota la lluvia de tu barrio cada día.": "cr-sorpresa-arroyo",
    "El manglar. Colombia tiene unas 290.700 hectáreas de manglar.": "cr-cienaga-1",
    "Raíces que protegen. En Providencia, durante el huracán Iota, los manglares redujeron el daño en las casas.": "cr-cienaga-2",
    "Carbono azul. Manglares, pastos marinos y marismas guardan la mitad del carbono enterrado en el fondo del mar.": "cr-cienaga-3",
    "Mi manglar. El mangle rojo vive en la orilla y protege la costa.": "cr-cienaga-4",
    "Manglar vivo. Llegaste al nivel 8.": "cr-juego-manglar",
    "Tomás en su canoa. Tomás cuida la ciénaga que ayudaste a limpiar.": "cr-sorpresa-cienaga",
    "La represa. En Colombia, el 55 % de la capacidad eléctrica es hidráulica.": "cr-techos-1",
    "Vale. Colombia superó los 4.600 megavatios de energía solar y eólica en 2026.": "cr-techos-2",
    "Día y noche. Casi 1 de cada 5 partes de la capacidad eléctrica ya viene del sol y del viento.": "cr-techos-3",
    "Cazador de energía. La energía más limpia es la que no se gasta.": "cr-techos-4",
    "Red del barrio. Llegaste al nivel 8.": "cr-juego-red",
    "Vale en los techos. Vale encendió los paneles de tu barrio.": "cr-sorpresa-techos",
    "Bajo la sombra. Una superficie a la sombra puede estar de 11 a 25 °C más fresca.": "cr-parque-1",
    "Don Abel. El 22 % de Barranquilla está cubierto por copas de árboles.": "cr-parque-2",
    "Sembradores. Según la Alcaldía, Barranquilla ha sembrado más de 200.000 árboles.": "cr-parque-3",
    "Refugio del calor. La Alcaldía dice que está diseñando refugios climáticos con agua, árboles y sombra.": "cr-parque-4",
    "Sombra para todos. Llegaste al nivel 8.": "cr-juego-sombra",
    "Don Abel siembra. Don Abel sembró un árbol con tu nombre de inventor.": "cr-sorpresa-parque",
    "Seño Inés. Un dato sirve si dice de dónde salió: siempre con su fuente.": "cr-colegio-1",
    "Lupa de detective. Una gráfica honesta empieza su eje en cero y dice su fuente.": "cr-colegio-2",
    "Mi bitácora. Tus datos se guardan solo en este aparato.": "cr-colegio-3",
    "Mi infografía. Una infografía cuenta una historia con datos y dibujos.": "cr-colegio-4",
    "Detective de datos. Llegaste al nivel 8.": "cr-juego-detective",
    "La seño Inés. La seño Inés pegó tu infografía en el salón.": "cr-sorpresa-colegio",
    "Luz fría. La luz de la luciérnaga casi no produce calor.": "cr-plaza-1",
    "Julián. Los inventores empiezan con un problema, no con una máquina.": "cr-plaza-2",
    "Mi boceto. Dibujar una idea ayuda a mejorarla.": "cr-plaza-3",
    "A prueba. Probar y mejorar es parte de inventar.": "cr-plaza-4",
    "Inventora del barrio. ¡Encendiste el barrio entero!": "cr-plaza-5",
    "Inventor del barrio. ¡Encendiste el barrio entero!": "cr-plaza-5-m",
    "Julián en su taller. Julián guardó tu boceto en la vitrina del taller.": "cr-sorpresa-plaza",
    "Día 1. Encuentra tres cosas reciclables en tu casa.": "cr-reto-1",
    "Día 2. Enjuaga un envase antes de botarlo.": "cr-reto-2",
    "Día 3. Apaga una luz que nadie esté usando.": "cr-reto-3",
    "Día 4. Dibuja un animal del manglar.": "cr-reto-4",
    "Día 5. Cuenta las bolsas de basura de hoy en la bitácora.": "cr-reto-5",
    "Día 6. Busca el lugar con más sombra y más fresco de tu casa.": "cr-reto-6",
    "Día 7. Pregunta a un adulto qué hacen en casa con las pilas usadas.": "cr-reto-7",
    "Día 8. Dale un segundo uso a un frasco.": "cr-reto-8",
    "Día 9. Revisa tu medidor de lluvia, desde la casa.": "cr-reto-9",
    "Día 10. Desconecta con un adulto un cargador que no se esté usando.": "cr-reto-10",
    "Día 11. Cuéntale a alguien un dato que aprendiste.": "cr-reto-11",
    "Día 12. Mira desde la ventana un árbol cercano y ponle nombre.": "cr-reto-12",
    "Día 13. Compara tu bitácora del primer día con la de hoy.": "cr-reto-13",
    "Día 14. Presenta tu invento a tu familia.": "cr-reto-14",
    "¡Llegan cosas por la banda! Toca la caneca correcta para cada una. También puedes arrastrarla.": "jg-banda",
    "¡Hola! Soy Lina. Toca la basura que baja por el arroyo. Las hojas y semillas déjalas pasar.": "jg-arroyo",
    "¡Buenas! Soy Tomás. Cada mangle tiene su franja. Toca un mangle y luego su lugar.": "jg-manglar",
    "¡Hola! Soy Vale. El panel solar ya tiene energía. Toca los cables para girarlos y lleva la luz a las casas.": "jg-red"
    };
})();
