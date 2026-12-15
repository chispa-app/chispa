/* chispa 2.0 · motor de episodios y biblioteca de actividades.
   Cada actividad se resuelve tocando; arrastrar es opcional (WCAG 2.2, 2.5.7). Nada tiene tiempo límite. */
'use strict';
(() => {
  const CH = window.CH, esc = CH.esc, T = CH.texto;
  const ACT = CH.ACT = {};

  /* ---------- Piezas de interfaz ---------- */
  // 2.23.4: canecas ilustradas (cuerpo cónico con tapa y asa, luz y sombra, símbolo de cada una) y el punto especial
  // como un buzón rojo de recolección con una pila y un remedio. Un solo dibujo para todas las pantallas que las usan.
  const K = '#2B211D';
  const CANECA_C = {
    blanca: { cuerpo: '#FFFFFF', tapa: '#F1EBE4', sombra: '#D9D0C6' },
    negra: { cuerpo: '#34302F', tapa: '#4A4544', sombra: '#1E1B1A' },
    verde: { cuerpo: '#2E9A52', tapa: '#40B067', sombra: '#1F7A3E' }
  };
  const SIMBOLO = {
    blanca: `<g fill="none" stroke="#3E8E5A" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21.4 28.6 L24 24.2 L27.6 30.4"/><path d="M26.2 29.6 L27.8 30.6 L28.4 28.8"/><path d="M29.4 33 L31 35.8 H23.6"/><path d="M25 34.4 L23.4 35.8 L25 37.2"/><path d="M20.4 35.8 H17 L19.6 31.3"/><path d="M18.2 32.2 L19.8 31 L21 32.6"/></g>`,
    negra: `<path d="M20.2 33 Q20.2 29.6 22.6 29.2 L21.6 26.8 H26.4 L25.4 29.2 Q27.8 29.6 27.8 33 V36.4 Q27.8 38.6 25.6 38.6 H22.4 Q20.2 38.6 20.2 36.4 Z" fill="#8C8580" stroke="#1E1B1A" stroke-width="1.2"/><path d="M22.4 29.2 H25.6" stroke="#1E1B1A" stroke-width="1.4" stroke-linecap="round"/>`,
    verde: `<path d="M18.6 38.4 C17.8 30.4 22.6 25.4 30.2 25.2 C31 33 26.2 38.4 18.6 38.4 Z" fill="#B7E39A" stroke="#1F5F33" stroke-width="1.4"/><path d="M19.8 37.2 C22.8 33.8 25.6 31 28.6 27.4" fill="none" stroke="#1F5F33" stroke-width="1.2" stroke-linecap="round"/>`
  };
  const canecaSVG = id => {
    if (id === 'especial') return `<svg viewBox="0 0 48 56" aria-hidden="true"><ellipse cx="24" cy="53.2" rx="17" ry="2.6" fill="#000" opacity=".14"/>
      <rect x="8" y="16" width="32" height="36" rx="4.5" fill="#E2553F" stroke="${K}" stroke-width="2.2"/><path d="M36 18 V49 Q36 50 35 50" stroke="#000" stroke-opacity=".14" stroke-width="3" fill="none"/><path d="M11.5 20 V47" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="5.5" y="9.5" width="37" height="8.5" rx="3.5" fill="#F07260" stroke="${K}" stroke-width="2.2"/><rect x="15.5" y="12.4" width="17" height="2.8" rx="1.4" fill="${K}"/>
      <rect x="12.5" y="22" width="23" height="24" rx="3.5" fill="#FFF8EE" stroke="${K}" stroke-width="1.8"/>
      <rect x="15.6" y="28" width="9.6" height="14.6" rx="2" fill="#FFC94D" stroke="${K}" stroke-width="1.5"/><rect x="18.4" y="26" width="4" height="2.4" rx=".7" fill="${K}"/><path d="M20.4 31.6 V35.6 M18.4 33.6 H22.4" stroke="${K}" stroke-width="1.3" stroke-linecap="round"/><path d="M17.6 38.6 H23.2" stroke="${K}" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>
      <g transform="rotate(-38 30.4 31.4)"><rect x="26.6" y="29" width="7.8" height="4.8" rx="2.4" fill="#FFFFFF" stroke="${K}" stroke-width="1.3"/><path d="M30.5 29.1 h1.5 a2.3 2.3 0 0 1 0 4.6 h-1.5 z" fill="#5FB4E8"/><path d="M30.5 29 v4.8" stroke="${K}" stroke-width="1.1"/></g>
      <circle cx="30.4" cy="40.6" r="2.4" fill="#F2B544" stroke="${K}" stroke-width="1.2"/></svg>`;
    const c = CANECA_C[id] || CANECA_C.blanca;
    return `<svg viewBox="0 0 48 56" aria-hidden="true"><ellipse cx="24" cy="53.2" rx="16" ry="2.6" fill="#000" opacity=".14"/>
      <path d="M9 17 L12 48.6 Q12.4 52 15.8 52 H32.2 Q35.6 52 36 48.6 L39 17 Z" fill="${c.cuerpo}" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M33.6 18 L36.6 18 L33.8 48.4 Q33.5 50.6 31.4 50.8 Z" fill="${c.sombra}" opacity=".85"/>
      <path d="M13.8 20.5 L15.7 46.5" stroke="#FFFFFF" stroke-opacity="${id === 'blanca' ? '.9' : '.32'}" stroke-width="2.4" stroke-linecap="round"/>
      ${SIMBOLO[id] || ''}
      <path d="M19.2 10 V7.6 Q19.2 5.8 21 5.8 H27 Q28.8 5.8 28.8 7.6 V10" fill="none" stroke="${K}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M6 13 Q6 10 9 10 H39 Q42 10 42 13 V15.4 Q42 18 39.4 18 H8.6 Q6 18 6 15.4 Z" fill="${c.tapa}" stroke="${K}" stroke-width="2.2"/>
      <path d="M9.4 13 H29" stroke="#FFFFFF" stroke-opacity="${id === 'negra' ? '.28' : '.6'}" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  };
  CH.canecaSVG = canecaSVG;
  // 2.23.6: sacos de la estación de clasificación (zona Cuadra), con el mismo trazo de las canecas.
  // Lo que asoma por la boca (botellas, periódico, frascos, latas) dice qué va en cada saco.
  const SACO_C = {
    plastico: { tela: '#D6E9F8', sombra: '#A9CBE8', franja: '#2F7FC1', borde: '#BCD9F1' },
    papel: { tela: '#F0DDBA', sombra: '#D7B98A', franja: '#A8692E', borde: '#E4C99C' },
    vidrio: { tela: '#D5EEDB', sombra: '#A6D6B2', franja: '#2E9A52', borde: '#BDE3C6' },
    metal: { tela: '#E3E4E8', sombra: '#BCC0C8', franja: '#6D7580', borde: '#CED1D8' }
  };
  // Lo que asoma por la boca del saco: es la pista principal para saber qué va adentro.
  const CONTENIDO = {
    plastico: `<g transform="rotate(-14 17 14)"><path d="M13.4 24 V11.6 Q13.4 9.2 15.4 8 V5.6 H18.6 V8 Q20.6 9.2 20.6 11.6 V24 Z" fill="#E3F3FC" stroke="${K}" stroke-width="1.5" stroke-linejoin="round"/><rect x="14.8" y="3.2" width="4.4" height="2.8" rx=".8" fill="#2F7FC1" stroke="${K}" stroke-width="1.3"/><rect x="13.4" y="14" width="7.2" height="4" fill="#5FB4E8" stroke="${K}" stroke-width="1.1"/><path d="M15.2 10.4 V22" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity=".9"/></g>
      <g transform="rotate(10 30 16)"><path d="M24.6 11 H35.4 L33.6 24 H26.4 Z" fill="#FFFFFF" stroke="${K}" stroke-width="1.5" stroke-linejoin="round"/><path d="M25.2 15 H34.8 L34.2 19 H25.8 Z" fill="#F28AA0"/><rect x="23.8" y="9.4" width="12.4" height="2.4" rx="1" fill="#F7F1EA" stroke="${K}" stroke-width="1.3"/></g>`,
    papel: `<g transform="rotate(-10 18 15)"><rect x="10.6" y="6" width="14" height="18" rx="1" fill="#FFFDF8" stroke="${K}" stroke-width="1.5"/><rect x="12.6" y="8.4" width="10" height="2.4" fill="#4A4544"/><path d="M12.6 13 H22.6 M12.6 15.4 H17.2 M12.6 17.8 H17.2 M12.6 20.2 H22.6" stroke="#8C8580" stroke-width="1.1" stroke-linecap="round"/><rect x="18.6" y="13" width="4" height="5" fill="#C9C2BB"/></g>
      <g transform="rotate(8 31 15)"><path d="M24.4 9.6 H37.6 V24 H24.4 Z" fill="#D59A5C" stroke="${K}" stroke-width="1.5" stroke-linejoin="round"/><path d="M24.4 9.6 L21.6 5.6 H33.6 L37.6 9.6" fill="#E8B57C" stroke="${K}" stroke-width="1.4" stroke-linejoin="round"/><rect x="29.4" y="9.6" width="3.2" height="14.4" fill="#F2D6A8" opacity=".9"/></g>`,
    vidrio: `<g transform="rotate(-12 17 14)"><path d="M13.2 24 V14.4 Q13.2 11.4 15.6 10 V4.6 H18.4 V10 Q20.8 11.4 20.8 14.4 V24 Z" fill="#3FA463" stroke="${K}" stroke-width="1.5" stroke-linejoin="round"/><rect x="15.1" y="2.6" width="3.8" height="2.6" rx=".6" fill="#2A7A45" stroke="${K}" stroke-width="1.2"/><path d="M15 13.6 V22" stroke="#C9F0D4" stroke-width="1.4" stroke-linecap="round"/><rect x="13.2" y="16.4" width="7.6" height="3.6" fill="#F3E6C8" stroke="${K}" stroke-width="1"/></g>
      <g transform="rotate(9 31 16)"><rect x="25" y="11.4" width="12" height="12.6" rx="2.6" fill="#E6F6F8" fill-opacity=".95" stroke="${K}" stroke-width="1.5"/><rect x="26" y="8.4" width="10" height="3.4" rx="1" fill="#CFE9EC" stroke="${K}" stroke-width="1.3"/><path d="M27.4 14 V21.4" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/><path d="M30.4 15 Q31.8 14.2 33.4 15" stroke="#9FD3DA" stroke-width="1.1" fill="none" stroke-linecap="round"/></g>`,
    metal: `<g transform="rotate(-12 17.5 15)"><rect x="12" y="7" width="11" height="17" rx="2" fill="#E0463A" stroke="${K}" stroke-width="1.5"/><path d="M12.4 9.6 H22.6" stroke="${K}" stroke-width="1.1"/><ellipse cx="17.5" cy="7.2" rx="5.2" ry="1.5" fill="#D7DADF" stroke="${K}" stroke-width="1.2"/><path d="M14 13 Q17.5 16.4 21 13" stroke="#FFFFFF" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M13.8 11.4 V22" stroke="#FFFFFF" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round"/></g>
      <g transform="rotate(10 31 17)"><rect x="24.6" y="12" width="13" height="11" rx="1.8" fill="#C7CCD3" stroke="${K}" stroke-width="1.5"/><path d="M24.6 15.4 H37.6 M24.6 19.6 H37.6" stroke="#8E959F" stroke-width="1"/><ellipse cx="31.1" cy="12.2" rx="6.4" ry="1.7" fill="#EEF0F2" stroke="${K}" stroke-width="1.2"/><path d="M28.4 11.8 Q31 10.4 33.4 11.6" stroke="#8E959F" stroke-width="1.1" fill="none"/><path d="M26.2 14 V21" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="1.2" stroke-linecap="round"/></g>`
  };
  const sacoSVG = id => {
    const c = SACO_C[id] || SACO_C.plastico;
    const tejido = [31.6, 46.6].map(y => `<path d="M8.4 ${y} Q24 ${y + 2.2} 39.6 ${y}" stroke="${c.sombra}" stroke-width=".9" fill="none" opacity=".8"/>`).join('');
    return `<svg viewBox="0 0 48 56" aria-hidden="true"><ellipse cx="24" cy="53.4" rx="17" ry="2.4" fill="#000" opacity=".14"/>
      <ellipse cx="24" cy="23.6" rx="15.2" ry="3.4" fill="#3B302B"/>
      <g transform="translate(0 3) translate(24 24) scale(1.12) translate(-24 -24)">${CONTENIDO[id] || ''}</g>
      <path d="M8.6 24 C6.2 31 5 39 6 45.8 Q6.8 51.4 12.4 51.8 Q24 53 35.6 51.8 Q41.2 51.4 42 45.8 C43 39 41.8 31 39.4 24 Q24 27.2 8.6 24 Z" fill="${c.tela}" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
      ${tejido}
      <path d="M6.2 36.6 Q24 40 41.8 36.6 L42 41.6 Q24 45 6 41.6 Z" fill="${c.franja}"/>
      <path d="M37.6 26.6 C40 32 40.8 39 39.8 46 Q39.2 49.6 35.4 50" fill="none" stroke="${c.sombra}" stroke-width="3.2" stroke-linecap="round" opacity=".9"/>
      <path d="M10.6 28.6 C9 33 8.6 38 9.2 44" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>
      <path d="M8.6 24 C6.2 31 5 39 6 45.8 Q6.8 51.4 12.4 51.8 Q24 53 35.6 51.8 Q41.2 51.4 42 45.8 C43 39 41.8 31 39.4 24" fill="none" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M7 21.6 Q24 24.8 41 21.6 L40.4 26.6 Q24 29.8 7.6 26.6 Z" fill="${c.borde}" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M10 24.4 Q24 27 38 24.4" stroke="#FFFFFF" stroke-width="1.2" fill="none" opacity=".7" stroke-linecap="round"/></svg>`;
  };
  CH.sacoSVG = sacoSVG;
  const saco = d => `<button class="destino caneca-t saco-t saco-${d.id}" data-destino="${d.id}" style="--cc:${(SACO_C[d.id] || SACO_C.plastico).franja}">${sacoSVG(d.id)}<b>${esc(d.n)}</b>${d.sub ? `<span>${esc(d.sub)}</span>` : ''}</button>`;
  // 2.23.9: panel, molino y batería ilustrados (zona Techos), con el mismo trazo de canecas y sacos.
  const ENERGIA_C = { panel: '#E8A21A', molino: '#3C9AD6', bateria: '#3E9A52' };
  // 2.23.21: los tres dibujos de energía, redibujados con más detalle y cariño (mismo estilo, mismo tamaño).
  const ENERGIA = {
    panel: `<ellipse cx="24" cy="53.4" rx="19" ry="2.4" fill="#000" opacity=".14"/>
      <g transform="translate(37.6 9.6)">
        <circle r="9.2" fill="#FFE27A" opacity=".45"/>
        <g stroke="${K}" stroke-width="1.5" stroke-linecap="round"><path d="M0 -8.6 V-6.6 M0 6.6 V8.6 M-8.6 0 H-6.6 M6.6 0 H8.6 M-6.1 -6.1 L-4.7 -4.7 M4.7 4.7 L6.1 6.1 M4.7 -4.7 L6.1 -6.1 M-6.1 6.1 L-4.7 4.7"/></g>
        <circle r="4.8" fill="#FFC94D" stroke="${K}" stroke-width="1.6"/>
        <circle cx="-1.6" cy="-1.6" r="1.4" fill="#FFF3C4"/>
        <circle cx="-1.5" cy=".2" r=".55" fill="${K}"/><circle cx="1.5" cy=".2" r=".55" fill="${K}"/>
        <path d="M-1.4 1.8 Q0 3 1.4 1.8" fill="none" stroke="${K}" stroke-width=".8" stroke-linecap="round"/>
      </g>
      <path d="M4 51.4 L9 46.6 H39 L44 51.4 Z" fill="#D9744A" stroke="${K}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M11.5 46.8 Q13.5 49.6 15.5 46.8 M18.5 46.8 Q20.5 49.6 22.5 46.8 M25.5 46.8 Q27.5 49.6 29.5 46.8 M32.5 46.8 Q34.5 49.6 36.5 46.8" fill="none" stroke="#A9512F" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M16 46.6 V42.4 M38.6 46.6 V34.4 M16 44.8 L38.6 41.6" fill="none" stroke="#8E9AA6" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M16 46.6 V42.4 M38.6 46.6 V34.4" fill="none" stroke="${K}" stroke-width=".9" stroke-linecap="round" opacity=".55"/>
      <path d="M13.5 43.2 L42.5 34.2 L42.5 36.6 L13.5 45.6 Z" fill="#B9C3CC" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M5 23.6 L33.5 15.4 L42.5 34.2 L13.5 43.2 Z" fill="#DCE3EA" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M6.2 23.95 L32.85 16.25 L41.3 33.85 L14.15 42.3 Z" fill="#2B57A0"/>
      <path d="M6.2 23.95 L32.85 16.25 L35.7 22.1 L9.2 30 Z" fill="#3A6FC2" opacity=".55"/>
      <path d="M12.4 22.1 L20.7 40.9 M19.1 20.2 L27.6 38.8 M25.9 18.2 L34.5 36.7 M8.1 30.4 L36.3 22 M10.9 36.4 L39 27.9" stroke="#9EC2EE" stroke-width="1.1" fill="none"/>
      <path d="M10.2 22.8 L14.6 21.5 L18.9 41 L14 42.5 Z" fill="#FFFFFF" opacity=".3"/>
      <path d="M28.6 26.5 L30.4 26 L32.6 30.6 L30.8 31.1 Z" fill="#FFFFFF" opacity=".55"/>
      <path d="M6.2 23.95 L32.85 16.25" stroke="#FFFFFF" stroke-width="1" opacity=".65"/>
      <path d="M22.5 12.2 L23.3 10.2 L24.1 12.2 L26.1 13 L24.1 13.8 L23.3 15.8 L22.5 13.8 L20.5 13 Z" fill="#FFF3C4" stroke="${K}" stroke-width=".7" stroke-linejoin="round"/>`,
    molino: `<ellipse cx="24" cy="53.6" rx="19" ry="2.2" fill="#000" opacity=".14"/>
      <g fill="none" stroke="#7CC3EA" stroke-width="1.9" stroke-linecap="round"><path d="M1.5 24 Q6 21.4 10.5 24 T19 24"/><path d="M3 31.5 Q7.5 29 12 31.5"/><path d="M33 37 Q37.5 34.5 42 37 T47 37"/></g>
      <path d="M3 51.6 Q13 42.6 24 44.6 Q35 42.6 45 51.6 Z" fill="#8BC46A" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M9 50 Q15 46 22 46.4" fill="none" stroke="#B5DC8F" stroke-width="1.6" stroke-linecap="round"/>
      <g><circle cx="12" cy="49" r="1.3" fill="#F28AA0" stroke="${K}" stroke-width=".6"/><circle cx="37" cy="48.4" r="1.3" fill="#FFD35C" stroke="${K}" stroke-width=".6"/><circle cx="33.4" cy="50" r="1.1" fill="#FFFFFF" stroke="${K}" stroke-width=".6"/></g>
      <path d="M22.4 19.6 L25.6 19.6 L27.4 46.2 L20.6 46.2 Z" fill="#F4F6F8" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M24.9 20.4 L26.3 45.6" stroke="#C9D2DA" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M21.9 30 H26.1 M21.6 36 H26.5" stroke="#C9D2DA" stroke-width=".9"/>
      <path d="M22.4 43.2 h3.2 v3 h-3.2 Z" fill="#3C9AD6" stroke="${K}" stroke-width="1.1"/>
      <path d="M23 16 H28.4 Q29.8 16 29.8 17.4 V18.8 Q29.8 20.2 28.4 20.2 H23 Z" fill="#E3E8ED" stroke="${K}" stroke-width="1.6"/>
      <g stroke="${K}" stroke-width="1.8" stroke-linejoin="round">
        <g><path d="M24 18 C22.3 12.6 22.4 6.4 24 2 C26 6.4 26 12.6 24 18 Z" fill="#FFFFFF"/><path d="M24 2 C24.9 3.9 25.4 5.6 25.6 7.2 L22.5 7.2 C22.7 5.6 23.2 3.9 24 2 Z" fill="#E85A4F" stroke-width="1.2"/></g>
        <g transform="rotate(120 24 18)"><path d="M24 18 C22.3 12.6 22.4 6.4 24 2 C26 6.4 26 12.6 24 18 Z" fill="#FFFFFF"/><path d="M24 2 C24.9 3.9 25.4 5.6 25.6 7.2 L22.5 7.2 C22.7 5.6 23.2 3.9 24 2 Z" fill="#E85A4F" stroke-width="1.2"/></g>
        <g transform="rotate(240 24 18)"><path d="M24 18 C22.3 12.6 22.4 6.4 24 2 C26 6.4 26 12.6 24 18 Z" fill="#FFFFFF"/><path d="M24 2 C24.9 3.9 25.4 5.6 25.6 7.2 L22.5 7.2 C22.7 5.6 23.2 3.9 24 2 Z" fill="#E85A4F" stroke-width="1.2"/></g>
      </g>
      <g stroke="#C9D2DA" stroke-width="1" stroke-linecap="round" fill="none"><path d="M24.7 16.2 C25.2 12.3 25.1 9.3 24.8 8"/><path d="M24.7 16.2 C25.2 12.3 25.1 9.3 24.8 8" transform="rotate(120 24 18)"/><path d="M24.7 16.2 C25.2 12.3 25.1 9.3 24.8 8" transform="rotate(240 24 18)"/></g>
      <circle cx="24" cy="18" r="2.8" fill="#FFC94D" stroke="${K}" stroke-width="1.8"/><circle cx="23.3" cy="17.3" r=".8" fill="#FFF3C4"/>`,
    bateria: `<ellipse cx="24" cy="53.4" rx="16" ry="2.4" fill="#000" opacity=".14"/>
      <path d="M17.7 10 Q12 6 6.5 9.5 Q2.5 12 4 17" fill="none" stroke="#E85A4F" stroke-width="2" stroke-linecap="round"/>
      <path d="M30.3 10 Q36 6 41.5 9.5 Q45.5 12 44 17" fill="none" stroke="${K}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="4" cy="17.6" r="1.6" fill="#E85A4F" stroke="${K}" stroke-width="1"/><circle cx="44" cy="17.6" r="1.6" fill="#556270" stroke="${K}" stroke-width="1"/>
      <rect x="14.5" y="8.4" width="6.4" height="5" rx="1.2" fill="#C9D2DA" stroke="${K}" stroke-width="1.8"/><rect x="27.1" y="8.4" width="6.4" height="5" rx="1.2" fill="#C9D2DA" stroke="${K}" stroke-width="1.8"/>
      <path d="M15.6 9.6 H19.8 M28.2 9.6 H32.4" stroke="#FFFFFF" stroke-width=".9" stroke-linecap="round"/>
      <path d="M17.7 3.4 V6.4 M16.2 4.9 H19.2" stroke="#E85A4F" stroke-width="1.7" stroke-linecap="round"/><path d="M28.8 4.9 H31.8" stroke="${K}" stroke-width="1.7" stroke-linecap="round"/>
      <rect x="9.5" y="12.4" width="29" height="38.8" rx="5" fill="#5DBB63" stroke="${K}" stroke-width="2.2"/>
      <rect x="9.5" y="12.4" width="29" height="5.4" rx="2.6" fill="#4AA351" opacity=".9"/>
      <path d="M9.5 17.8 H38.5" stroke="${K}" stroke-width="1.3" opacity=".5"/>
      <path d="M34.8 19.4 V47.6" stroke="#3C8F44" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      <path d="M13 20 V47" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".45"/>
      <rect x="15.4" y="20.6" width="17.2" height="21.6" rx="3" fill="#24412E" stroke="${K}" stroke-width="1.6"/>
      <path d="M16.8 22 H31.2" stroke="#FFFFFF" stroke-width=".8" opacity=".25" stroke-linecap="round"/>
      <path d="M25.4 22.6 L20.6 29.6 H23.8 L22.4 34.4 L27.6 27.4 H24.2 Z" fill="#FFC94D" stroke="${K}" stroke-width="1.1" stroke-linejoin="round"/>
      <g fill="#8EE07D" stroke="#1C3324" stroke-width=".7"><rect x="17.4" y="36.4" width="3.6" height="3.6" rx=".8"/><rect x="22.2" y="36.4" width="3.6" height="3.6" rx=".8"/><rect x="27" y="36.4" width="3.6" height="3.6" rx=".8" opacity=".4"/></g>
      <rect x="15.4" y="44.2" width="17.2" height="3.8" rx="1.6" fill="#FFF7EA" stroke="${K}" stroke-width="1"/>
      <path d="M18 46.1 H26 M27.6 46.1 H30" stroke="#5DBB63" stroke-width="1.1" stroke-linecap="round"/>`
  };
  const energiaSVG = id => `<svg viewBox="0 0 48 56" aria-hidden="true">${ENERGIA[id] || ''}</svg>`;
  CH.energiaSVG = energiaSVG;
  const energia = d => `<button class="destino caneca-t saco-t energia-t energia-${d.id}" data-destino="${d.id}" style="--cc:${ENERGIA_C[d.id] || '#E8A21A'}">${energiaSVG(d.id)}<b>${esc(d.n)}</b>${d.sub ? `<span>${esc(d.sub)}</span>` : ''}</button>`;
  const caneca = (id, extra = '') => {
    const c = CH.CANECAS[id];
    return `<button class="destino caneca-t caneca-${id}" data-destino="${id}" style="--cc:${id === 'especial' ? '#E2553F' : c.color}" ${extra}>${canecaSVG(id)}<b>${c.nombre}</b><span>${c.sub}</span></button>`;
  };
  const tarjetaObj = (o, n, cls = '') => `<div class="obj-t ${cls}">${CH.ilus('objeto', o, { alt: '' })}<span>${esc(n)}</span></div>`;
  const picto = P => {
    if (!P) return '';
    if (P.comparar) {
      const filas = P.comparar.map(c => {
        const n = c.valor / P.unidad, llenos = Math.floor(n), resto = n - llenos;
        let ics = ''; for (let i = 0; i < llenos; i++) ics += `<span>${CH.objeto(P.o)}</span>`;
        if (resto > 0.05) ics += `<span style="clip-path:inset(0 ${Math.round((1 - resto) * 100)}% 0 0)">${CH.objeto(P.o)}</span>`;
        return `<div class="fila-b"><span class="eti">${esc(c.etiqueta)}</span><span class="ics">${ics}</span></div>`;
      }).join('');
      return `<figure class="barras">${filas}<figcaption>${esc(P.ley)}</figcaption></figure>`;
    }
    let ics = '';
    for (let i = 0; i < P.total; i++) {
      const parcial = P.parcial && i === P.total - 1;
      ics += `<span class="ic ${i < P.on ? 'on' : ''}" style="animation-delay:${i * 60}ms${parcial ? `;clip-path:inset(0 ${Math.round((1 - P.parcial) * 100)}% 0 0)` : ''}">${CH.objeto(P.o)}</span>`;
    }
    return `<figure class="picto-f"><div class="picto" style="--cols:${P.cols || 5}">${ics}</div><figcaption>${esc(P.ley)}</figcaption></figure>`;
  };
  CH.picto = picto;
  const fuente = k => { const f = CH.F[k]; return f ? `<p class="fuente">Fuente: ${esc(f.nombre)}</p>` : ''; };
  CH.fuenteHTML = fuente;
  CH.canecaHTML = caneca;

  // Arrastre opcional con puntero: el toque siempre funciona aparte.
  function arrastrable(el, alSoltar) {
    let inicio = null, fantasma = null;
    el.addEventListener('pointerdown', ev => {
      if (ev.button > 0) return;
      inicio = { x: ev.clientX, y: ev.clientY, id: ev.pointerId };
    });
    el.addEventListener('pointermove', ev => {
      if (!inicio || ev.pointerId !== inicio.id) return;
      const dx = ev.clientX - inicio.x, dy = ev.clientY - inicio.y;
      if (!fantasma && Math.hypot(dx, dy) > 10) {
        try { el.setPointerCapture(ev.pointerId); } catch (e) { /* nada */ }
        const r = el.getBoundingClientRect();
        fantasma = el.cloneNode(true); fantasma.classList.add('fantasma'); fantasma.removeAttribute('id');
        fantasma.style.width = r.width + 'px'; fantasma.style.left = r.left + 'px'; fantasma.style.top = r.top + 'px';
        document.body.appendChild(fantasma); el.classList.add('levantado');
      }
      if (fantasma) { fantasma.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.max(-8, Math.min(8, dx / 12))}deg)`; ev.preventDefault(); }
    });
    const fin = ev => {
      if (!inicio) return;
      if (fantasma) {
        fantasma.style.display = 'none';
        const bajo = document.elementFromPoint(ev.clientX, ev.clientY);
        fantasma.remove(); fantasma = null; el.classList.remove('levantado');
        const d = bajo && bajo.closest('[data-destino]');
        if (d && !d.disabled) alSoltar(d);
      }
      inicio = null;
    };
    el.addEventListener('pointerup', fin);
    el.addEventListener('pointercancel', () => { if (fantasma) { fantasma.remove(); fantasma = null; el.classList.remove('levantado'); } inicio = null; });
  }
  CH.arrastrable = arrastrable;

  /* =========================================================
     MOTOR DEL EPISODIO
     ========================================================= */
  CH.jugarEpisodio = (ep, zona) => {
    const Z = CH.zona(zona), E = CH.E, nivel = E.nivel;
    const pasos = ep.pasos.filter(p => !p.solo || p.solo === nivel);
    let i = (E.enCurso && E.enCurso.ep === ep.id) ? Math.min(E.enCurso.paso, pasos.length - 1) : 0;
    let errores = (E.enCurso && E.enCurso.ep === ep.id && E.enCurso.errores) || 0;
    let seguidos = 0, temporizador = null;
    const fondoBase = CH.hayImagen('fondo', ep.id) ? ep.id : zona;
    // 2.23.19: se cargan de una vez las poses de Cocuyo y la figura del vecino, para que al cambiar de paso no aparezcan en blanco.
    if (!CH._precargado) { CH._precargado = (window.IMAGENES || []).filter(u => /^img\/(cocuyo\/.*\.webp|personajes\/personaje-[a-z-]+\.webp)$/.test(u)).map(u => { const im = new Image(); im.decoding = 'async'; im.src = u; return im; }); }

    function marco() {
      const dots = pasos.map((p, k) => `<li class="${k < i ? 'hecho' : k === i ? 'actual' : ''}"><span class="solo-lector">${k < i ? 'hecha' : k === i ? 'actual' : 'pendiente'}</span></li>`).join('');
      return `<div class="ep" data-ep="${ep.id}" style="--z:${Z.color};--zt:${Z.tinta}">
        <div class="ep-fondo" aria-hidden="true" data-f="${fondoBase}">${CH.fondo(fondoBase)}</div>
        <div class="ep-barra">
          <button class="btn-redondo" data-pausa aria-label="Pausa">${CH.I.pausa}</button>
          <ol class="ep-progreso" aria-label="Actividad ${i + 1} de ${pasos.length}">${dots}</ol>
          <button class="btn-redondo" data-voz aria-label="Repetir la voz">${CH.I.voz}</button>
        </div>
        <h1 class="solo-lector">${esc(Z.nombre)} · ${esc(ep.titulo)}</h1>
        <div class="ep-lienzo" data-lienzo></div>
        <section class="ep-hoja" data-hoja></section>
      </div>`;
    }

    function mostrar() {
      clearTimeout(temporizador);
      E.enCurso = { ep: ep.id, paso: i, errores }; CH.guardar();
      const p = pasos[i];
      // 2.23.19: entre pasos del mismo episodio no se redibuja todo (el fondo grande se volvía a decodificar y la pantalla
      // «se tildaba»). Se dejan quietos el fondo y la barra, y solo se cambian los puntos, el lienzo y la hoja.
      const prev = CH.$main.querySelector('.ep[data-ep]');
      if (prev && prev.dataset.ep === ep.id && !prev.classList.contains('con-juego') && CH.$main.className === 'modo-ep' && !document.querySelector('dialog,.dialogo')) {
        CH.callar();
        const nuevo = document.createElement('div'); nuevo.innerHTML = marco();
        const n = nuevo.firstElementChild;
        prev.querySelector('.ep-progreso').replaceWith(n.querySelector('.ep-progreso'));
        prev.querySelector('h1').replaceWith(n.querySelector('h1'));
        prev.querySelector('[data-lienzo]').replaceWith(n.querySelector('[data-lienzo]'));
        prev.querySelector('[data-hoja]').replaceWith(n.querySelector('[data-hoja]'));
        const f = prev.querySelector('.ep-fondo'); if (f && f.dataset.f !== fondoBase) { f.innerHTML = CH.fondo(fondoBase); f.dataset.f = fondoBase; }
        const h = prev.querySelector('h1'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
      } else {
        CH.pintar(marco(), { clase: 'modo-ep' });
        CH.on('[data-pausa]', 'click', pausa);
        CH.on('[data-voz]', 'click', () => CH.repetir());
      }
      const ctx = crearCtx(p);
      (ACT[p.tipo] || ACT.desconocido)(p, ctx);
    }

    function crearCtx(p) {
      const lienzo = CH.$main.querySelector('[data-lienzo]'), hoja = CH.$main.querySelector('[data-hoja]');
      // 2.11.0 (UX-01): si la hoja tiene más opciones abajo de las que caben, se marca con «desborda» y aparece una flecha.
      if (hoja && !hoja._mas) {
        hoja._mas = true;
        // 2.23.21: la flecha es un botón de verdad, fuera de la zona que se desplaza (antes era un adorno pegado adentro y en
        // iPhone dejaba una franja encima del botón «Seguir»). Al tocarla baja hasta el final.
        const ep = hoja.closest('.ep');
        let mas = ep && ep.querySelector(':scope > .hay-mas');
        if (ep && !mas) {
          mas = document.createElement('button'); mas.type = 'button'; mas.className = 'hay-mas'; mas.setAttribute('aria-label', 'Bajar hasta el final'); mas.hidden = true;
          mas.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
          ep.appendChild(mas);
        }
        if (mas) mas.onclick = () => { const h = ep.querySelector('[data-hoja]'); if (h) h.scrollTo({ top: h.scrollHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
        const revisar = () => {
          if (!hoja.isConnected) return;
          const hay = hoja.scrollHeight - hoja.scrollTop - hoja.clientHeight > 12;
          hoja.classList.toggle('desborda', hay);
          if (mas) { mas.hidden = !hay; if (hay) { const e = ep.getBoundingClientRect(), r = hoja.getBoundingClientRect(); mas.style.left = (r.left - e.left + r.width / 2) + 'px'; mas.style.top = (r.bottom - e.top - 58) + 'px'; } }
        };
        hoja.addEventListener('scroll', revisar, { passive: true });
        if (window.ResizeObserver) new ResizeObserver(revisar).observe(hoja);
        new MutationObserver(() => requestAnimationFrame(revisar)).observe(hoja, { childList: true, subtree: true });
      }
      const ctx = {
        p, ep, zona, Z, lienzo, hoja, nivel,
        quien: p.quien || (Z.id === 'casa' ? 'cocuyo' : Z.quien),
        // Personaje con globo en el lienzo.
        actor(l, quien = ctx.quien, exp = 'feliz') {
          const fig = quien === 'cocuyo' ? CH.cocuyo(exp, 'actor-fig') : CH.personaje(quien, 'actor-fig');
          const nombre = quien === 'cocuyo' ? 'Cocuyo' : (CH.PERSONAJES[quien] || {}).nombre || '';
          // 2.23.19: si el mismo personaje ya está en pantalla, solo se cambia la pose (cuando la imagen nueva ya está lista) y el texto del globo.
          const ya = lienzo.querySelector(':scope > .actor'), viejo = ya && ya.querySelector('.actor-fig'), g = ya && ya.querySelector('.globo');
          if (ya && viejo && viejo.tagName === 'IMG' && g && l && ya.dataset.quien === quien) {
            const tmp = document.createElement('div'); tmp.innerHTML = fig; const nueva = tmp.firstElementChild;
            if (nueva && nueva.tagName === 'IMG') {
              g.textContent = T(l);
              lienzo.querySelectorAll(':scope > :not(.actor)').forEach(x => x.remove());
              if (nueva.getAttribute('src') !== viejo.getAttribute('src')) { const pre = new Image(); pre.src = nueva.getAttribute('src'); const poner = () => { if (viejo.isConnected) { viejo.src = pre.src; if (nueva.alt != null) viejo.alt = nueva.alt; } }; (pre.decode ? pre.decode() : Promise.resolve()).then(poner, poner); }
              return;
            }
          }
          lienzo.innerHTML = `<div class="actor" data-quien="${quien}"><div class="actor-cuerpo">${fig}</div>${l ? `<div class="globo-actor"><span class="quien" style="--c:${Z.color};--t:${Z.tinta}">${esc(nombre)}</span><p class="globo">${esc(T(l))}</p></div>` : ''}</div>`;
        },
        decir(l, quien, exp, fin) { ctx.actor(l, quien, exp); CH.hablar(l, fin); },
        acierto(el) { seguidos = 0; CH.sonido('bien'); if (el) CH.chispas(el, 10); },
        // 2.11.0: adivinar en «¿Verdad o mito?» no baja estrellas (contar = false); equivocarse ahí es parte de aprender.
        fallo(contar = true) { if (contar) errores++; seguidos++; CH.sonido('casi'); E.enCurso.errores = errores; CH.guardar(); return seguidos; },
        necesitaPista: () => seguidos >= 2,
        // Respuesta en la hoja, sin empujar el contenido.
        respuesta(bien, titulo, texto, extra = '') {
          let r = hoja.querySelector('.resp');
          if (!r) { r = document.createElement('div'); hoja.prepend(r); }
          r.className = 'resp ' + (bien ? 'bien' : 'casi');
          r.innerHTML = `${CH.cocuyo(bien ? (CH.hayImagen('cocuyo', 'pulgar') ? 'pulgar' : 'feliz') : 'pensando', 'mini')}<div><p class="titulo">${esc(titulo)}</p>${texto ? `<p>${esc(texto)}</p>` : ''}${extra}</div>`;
          CH.anunciar(titulo + '. ' + (texto || ''));
          return r;
        },
        limpiarRespuesta() { const r = hoja.querySelector('.resp'); if (r) r.remove(); },
        // Botón para seguir; avanza solo cuando la voz termina.
        seguir(fn, { texto = 'Seguir', voz = null, auto = true } = {}) {
          const b = document.createElement('button'); b.className = 'btn btn-primario btn-seguir'; b.textContent = texto;
          let hecho = false; const ir = () => { if (hecho) return; hecho = true; clearTimeout(temporizador); fn(); };
          b.addEventListener('click', ir);
          const cont = hoja.querySelector('[data-acciones]') || hoja;
          cont.appendChild(b); b.focus({ preventScroll: true });
          if (voz) CH.hablar(voz, auto ? () => { temporizador = setTimeout(() => { if (document.body.contains(b)) ir(); }, 1100); } : null);
          return b;
        },
        terminar() { i++; if (i < pasos.length) mostrar(); else cerrar(); }
      };
      return ctx;
    }

    function pausa() {
      CH.callar();
      const d = CH.dialogo(`<h2 class="t-sub">Pausa</h2><p>Lo que ya hiciste queda guardado.</p>
        <div class="acciones-dlg"><button class="btn btn-primario" data-seguir>Seguir</button><button class="btn btn-borde" data-salir>Salir al barrio</button></div>`, 'Pausa');
      d.querySelector('[data-seguir]').addEventListener('click', () => CH.cerrarDialogo());
      d.querySelector('[data-salir]').addEventListener('click', () => { CH.cerrarDialogo(); CH.ir('#barrio'); });
    }

    function cerrar() {
      const estrellas = errores <= 1 ? 3 : errores <= 4 ? 2 : 1;
      const nuevo = !E.eps[ep.id];
      const antes = E.eps[ep.id] ? E.eps[ep.id].estrellas : 0;
      E.eps[ep.id] = { estrellas: Math.max(antes, estrellas), fecha: CH.hoy() };
      E.enCurso = null;
      if (nuevo) E.sesion.nuevos++;
      const cromoNuevo = CH.ganarCromo(ep.id);
      CH.guardar();
      CH.PANTALLAS.cierre({ ep, zona, estrellas, nuevo, cromoNuevo });
    }

    mostrar();
  };

  /* =========================================================
     ACTIVIDADES
     ========================================================= */

  /* 1. Escena: el personaje habla, con subtítulos. Avanza sola al terminar cada frase. */
  ACT.escena = (p, ctx) => {
    const lineas = (CH.E.nivel === 'experto' && p.xlineas) ? p.xlineas : p.lineas;
    let k = 0;
    function una() {
      const l = lineas[k], obj = typeof l === 'string' ? { t: l } : l;
      ctx.actor(obj, obj.quien || ctx.quien, obj.exp || 'feliz');
      // 2.18.0 (VIS-06): los vecinos que vinieron a la feria se ven detrás del que habla.
      if (p.publico) ctx.lienzo.insertAdjacentHTML('afterbegin', `<div class="publico${k ? ' quieto' : ''}" aria-hidden="true">${p.publico.filter(id => CH.hayImagen('personaje', id)).map((id, i, l) => `<span style="left:${Math.round(10 + i * 80 / Math.max(1, l.length - 1))}%;--i:${i}">${CH.personaje(id, 'pub-fig')}</span>`).join('')}</div>`);
      if (obj.img || p.img) {
        const im = obj.img || p.img;
        const pieza = CH.hayImagen('escena', im) ? CH.ilus('escena', im, { cls: 'escena-img' }) : (p.objs ? `<div class="escena-objs">${p.objs.map(o => CH.ilus('objeto', o)).join('')}</div>` : '');
        if (pieza) ctx.lienzo.insertAdjacentHTML('afterbegin', `<div class="escena-cuadro">${pieza}</div>`);
      } else if (obj.o) ctx.lienzo.insertAdjacentHTML('afterbegin', `<div class="escena-cuadro solo-obj">${CH.ilus('objeto', obj.o)}</div>`);
      ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(p.titulo || ctx.ep.titulo)}</h2><div data-acciones class="acciones"></div>`;
      ctx.seguir(() => { k++; if (k < lineas.length) una(); else ctx.terminar(); }, { texto: k < lineas.length - 1 ? 'Seguir' : (p.fin || '¡Vamos!'), voz: obj });
    }
    una();
  };

  /* 2. Busca y toca: encontrar cosas en la escena. */
  ACT.busca = (p, ctx) => {
    const cosas = CH.nivel(p, 'cosas'), meta = cosas.filter(c => c.si).length;
    let halladas = 0;
    // 2.13.0 (VIS-02): un paso puede traer su propio fondo (Techos 4 busca dentro de la casa, no en la azotea).
    if (p.fondo && CH.hayImagen('fondo', p.fondo)) { const f = CH.$main.querySelector('.ep-fondo'); if (f) { f.innerHTML = CH.fondo(p.fondo); f.dataset.f = p.fondo; } }
    ctx.lienzo.innerHTML = `<div class="busca" role="group" aria-label="${esc(T(p.pide))}">${cosas.map((c, j) =>
      // 2.23.0: con «p: 1» la cosa ya viene pintada en la ilustración; el botón es solo el punto que se toca.
      `<button class="busca-c${c.p && p.ancla === 'fondo' ? ' pintada' : ''}" style="left:${c.x}%;top:${c.y}%" data-j="${j}" aria-label="${esc(c.n)}">${c.p && p.ancla === 'fondo' ? '' : CH.ilus('objeto', c.o)}</button>`).join('')}</div>`;
    ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(T(p.pide))}</h2><p class="contador" aria-live="polite"><b data-n>0</b> de ${meta}</p><div data-acciones class="acciones"></div>`;
    CH.hablar(p.pide);
    // 2.23.3: la hoja no crece con el mensaje de Cocuyo (el mensaje toma el lugar de la instrucción),
    // así no tapa las cosas del piso que faltan por encontrar. Se suelta al terminar para que quepa «Seguir».
    const fijar = () => { const h = ctx.hoja; if (!document.body.contains(h) || h.classList.contains('suelta')) return; h.style.height = h.offsetHeight + 'px'; h.classList.add('fija'); };
    const soltar = () => { const h = ctx.hoja; h.classList.remove('fija'); h.classList.add('suelta'); h.style.height = ''; };
    requestAnimationFrame(fijar);
    // 2.18.0 (VIS-02): con «ancla: 'fondo'», cada cosa se ubica en un punto de la ilustración (fx, fy en % de la imagen)
    // y no del lienzo, así queda apoyada en el piso, el mesón o el agua en cualquier tamaño de pantalla.
    if (p.ancla === 'fondo') {
      const img = CH.$main.querySelector('.ep-fondo img'), caja = ctx.lienzo.querySelector('.busca');
      const ubicar = () => {
        if (!img || !caja || !document.body.contains(caja)) { window.removeEventListener('resize', ubicar); return; }
        const iw = img.naturalWidth || 1024, ih = img.naturalHeight || 1526, f = img.getBoundingClientRect(), l = caja.getBoundingClientRect();
        if (!f.width || !l.width) return;
        const k = Math.max(f.width / iw, f.height / ih), x0 = f.left + (f.width - iw * k) / 2 - l.left, y0 = f.top - l.top;
        caja.querySelectorAll('.busca-c').forEach(b => { const c = cosas[+b.dataset.j]; if (c.fx === undefined) return;
          b.style.left = Math.min(l.width - 34, Math.max(34, x0 + c.fx / 100 * iw * k)) + 'px';
          b.style.top = Math.min(l.height - 36, Math.max(34, y0 + c.fy / 100 * ih * k)) + 'px'; });
      };
      if (img) { ubicar(); if (!img.complete) img.addEventListener('load', ubicar, { once: true }); window.addEventListener('resize', ubicar); }
    }
    CH.on('.busca-c', 'click', ev => {
      const b = ev.currentTarget, c = cosas[+b.dataset.j];
      if (b.classList.contains('hallado')) return;
      if (c.si) {
        b.classList.add('hallado'); b.setAttribute('aria-label', c.n + ', encontrado'); halladas++;
        ctx.hoja.querySelector('[data-n]').textContent = halladas;
        ctx.acierto(b); ctx.respuesta(true, c.n, c.e || '');
        if (c.e) CH.hablar(c.e);
        if (halladas === meta) {
          ctx.lienzo.querySelectorAll('.busca-c:not(.hallado)').forEach(x => { x.disabled = true; });
          setTimeout(() => { soltar(); ctx.respuesta(true, CH.azar(CH.FRASES.bien), T(p.cierre)); ctx.seguir(ctx.terminar, { voz: p.cierre }); }, 700);
        }
      } else {
        b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 600);
        const n = ctx.fallo(); ctx.respuesta(false, c.n, c.e || 'Ese no. Sigue buscando.');
        CH.hablar(c.e || 'Ese no. Sigue buscando.');
        if (n >= 2) ctx.lienzo.querySelectorAll('.busca-c').forEach(x => { const cc = cosas[+x.dataset.j]; if (cc.si && !x.classList.contains('hallado')) x.classList.add('pista'); });
      }
    });
  };

  /* 3. Arrastra: cada cosa a su lugar (canecas u otros destinos). Tocar el destino también sirve. */
  ACT.arrastra = (p, ctx) => {
    const cosas = CH.mezclar(CH.nivel(p, 'cosas')).slice(0, p.max || 99);
    const destinos = CH.nivel(p, 'destinos') || ['blanca', 'negra', 'verde'];
    let k = 0;
    function una() {
      const c = cosas[k];
      ctx.actor(null, ctx.quien, 'curioso');   // la instrucción va en la voz y en la bandeja: un solo mensaje en pantalla
      ctx.hoja.innerHTML = `<div class="arr-fila"><span class="chip-act">${k + 1} de ${cosas.length}</span></div>
        <div class="bandeja"><div class="obj-t grande" id="obj-arr" tabindex="-1" style="touch-action:none" role="img" aria-label="${esc(c.n)}">${CH.ilus('objeto', c.o)}</div>
          <div class="bandeja-txt"><span class="bandeja-et">${esc(p.etiqueta === 'Elige' ? 'Piensa en esto' : 'Clasifica esto')}</span><b>${esc(c.n)}</b><span class="t-nota">Arrástralo o toca donde va</span></div></div>
        <h2 class="hoja-titulo destinos-titulo">${esc(T(p.pregunta || '¿A dónde va?'))}</h2>
        <div class="destinos n${destinos.length}" role="group" aria-label="Opciones">${destinos.map(d => typeof d === 'string' ? caneca(d) : d.saco ? saco(d) : d.dib === 'energia' ? energia(d) : `<button class="destino" data-destino="${d.id}">${d.o ? CH.ilus('objeto', d.o) : ''}<b>${esc(d.n)}</b>${d.sub ? `<span>${esc(d.sub)}</span>` : ''}</button>`).join('')}</div>
        <div data-acciones class="acciones"></div>`;
      if (k === 0) CH.hablar(p.pide); else CH.hablar(c.n);
      CH.anunciar(`${k + 1} de ${cosas.length}. ${p.etiqueta === 'Elige' ? 'Piensa en esto' : 'Clasifica esto'}: ${c.n}`);
      const elegir = d => {
        if (d.disabled) return;
        const id = d.dataset.destino;
        if (id === c.a) {
          ctx.acierto(d); d.classList.add('bien');
          ctx.hoja.querySelectorAll('[data-destino]').forEach(x => { x.disabled = true; });
          ctx.respuesta(true, CH.azar(CH.FRASES.bien), c.si);
          ctx.seguir(() => { k++; if (k < cosas.length) una(); else ctx.terminar(); }, { voz: c.si, texto: k < cosas.length - 1 ? 'Siguiente' : 'Terminar' });
        } else {
          d.classList.add('casi'); d.disabled = true;
          const n = ctx.fallo(); ctx.respuesta(false, CH.azar(CH.FRASES.casi), c.casi);
          CH.hablar(c.casi);
          if (n >= 2) { const ok = ctx.hoja.querySelector(`[data-destino="${c.a}"]`); if (ok) ok.classList.add('pista'); }
        }
      };
      CH.on('[data-destino]', 'click', ev => elegir(ev.currentTarget), ctx.hoja);
      arrastrable(ctx.hoja.querySelector('#obj-arr'), elegir);
    }
    una();
  };

  /* 4. Ordena: poner pasos en secuencia tocándolos en orden. */
  ACT.ordena = (p, ctx) => {
    const pasos = CH.nivel(p, 'pasos'), des = CH.mezclar(pasos);
    let n = 0;
    ctx.actor(null, ctx.quien, 'pensando');
    ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(T(p.pide))}</h2>
      <ol class="secuencia">${pasos.map((_, j) => `<li data-hueco="${j}"><span class="num">${j + 1}</span><span class="txt">…</span></li>`).join('')}</ol>
      <div class="fichas">${des.map(x => `<button class="ficha" data-p="${pasos.indexOf(x)}">${x.o ? CH.ilus('objeto', x.o) : ''}<span>${esc(x.n)}</span></button>`).join('')}</div>
      <div data-acciones class="acciones"></div>`;
    CH.hablar(p.pide);
    CH.on('.ficha', 'click', ev => {
      const b = ev.currentTarget, j = +b.dataset.p;
      if (j === n) {
        const h = ctx.hoja.querySelector(`[data-hueco="${n}"]`);
        h.classList.add('lleno'); h.querySelector('.txt').textContent = pasos[j].n;
        b.remove(); ctx.acierto(h); ctx.limpiarRespuesta(); n++;
        if (pasos[j].si) CH.hablar(pasos[j].si);
        if (n === pasos.length) { ctx.respuesta(true, '¡En orden!', T(p.cierre)); ctx.seguir(ctx.terminar, { voz: p.cierre }); }
      } else {
        b.classList.add('casi'); setTimeout(() => b.classList.remove('casi'), 600);
        const f = ctx.fallo(); ctx.respuesta(false, CH.azar(CH.FRASES.casi), f >= 2 ? `Pista: el paso ${n + 1} es «${pasos[n].n}».` : '¿Qué pasa justo después? Piensa en el orden.');
        if (f >= 2) { const ok = ctx.hoja.querySelector(`.ficha[data-p="${n}"]`); if (ok) ok.classList.add('pista'); }
      }
    });
  };

  /* 5. ¿Verdad o mito?: desliza la tarjeta o toca un botón. */
  ACT.vm = (p, ctx) => {
    const cartas = CH.nivel(p, 'cartas');
    let k = 0;
    function una() {
      const c = cartas[k];
      ctx.lienzo.innerHTML = `<div class="vm-zona"><div class="vm-carta" tabindex="0" role="group" aria-label="Afirmación ${k + 1} de ${cartas.length}">${cartas.length > 1 ? `<span class="vm-n">${k + 1} / ${cartas.length}</span>` : ''}<p>${esc(T(c))}</p></div><p class="vm-guia" aria-hidden="true"><span>← Mito</span><span>Verdad →</span></p></div>`;
      ctx.hoja.innerHTML = `<h2 class="hoja-titulo">¿Verdad o mito?</h2><div class="vm-botones"><button class="btn vm-mito" data-v="0">Mito</button><button class="btn vm-verdad" data-v="1">Verdad</button></div><div data-acciones class="acciones"></div>`;
      CH.hablar({ t: '¿Verdad o mito? ' + T(c) });
      const carta = ctx.lienzo.querySelector('.vm-carta');
      let x0 = null;
      carta.addEventListener('pointerdown', ev => { x0 = ev.clientX; carta.setPointerCapture(ev.pointerId); });
      carta.addEventListener('pointermove', ev => { if (x0 === null) return; const dx = ev.clientX - x0; carta.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; });
      carta.addEventListener('pointerup', ev => { if (x0 === null) return; const dx = ev.clientX - x0; x0 = null; carta.style.transform = ''; if (Math.abs(dx) > 90) responder(dx > 0); });
      carta.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') responder(true); if (ev.key === 'ArrowLeft') responder(false); });
      CH.on('[data-v]', 'click', ev => responder(ev.currentTarget.dataset.v === '1'), ctx.hoja);
      function responder(v) {
        if (carta.dataset.listo) return; carta.dataset.listo = '1';
        const ok = v === !!c.v;
        carta.classList.add(v ? 'sale-der' : 'sale-izq');
        ctx.hoja.querySelectorAll('[data-v]').forEach(b => { b.disabled = true; });
        if (ok) ctx.acierto(ctx.hoja.querySelector(`[data-v="${v ? 1 : 0}"]`)); else ctx.fallo(false);
        const tit = (ok ? CH.azar(CH.FRASES.bien) + ' ' : 'Mmm, no. ') + (c.v ? 'Es verdad.' : 'Es un mito.');
        ctx.respuesta(ok, tit, T(c.e));
        ctx.seguir(() => { k++; if (k < cartas.length) una(); else ctx.terminar(); }, { voz: { t: tit + ' ' + T(c.e) } });
      }
    }
    una();
  };

  /* 6. Une parejas: toca uno de cada columna. */
  ACT.une = (p, ctx) => {
    const pares = CH.nivel(p, 'pares');
    const der = CH.mezclar(pares.map((x, j) => ({ ...x.b, j })));
    let sel = null, hechos = 0;
    ctx.actor(null, ctx.quien, 'curioso');
    ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(T(p.pide))}</h2>
      <div class="une"><div class="col" role="group" aria-label="Columna 1">${pares.map((x, j) => `<button class="une-i" data-a="${j}">${x.a.o ? CH.ilus('objeto', x.a.o) : ''}<span>${esc(x.a.n)}</span></button>`).join('')}</div>
      <div class="col" role="group" aria-label="Columna 2">${der.map(x => `<button class="une-i" data-b="${x.j}">${x.o ? CH.ilus('objeto', x.o) : ''}<span>${esc(x.n)}</span></button>`).join('')}</div></div>
      <div data-acciones class="acciones"></div>`;
    CH.hablar(p.pide);
    CH.on('[data-a]', 'click', ev => {
      const b = ev.currentTarget; if (b.classList.contains('unido')) return;
      ctx.hoja.querySelectorAll('[data-a]').forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true'); sel = +b.dataset.a; CH.sonido('toque');
    }, ctx.hoja);
    CH.on('[data-b]', 'click', ev => {
      const b = ev.currentTarget; if (b.classList.contains('unido')) return;
      if (sel === null) { ctx.respuesta(false, 'Primero elige uno de la izquierda.', ''); return; }
      const a = ctx.hoja.querySelector(`[data-a="${sel}"]`);
      if (+b.dataset.b === sel) {
        hechos++; const color = ['#FFB627', '#1F7A5C', '#1F6FA8', '#D9667B', '#5B4BD6', '#E85D2A'][hechos % 6];
        [a, b].forEach(x => { x.classList.add('unido'); x.style.setProperty('--u', color); x.setAttribute('aria-pressed', 'false'); x.setAttribute('aria-label', x.textContent.trim() + ', unido'); });
        ctx.acierto(b); const e = pares[sel].e; ctx.respuesta(true, CH.azar(CH.FRASES.bien), T(e)); if (e) CH.hablar(e); sel = null;
        if (hechos === pares.length) ctx.seguir(ctx.terminar, { voz: p.cierre || null, texto: 'Seguir' });
      } else {
        b.classList.add('casi'); setTimeout(() => b.classList.remove('casi'), 600);
        const f = ctx.fallo(); ctx.respuesta(false, CH.azar(CH.FRASES.casi), f >= 2 ? `Pista: «${pares[sel].a.n}» va con «${pares[sel].b.n}».` : 'Esa pareja no va. Prueba otra.');
      }
    }, ctx.hoja);
  };

  /* 7. Estima: adivina con un deslizador y mira la respuesta. Estimar nunca es un error. */
  ACT.estima = (p, ctx) => {
    let v = p.inicio != null ? p.inicio : Math.round((p.min + p.max) / 2 / p.paso) * p.paso;
    const fmt = n => n.toLocaleString('es-CO');
    ctx.actor(null, ctx.quien, 'pensando');
    ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(T(p.pide))}</h2>
      <div class="estima"><output class="estima-v" for="rango"><b data-v>${fmt(v)}</b> ${esc(p.unidad)}</output>
      <input id="rango" type="range" min="${p.min}" max="${p.max}" step="${p.paso}" value="${v}" aria-label="Tu cálculo en ${esc(p.unidad)}">
      <div class="estima-ext" aria-hidden="true"><span>${fmt(p.min)}</span><span>${fmt(p.max)}</span></div></div>
      <div data-acciones class="acciones"><button class="btn btn-primario" data-ok>Esa es mi respuesta</button></div>`;
    CH.hablar(p.pide);
    const r = ctx.hoja.querySelector('#rango');
    r.addEventListener('input', () => { v = +r.value; ctx.hoja.querySelector('[data-v]').textContent = fmt(v); });
    ctx.hoja.querySelector('[data-ok]').addEventListener('click', () => {
      const dist = Math.abs(v - p.r) / Math.max(1, p.max - p.min);
      const tit = dist <= (p.tol || 0.08) ? '¡Muy cerca!' : `Era ${fmt(p.r)} ${p.unidad}.`;
      CH.sonido(dist <= (p.tol || 0.08) ? 'bien' : 'toque');
      ctx.lienzo.innerHTML = `<div class="revela">${picto(p.picto)}</div>`;
      ctx.hoja.innerHTML = `<div data-acciones class="acciones"></div>`;
      ctx.respuesta(true, tit, T(p.revela), fuente(p.fuente));
      ctx.seguir(ctx.terminar, { voz: { t: tit + ' ' + T(p.revela) } });
    });
  };

  /* Dato: pregunta de tres opciones y el dato con su fuente. */
  ACT.dato = (p, ctx) => {
    ctx.actor(null, ctx.quien, 'curioso');
    ctx.hoja.innerHTML = `<p class="chip-act">Antes de ver el dato, ¿qué crees?</p><h2 class="hoja-titulo">${esc(T(p.pide))}</h2>
      <div class="opciones-col">${p.ops.map((o, j) => `<button class="opcion" data-i="${j}">${esc(o)}</button>`).join('')}</div><div data-acciones class="acciones"></div>`;
    CH.hablar(p.pide);
    CH.on('[data-i]', 'click', ev => {
      const ok = +ev.currentTarget.dataset.i === p.r;
      CH.sonido(ok ? 'bien' : 'toque');
      ctx.lienzo.innerHTML = `<div class="revela">${picto(p.picto)}</div>`;
      ctx.hoja.innerHTML = `<div data-acciones class="acciones"></div>`;
      const tit = ok ? '¡Le atinaste!' : 'Respuesta: ' + p.ops[p.r];
      ctx.respuesta(true, tit, T(p.revela), fuente(p.fuente));
      ctx.seguir(ctx.terminar, { voz: { t: tit + '. ' + T(p.revela) } });
    }, ctx.hoja);
  };

  /* 8. Antes y después: una cortina entre dos escenas. */
  const escenaRespaldo = s => `<div class="ad-respaldo" style="background:${s.cielo || '#FFF0D6'}">${(s.esc || []).map(e => `<span style="left:${e.x}%;top:${e.y}%;width:${e.s || 18}%">${CH.objeto(e.o)}</span>`).join('')}</div>`;
  // 2.23.0: una escena puede ser un plano del episodio («fondo») y traer su encuadre («pos»), porque la cortina es 4:3 y los planos son verticales.
  const conPos = (h, s) => s.pos ? h.replace('<img ', `<img style="object-position:${s.pos}" `) : h;
  const escenaAD = s => s.fondo && CH.hayImagen('fondo', s.fondo) ? conPos(CH.ilus('fondo', s.fondo, { cls: 'ad-img' }), s)
    : CH.hayImagen('escena', s.img) ? conPos(CH.ilus('escena', s.img, { cls: 'ad-img' }), s) : escenaRespaldo(s);
  ACT.ad = (p, ctx) => {
    ctx.lienzo.innerHTML = `<div class="ad" style="--pos:50%">
      <div class="ad-capa ad-antes">${escenaAD(p.antes)}<span class="ad-rot">${esc(p.antes.r || 'Antes')}</span></div>
      <div class="ad-capa ad-despues">${escenaAD(p.despues)}<span class="ad-rot">${esc(p.despues.r || 'Después')}</span></div>
      <div class="ad-manija" aria-hidden="true"><i></i></div></div>`;
    ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(T(p.pide))}</h2><label class="ad-control"><span>Mueve la cortina</span><input type="range" min="0" max="100" value="50" data-cortina aria-label="Cortina entre antes y después"></label><div data-acciones class="acciones"></div>`;
    CH.hablar(p.pide);
    const ad = ctx.lienzo.querySelector('.ad'), rango = ctx.hoja.querySelector('[data-cortina]');
    let movido = false;
    const poner = pct => { ad.style.setProperty('--pos', pct + '%'); rango.value = pct; if (!movido && Math.abs(pct - 50) > 20) { movido = true; despues(); } };
    rango.addEventListener('input', () => poner(+rango.value));
    let arr = false;
    ad.addEventListener('pointerdown', ev => { arr = true; ad.setPointerCapture(ev.pointerId); mover(ev); });
    ad.addEventListener('pointermove', ev => { if (arr) mover(ev); });
    ad.addEventListener('pointerup', () => { arr = false; });
    function mover(ev) { const r = ad.getBoundingClientRect(); poner(Math.round(Math.max(0, Math.min(100, (ev.clientX - r.left) / r.width * 100)))); }
    function despues() {
      const q = p.pregunta;
      if (!q) { ctx.seguir(ctx.terminar, { voz: p.cierre || null, auto: false }); return; }
      const cont = document.createElement('div'); cont.className = 'opciones-col';
      cont.innerHTML = `<h2 class="hoja-titulo">${esc(T(q))}</h2>${q.ops.map((o, j) => `<button class="opcion" data-i="${j}">${esc(o)}</button>`).join('')}`;
      ctx.hoja.querySelector('[data-acciones]').before(cont);
      CH.hablar(q);
      CH.on('[data-i]', 'click', ev => {
        const b = ev.currentTarget;
        if (+b.dataset.i === q.r) { ctx.acierto(b); b.classList.add('bien'); cont.querySelectorAll('[data-i]').forEach(x => { x.disabled = true; }); ctx.respuesta(true, CH.azar(CH.FRASES.bien), T(q.e), fuente(q.fuente)); ctx.seguir(ctx.terminar, { voz: q.e }); }
        else { b.classList.add('casi'); b.disabled = true; ctx.fallo(); ctx.respuesta(false, CH.azar(CH.FRASES.casi), T(q.casi) || 'Mira otra vez las dos escenas.'); }
      }, cont);
    }
  };

  /* 9. Construye: poner piezas en sus ranuras (circuito, invento). */
  // 2.23.10: el circuito del sol al bombillo es una escena 100 % IA (Gemini) en cinco estados que se funden:
  // techo vacío → con el panel → con la batería → con el bombillo → de noche, con el bombillo encendido. Las piezas se ponen en orden,
  // siguiendo el camino de la energía; las zonas que se tocan son invisibles y solo llevan su etiqueta.
  const circuitoHTML = (p, ranuras) => `<div class="tablero taller circ circ-ia" data-taller role="group" aria-label="Circuito del techo">
      <div class="circ-escena">
        ${[0, 1, 2, 3, 4].map(k => CH.ilus('escena', `circuito-${k}`, { cls: `circ-img circ-img-${k}`, alt: k === 0 ? 'Un techo al sol con un anclaje vacío, una base vacía y un portalámparas sin bombillo' : '' })).join('')}
        ${ranuras.map((r, j) => `<button class="ranura pz-${r.acepta}${j === 0 ? ' sigue' : ''}" data-destino="${j}" aria-label="${j + 1} ${esc(r.n)}: vacío"><span class="ranura-n"><i><span>${j + 1}</span></i> ${esc(r.n)}</span><span class="ranura-in"></span></button>`).join('')}
      </div></div>`;
  ACT.construye = (p, ctx) => {
    const ranuras = p.ranuras, piezas = CH.mezclar(p.piezas);
    let sel = null, llenas = 0;
    // 2.23.7: el medidor de lluvia se arma sobre un plano de taller: cada pieza tiene su silueta donde va de verdad
    // (la botella al centro, la regla pegada a su lado y el patio como base) y al final aparece el medidor armado.
    const taller = p.modo === 'medidor' || p.modo === 'circuito', circ = p.modo === 'circuito';
    if (circ) ctx.lienzo.innerHTML = circuitoHTML(p, ranuras);
    else if (taller) ctx.lienzo.innerHTML = `<div class="tablero taller" data-taller>
      <div class="taller-cab"><span class="taller-tit">Plano del medidor</span><ol class="taller-pasos">${ranuras.map((r, j) => `<li data-paso="${j}"><i><span>${j + 1}</span></i>${esc(r.n)}</li>`).join('')}</ol></div>
      <div class="taller-mesa">
        ${ranuras.map((r, j) => { const pz = p.piezas.find(x => x.id === r.acepta); const sombra = pz && CH.hayImagen('objeto', pz.o) ? `<span class="taller-sombra" aria-hidden="true" style="-webkit-mask-image:url(${CH.rutaImg('objeto', pz.o)});mask-image:url(${CH.rutaImg('objeto', pz.o)})"></span>` : ''; return `<button class="ranura pz-${r.acepta}" data-destino="${j}" aria-label="${j + 1} ${esc(r.n)}: vacío">${sombra}<span class="ranura-n"><i><span>${j + 1}</span></i> ${esc(r.n)}</span><span class="ranura-in"></span></button>`; }).join('')}
        ${p.medio ? CH.ilus('escena', p.medio, { cls: 'taller-medio' }) : ''}
        ${p.final ? CH.ilus('escena', p.final, { cls: 'taller-final', alt: T(p.listo) || '' }) : ''}
        <div class="taller-lluvia" aria-hidden="true">${'<i></i>'.repeat(12)}</div>
      </div></div>`;
    if (!taller) ctx.lienzo.innerHTML = `<div class="tablero ${p.modo || ''}"><div class="ranuras">${ranuras.map((r, j) => `<button class="ranura" data-destino="${j}" aria-label="${esc(r.n)}: vacío"><span class="ranura-n">${esc(r.n)}</span><span class="ranura-in"></span></button>`).join('<span class="cable" aria-hidden="true"></span>')}</div>${p.modo === 'circuito' ? '<div class="bombillo-fx" aria-hidden="true"></div>' : ''}</div>`;
    ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(T(p.pide))}</h2><p class="t-nota">Toca una pieza y luego su lugar.</p><div class="fichas piezas">${piezas.map(x => `<button class="ficha pieza" data-pieza="${x.id}" style="touch-action:none">${CH.ilus('objeto', x.o)}<span>${esc(x.n)}</span></button>`).join('')}</div><div data-acciones class="acciones"></div>`;
    CH.hablar(p.pide);
    const poner = (pid, slot) => {
      const j = +slot.dataset.destino, r = ranuras[j], pz = p.piezas.find(x => x.id === pid);
      if (slot.classList.contains('lleno')) return;
      if (circ && r.acepta === pid && j > 0 && !ctx.lienzo.querySelector(`[data-destino="${j - 1}"]`).classList.contains('lleno')) {
        const antes = ranuras.findIndex((x, i) => !ctx.lienzo.querySelector(`[data-destino="${i}"]`).classList.contains('lleno'));
        ctx.respuesta(false, 'Sigue el camino de la energía.', `Primero va el paso ${antes + 1}: «${ranuras[antes].n}».`);
        slot.classList.add('casi'); setTimeout(() => slot.classList.remove('casi'), 600);
        return;
      }
      if (r.acepta === pid) {
        slot.classList.add('lleno'); slot.querySelector('.ranura-in').innerHTML = circ ? '' : CH.ilus('objeto', pz.o); slot.setAttribute('aria-label', (taller ? (j + 1) + ' ' : '') + r.n + ': ' + pz.n);
        const b = ctx.hoja.querySelector(`[data-pieza="${pid}"]`); if (b) b.remove();
        ctx.acierto(slot); llenas++; sel = null; ctx.limpiarRespuesta();
        if (taller) {
          const t = ctx.lienzo.querySelector('[data-taller]'), paso = t.querySelector(`[data-paso="${j}"]`);
          if (paso) paso.classList.add('hecho');
          t.classList.add('con-' + pid);
          if (circ) { t.querySelectorAll('.ranura').forEach(x => x.classList.remove('sigue')); const sig = t.querySelector(`[data-destino="${j + 1}"]`); if (sig) sig.classList.add('sigue'); }
          // Con la botella y la regla ya está el medidor: aparece armado (falta ponerlo en su lugar).
          if (t.classList.contains('con-botella') && t.classList.contains('con-regla')) t.classList.add('armado');
        }
        if (llenas === ranuras.length) {
          ctx.lienzo.querySelector('.tablero').classList.add('vivo'); CH.sonido('enciende');
          ctx.respuesta(true, T(p.listo) || '¡Funciona!', T(p.e)); ctx.seguir(ctx.terminar, { voz: { t: (T(p.listo) || '¡Funciona!') + ' ' + T(p.e) } });
        }
      } else {
        const f = ctx.fallo(); ctx.respuesta(false, CH.azar(CH.FRASES.casi), (pz && pz.casi) || (f >= 2 ? `Pista: aquí va «${p.piezas.find(x => x.id === r.acepta).n}».` : 'Esa pieza no va ahí.'));
        slot.classList.add('casi'); setTimeout(() => slot.classList.remove('casi'), 600);
      }
    };
    CH.on('.pieza', 'click', ev => { ctx.hoja.querySelectorAll('.pieza').forEach(x => x.setAttribute('aria-pressed', 'false')); ev.currentTarget.setAttribute('aria-pressed', 'true'); sel = ev.currentTarget.dataset.pieza; CH.sonido('toque'); }, ctx.hoja);
    CH.on('.ranura', 'click', ev => { if (!sel) { ctx.respuesta(false, 'Primero toca una pieza.', ''); return; } poner(sel, ev.currentTarget); }, ctx.lienzo);
    ctx.hoja.querySelectorAll('.pieza').forEach(b => arrastrable(b, slot => poner(b.dataset.pieza, slot)));
  };

  /* 10. Conversación: elige qué decirle al personaje. */
  ACT.charla = (p, ctx) => {
    const nodos = CH.nivel(p, 'nodos');
    let k = 0;
    function uno() {
      const nd = nodos[k];
      ctx.decir(nd.dice, nd.quien || ctx.quien, nd.exp || 'feliz');
      ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(T(p.pide || '¿Qué le dices?'))}</h2><div class="opciones-col">${nd.ops.map((o, j) => `<button class="opcion dialogo-op" data-i="${j}">${esc(T(o))}</button>`).join('')}</div><div data-acciones class="acciones"></div>`;
      CH.on('[data-i]', 'click', ev => {
        const b = ev.currentTarget, o = nd.ops[+b.dataset.i];
        if (o.ok) {
          ctx.acierto(b); b.classList.add('bien'); ctx.hoja.querySelectorAll('[data-i]').forEach(x => { x.disabled = true; });
          ctx.actor(o.r, nd.quien || ctx.quien, 'feliz');
          ctx.seguir(() => { k++; if (k < nodos.length) uno(); else ctx.terminar(); }, { voz: o.r });
        } else {
          b.classList.add('casi'); b.disabled = true; ctx.fallo();
          ctx.actor(o.r, nd.quien || ctx.quien, 'pensando'); CH.hablar(o.r);
        }
      }, ctx.hoja);
    }
    uno();
  };

  /* 11. Dibuja: lienzo libre o sobre plantilla. Se guarda solo en este aparato. */
  ACT.dibuja = (p, ctx) => {
    const colores = ['#2B211D', '#E85D2A', '#FFB627', '#1F7A5C', '#1F6FA8', '#D9667B', '#5B4BD6'];
    ctx.lienzo.innerHTML = `<div class="dibujo"><canvas width="720" height="720" aria-label="Lienzo de dibujo"></canvas>${p.plantilla ? `<div class="plantilla" aria-hidden="true">${CH.objetoSVG(p.plantilla)}</div>` : ''}</div>`;
    ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(T(p.pide))}</h2>
      <div class="herramientas" role="toolbar" aria-label="Herramientas de dibujo">${colores.map((c, j) => `<button class="color" style="--c:${c}" data-c="${c}" aria-label="Color ${j + 1}" aria-pressed="${j === 0}"></button>`).join('')}
      <button class="btn-redondo" data-grosor aria-label="Cambiar grosor" aria-pressed="false">${CH.I.lapiz}</button><button class="btn-redondo" data-deshacer aria-label="Deshacer">${CH.I.deshacer}</button></div>
      <div data-acciones class="acciones"><button class="btn btn-primario" data-guardar>Guardar en mi galería</button><button class="btn-texto" data-saltar>Prefiero dibujar en papel</button></div>`;
    CH.hablar(p.pide);
    const cv = ctx.lienzo.querySelector('canvas'), g = cv.getContext('2d');
    g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, cv.width, cv.height); g.lineCap = 'round'; g.lineJoin = 'round';
    let color = colores[0], grosor = 10, trazo = null; const trazos = [];
    const punto = ev => { const r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) * cv.width / r.width, (ev.clientY - r.top) * cv.height / r.height]; };
    const redibujar = () => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, cv.width, cv.height); trazos.forEach(t => { g.strokeStyle = t.c; g.lineWidth = t.g; g.beginPath(); t.p.forEach(([x, y], j) => j ? g.lineTo(x, y) : g.moveTo(x, y)); if (t.p.length === 1) g.lineTo(t.p[0][0] + 0.1, t.p[0][1]); g.stroke(); }); };
    cv.addEventListener('pointerdown', ev => { cv.setPointerCapture(ev.pointerId); trazo = { c: color, g: grosor, p: [punto(ev)] }; trazos.push(trazo); redibujar(); });
    cv.addEventListener('pointermove', ev => { if (!trazo) return; trazo.p.push(punto(ev)); redibujar(); });
    cv.addEventListener('pointerup', () => { trazo = null; });
    CH.on('[data-c]', 'click', ev => { color = ev.currentTarget.dataset.c; ctx.hoja.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', b === ev.currentTarget)); }, ctx.hoja);
    CH.on('[data-grosor]', 'click', ev => { grosor = grosor === 10 ? 24 : 10; ev.currentTarget.setAttribute('aria-pressed', grosor === 24); }, ctx.hoja);
    CH.on('[data-deshacer]', 'click', () => { trazos.pop(); redibujar(); }, ctx.hoja);
    CH.on('[data-saltar]', 'click', () => ctx.terminar(), ctx.hoja);
    CH.on('[data-guardar]', 'click', () => {
      if (trazos.length) {
        const peq = document.createElement('canvas'); peq.width = 360; peq.height = 360; peq.getContext('2d').drawImage(cv, 0, 0, 360, 360);
        const dib = { fecha: CH.hoy(), tema: T(p.pide), img: peq.toDataURL('image/jpeg', 0.72), ep: ctx.ep.id };
        CH.E.dibujos.push(dib);
        if (ctx.ep.id === 'plaza-3') CH.E.boceto = dib;   // 2.12.0 (COD-10): el boceto del invento se guarda aparte, fuera del límite de 12
        while (CH.E.dibujos.length > 12) CH.E.dibujos.shift();
        CH.guardar(); CH.sonido('cromo');
      }
      ctx.terminar();
    }, ctx.hoja);
  };

  /* Elige: una decisión sin respuestas malas (se guarda). */
  ACT.elige = (p, ctx) => {
    ctx.actor(null, ctx.quien, 'curioso');
    ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(T(p.pide))}</h2><div class="elige">${p.ops.map((o, j) => `<button class="opcion elige-op" data-i="${j}">${o.o ? CH.ilus('objeto', o.o) : ''}<span>${esc(T(o))}</span></button>`).join('')}</div><div data-acciones class="acciones"></div>`;
    CH.hablar(p.pide);
    CH.on('[data-i]', 'click', ev => {
      const o = p.ops[+ev.currentTarget.dataset.i];
      if (p.guarda) { CH.E[p.guarda] = { t: T(o), o: o.o || null, id: o.id || null }; CH.guardar(); }
      ctx.hoja.querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', b === ev.currentTarget));
      CH.sonido('toque');
      ctx.hoja.querySelectorAll('.btn-seguir').forEach(b => b.remove());
      ctx.seguir(ctx.terminar, { voz: o.r || null, auto: false });
      if (o.r) ctx.actor(o.r, ctx.quien, 'feliz');
    }, ctx.hoja);
  };

  /* Misión para hacer en casa con un adulto. */
  ACT.mision = (p, ctx) => {
    const t = T(CH.E.nivel === 'experto' && p.x ? { t: p.x } : { t: p.t });
    ctx.lienzo.innerHTML = `<div class="mision-c"><span class="chip-act">Misión en casa · con un adulto</span><p class="mision-t">${esc(t)}</p></div>`;
    ctx.hoja.innerHTML = `<p class="t-nota">Márquenla como cumplida en «Mi taller» cuando la hagan.</p><div data-acciones class="acciones"><button class="btn btn-primario" data-ok>¡Acepto la misión!</button></div>`;
    CH.hablar({ t: 'Tu misión en casa: ' + t });
    CH.on('[data-ok]', 'click', () => { if (!(ctx.ep.id in CH.E.misiones)) CH.E.misiones[ctx.ep.id] = false; CH.guardar(); CH.sonido('estrella'); ctx.terminar(); }, ctx.hoja);
  };

  /* Bitácora: anotar lo de hoy (solo en este aparato). */
  ACT.bitacora = (p, ctx) => {
    const hoy = CH.hoy();
    const reg = CH.E.bitacora.find(r => r.fecha === hoy) || { fecha: hoy, bolsas: 0, botellas: 0, luces: 0 };
    const campos = [['bolsas', 'Bolsas de basura que salieron hoy', 'bolsa'], ['botellas', 'Botellas o envases que se botaron', 'botella'], ['luces', 'Luces prendidas en cuartos vacíos', 'bombillo']];
    ctx.actor(p.pide, ctx.quien, 'feliz');
    ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(T(p.pide))}</h2><div class="contadores">${campos.map(([k, n, o]) => `<div class="contador-f"><span class="ci">${CH.ilus('objeto', o)}</span><span class="cn">${n}</span><div class="paso-c"><button class="btn-redondo" data-menos="${k}" aria-label="Menos ${n}">−</button><output data-out="${k}" aria-live="polite">${reg[k]}</output><button class="btn-redondo" data-mas="${k}" aria-label="Más ${n}">+</button></div></div>`).join('')}</div>
      <div data-acciones class="acciones"><button class="btn btn-primario" data-ok>Guardar el día</button></div>`;
    CH.hablar(p.pide);
    const cambia = (k, d) => { reg[k] = Math.max(0, Math.min(30, reg[k] + d)); ctx.hoja.querySelector(`[data-out="${k}"]`).textContent = reg[k]; CH.sonido('toque'); };
    CH.on('[data-menos]', 'click', ev => cambia(ev.currentTarget.dataset.menos, -1), ctx.hoja);
    CH.on('[data-mas]', 'click', ev => cambia(ev.currentTarget.dataset.mas, 1), ctx.hoja);
    CH.on('[data-ok]', 'click', () => {
      CH.E.bitacora = CH.E.bitacora.filter(r => r.fecha !== hoy).concat([reg]).slice(-14); CH.guardar();
      ctx.respuesta(true, 'Día guardado', 'Anota un poco cada día. Con varios días, tu infografía se arma sola.');
      ctx.hoja.querySelector('[data-ok]').remove();
      ctx.seguir(ctx.terminar, { voz: { t: 'Día guardado. Anota un poco cada día en la bitácora.' } });
    }, ctx.hoja);
  };

  /* Infografía: se arma con la bitácora del niño. */
  CH.infografiaHTML = (color = '#5B4BD6', icono = 'bolsa') => {
    let datos = CH.E.bitacora.slice(-7), ejemplo = false;
    if (datos.length < 2) { ejemplo = true; datos = [{ fecha: 'Lun', bolsas: 2, botellas: 5, luces: 3 }, { fecha: 'Mar', bolsas: 1, botellas: 4, luces: 2 }, { fecha: 'Mié', bolsas: 2, botellas: 2, luces: 1 }]; }
    const campo = { bolsa: 'bolsas', botella: 'botellas', bombillo: 'luces' }[icono];
    const nombre = { bolsas: 'bolsas de basura', botellas: 'botellas botadas', luces: 'luces prendidas sin uso' }[campo];
    const filas = datos.map(r => `<div class="fila-b"><span class="eti">${esc(r.fecha.length > 5 ? r.fecha.slice(5).split('-').reverse().join('/') : r.fecha)}</span><span class="ics">${Array.from({ length: Math.min(r[campo], 12) }, () => `<span>${CH.objeto(icono)}</span>`).join('') || '<em>0</em>'}</span></div>`).join('');
    return `<figure class="infografia" style="--c:${color}"><figcaption><b>Mi casa en números</b><span>${esc(nombre)} por día</span></figcaption><div class="barras sin-borde">${filas}</div>${ejemplo ? '<p class="t-nota">Ejemplo: aún no hay días suficientes en tu bitácora.</p>' : '<p class="t-nota">Datos de mi bitácora, guardados solo en este aparato.</p>'}</figure>`;
  };
  ACT.infografia = (p, ctx) => {
    let color = '#5B4BD6', icono = 'bolsa';
    const pintar = () => { ctx.lienzo.innerHTML = `<div class="revela">${CH.infografiaHTML(color, icono)}</div>`; };
    pintar();
    ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(T(p.pide))}</h2>
      <div class="herramientas" role="group" aria-label="Color">${['#5B4BD6', '#1F7A5C', '#E85D2A', '#1F6FA8'].map((c, j) => `<button class="color" style="--c:${c}" data-c="${c}" aria-label="Color ${j + 1}" aria-pressed="${j === 0}"></button>`).join('')}</div>
      <div class="herramientas" role="group" aria-label="Qué mostrar">${[['bolsa', 'Bolsas'], ['botella', 'Botellas'], ['bombillo', 'Luces']].map(([o, n], j) => `<button class="chip" data-o="${o}" aria-pressed="${j === 0}">${n}</button>`).join('')}</div>
      <div data-acciones class="acciones"></div>`;
    CH.hablar(p.pide);
    CH.on('[data-c]', 'click', ev => { color = ev.currentTarget.dataset.c; ctx.hoja.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', b === ev.currentTarget)); pintar(); }, ctx.hoja);
    CH.on('[data-o]', 'click', ev => { icono = ev.currentTarget.dataset.o; ctx.hoja.querySelectorAll('[data-o]').forEach(b => b.setAttribute('aria-pressed', b === ev.currentTarget)); pintar(); }, ctx.hoja);
    ctx.seguir(() => { CH.E.infografia = { color, icono }; CH.guardar(); ctx.terminar(); }, { texto: 'Esta es mi infografía', auto: false });
  };

  /* Minijuego dentro del episodio. */
  ACT.juego = (p, ctx) => {
    const J = CH.JUEGOS && CH.JUEGOS[p.juego];
    if (J) { J.jugar({ nivel: p.nivel || 1, dentro: ctx }); return; }
    ctx.actor({ t: 'Aquí va el minijuego. ¡Lo estamos terminando!' }, 'cocuyo', 'pensando');
    ctx.hoja.innerHTML = `<h2 class="hoja-titulo">Minijuego en construcción</h2><div data-acciones class="acciones"></div>`;
    ctx.seguir(ctx.terminar, { auto: false });
  };

  /* Cartel del invento (Plaza). */
  ACT.cartel = (p, ctx) => {
    ctx.lienzo.innerHTML = `<div class="revela">${CH.cartelHTML()}</div>`;
    ctx.hoja.innerHTML = `<h2 class="hoja-titulo">${esc(T(p.pide))}</h2><div data-acciones class="acciones"></div>`;
    CH.hablar(p.pide);
    ctx.seguir(ctx.terminar, { texto: '¡A la feria!', auto: false });
  };

  ACT.desconocido = (p, ctx) => { ctx.hoja.innerHTML = '<div data-acciones class="acciones"></div>'; ctx.seguir(ctx.terminar); };
})();
