// Todo lo que dice la web. {mac}, {windows} y {sonidos} salen de config.js.
// hex: color del plugin · on: color del texto encima · anchos: tamaños de la captura en assets/webp
const PLUGINS = [
  { id: 'drums',     nombre: 'Drums',     hex: '#D4A62A', on: '#14110a', anchos: [640, 1000, 1500], tam: [1500, 960],  es: 'Baterías que te escriben el ritmo.',    en: 'Drum kits that write the groove for you.' },
  { id: 'low-end',   nombre: 'Low End',   hex: '#9B5DE5', on: '#000000', anchos: [640, 1000],       tam: [1000, 640],  es: 'Bajos que siguen tus acordes.',         en: 'Basses that follow your chords.' },
  { id: 'tiles',     nombre: 'Tiles',     hex: '#5B8FCF', on: '#0a1018', anchos: [640, 1000, 1600], tam: [1600, 1024], es: 'Pianos y órganos, con acordes listos.', en: 'Pianos and organs, with chords ready to play.' },
  { id: 'harmonies', nombre: 'Harmonies', hex: '#3FA796', on: '#06140f', anchos: [640, 1000, 1600], tam: [1600, 1233], es: 'Hasta cuatro voces más, en vivo.',      en: 'Up to four extra voices, live.' },
  { id: 'tune',      nombre: 'Tune',      hex: '#6E9BE8', on: '#0a1018', anchos: [640, 1000, 1600], tam: [1600, 1133], es: 'Afinación, de natural a robot.',        en: 'Pitch correction, from natural to robot.' },
  { id: 'places',    nombre: 'Places',    hex: '#9B7FD4', on: '#0d0a14', anchos: [640, 1000, 1600], tam: [1600, 933],  es: 'Una perilla, ocho lugares.',            en: 'One knob, eight places.' },
  { id: 'gate',      nombre: 'Gate',      hex: '#E8742A', on: '#170b03', anchos: [640, 1000, 1600], tam: [1600, 1267], es: 'Dibujá el ritmo de cualquier sonido.',  en: 'Draw the rhythm of any sound.' },
  { id: 'bounce',    nombre: 'Bounce',    hex: '#C8372D', on: '#ffffff', anchos: [640, 960],        tam: [960, 720],   es: 'Convertí una voz en risers y chops.',   en: 'Turn a vocal into risers and chops.' }
];

const TEXTOS = {
  es: {
    titulo: 'Vibing Plugins: 8 plugins gratis para hacer música', descripcion: 'Tres instrumentos y cinco efectos para tu DAW. Gratis, para Windows y Mac.',
    linea: '8 plugins gratis para hacer música.',
    bajarmac: 'Descargar para Mac', bajarwindows: 'Descargar para Windows', bajarcelular: 'Copiar enlace', copiado: 'Copiado',
    reqmac: 'macOS 11 o más · AU y VST3 · {mac} MB', reqwindows: 'Windows 10/11 de 64 bits · VST3 · {windows} MB', reqcelular: 'Abrilo en tu compu, con Windows o Mac.',
    amac: 'Versión para Mac', awindows: 'Versión para Windows', como: 'Cómo instalar', creditos: 'Créditos', cerrar: 'Cerrar', instalar: 'Instalar',
    aviso: 'Los sonidos se bajan después de instalar: {sonidos} GB.',
    paso1mac: 'Abrí el archivo y cerrá el aviso. Después andá a Ajustes del Sistema → Privacidad y seguridad → Abrir igualmente.',
    paso1windows: 'Abrí el archivo. En el aviso, tocá Más información → Ejecutar de todas formas.',
    paso2: 'Dejá que Vibing Sonidos baje los sonidos.', paso3: 'Buscá los plugins nuevos en tu DAW.', dominio: 'Dominio público'
  },
  en: {
    titulo: 'Vibing Plugins: 8 free plugins for making music', descripcion: 'Three instruments and five effects for your DAW. Free, for Windows and Mac.',
    linea: '8 free plugins for making music.',
    bajarmac: 'Download for Mac', bajarwindows: 'Download for Windows', bajarcelular: 'Copy link', copiado: 'Copied',
    reqmac: 'macOS 11 or later · AU and VST3 · {mac} MB', reqwindows: 'Windows 10/11, 64-bit · VST3 · {windows} MB', reqcelular: 'Open it on your Windows or Mac computer.',
    amac: 'Mac version', awindows: 'Windows version', como: 'How to install', creditos: 'Credits', cerrar: 'Close', instalar: 'Install',
    aviso: 'The sounds download after installing: {sonidos} GB.',
    paso1mac: 'Open the file and close the warning. Then go to System Settings → Privacy & Security → Open Anyway.',
    paso1windows: 'Open the file. In the warning, click More info → Run anyway.',
    paso2: 'Let Vibing Sonidos download the sounds.', paso3: 'Scan for new plugins in your DAW.', dominio: 'Public domain'
  }
};

// Créditos de los sonidos: las licencias exigen nombrarlos. [nombre, autor, licencia, repositorio]
const K = 'Karoryfer Samples', KS = K + ' (D. Smolken)';
const BIBLIOTECAS = {
  Drums: [['Naked Drums', 'Wilkinson Audio. SFZ: kinwie', 'by4', 'WilkinsonAudio.NakedDrums'], ['DRS Kit', 'DrumGizmo (Lars Muldjord, Bent Bisballe Nyeng) + Jes Eiler, DRSDrums. SFZ: kinwie', 'by4', 'DrumGizmo.DRSKit'],
    ['Muldjord Kit', 'DrumGizmo (Lars Muldjord). SFZ: kinwie', 'by4', 'DrumGizmo.MuldjordKit'], ['SM Drums', 'Scott McLean, Tod Stillwell, Suleiman Ali', 'pd', 'SMDrums'],
    ['Big Rusty Drums', K, 'cc0', 'karoryfer.big-rusty-drums'], ['Gogodze Phu Vol II', K, 'cc0', 'karoryfer.gogodze-phu-vol-ii'], ['Swirly Drums', K, 'cc0', 'karoryfer.swirly-drums'],
    ['Unruly Drums', K, 'cc0', 'karoryfer.unruly-drums'], ['Frankensnare', K, 'cc0', 'karoryfer.frankensnare']],
  'Low End': [['Meatbass', KS, 'cc0', 'karoryfer.meatbass'], ['Sneakybass', KS, 'cc0', 'karoryfer.sneakybass'], ['Ergo', KS, 'cc0', 'karoryfer.ergo'],
    ['Double Bass', 'D. Smolken', 'cc0', 'dsmolken.double-bass'], ['Growlybass', KS, 'cc0', 'karoryfer.growlybass'], ['Swagbass', KS, 'cc0', 'karoryfer.swagbass']],
  Tiles: [['Salamander Grand Piano V3', 'Alexander Holm. SFZ: kinwie, retune: Markus Fiedler', 'by3', 'SalamanderGrandPiano'], ['Headroom / Intimate Piano', 'Bengt Nilsson. SFZ: kinwie', 'by4', 'BengtNilsson.HeadroomPiano'],
    ['E-Pianos', 'Greg Sullivan', 'by3', 'GregSullivan.E-Pianos'], ['Scary Piano', K + ', University of Iowa', 'cc0', 'karoryfer.scarypiano']]
};
const LICENCIAS = { by4: ['CC BY 4.0', 'licenses/by/4.0/'], by3: ['CC BY 3.0', 'licenses/by/3.0/'], cc0: ['CC0', 'publicdomain/zero/1.0/'] };
