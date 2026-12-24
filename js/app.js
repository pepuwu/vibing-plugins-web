// Bajar con el scroll mueve los plugins de costado. Cada capa va a su propia velocidad.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const CFG = window.VIBING, ULTIMO = PLUGINS.length - 1;
const quieto = matchMedia('(prefers-reduced-motion: reduce)');

function detectarSistema(ua, dedos) {
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return 'celular';
  if (/Macintosh/.test(ua)) return dedos > 1 ? 'celular' : 'mac'; // el iPad se presenta como Mac
  return 'windows';
}
const detectado = detectarSistema(navigator.userAgent, navigator.maxTouchPoints || 0);
const celular = detectado === 'celular';
let so = celular ? 'mac' : detectado;

const pedido = new URLSearchParams(location.search).get('lang');
let idioma = TEXTOS[pedido] ? pedido : /^es/i.test(navigator.language || 'es') ? 'es' : 'en';

// ---------- Armado: cada panel lleva la interfaz completa, así el borde de color la repinta al pasar ----------
$('#paneles').innerHTML = PLUGINS.map((p, i) => `
  <section class="panel" style="--hex:${p.hex};--on:${p.on}" inert>
    <h2 class="nombre"><span>${p.nombre}</span></h2>
    <div class="fijo">
      <div class="arriba"><span>Vibing Plugins</span><div class="idiomas"><button data-k="es" data-idioma="es" lang="es" aria-label="Español">ES</button><button data-k="en" data-idioma="en" lang="en" aria-label="English">EN</button></div></div>
      <div class="texto">
        <p class="linea" data-t="linea"></p><p class="frase" data-frase="${i}"></p>
        ${celular ? '<button class="bajar" data-k="bajar" data-copiar></button>' : '<a class="bajar" data-k="bajar" data-bajar></a>'}
        <p class="req"></p>
        <div class="enlaces">${celular ? '' : '<button data-k="otro" data-otro></button>'}<button data-k="como" data-abrir="install" data-t="como"></button><button data-k="creditos" data-abrir="credits" data-t="creditos"></button></div>
      </div>
      <nav>${PLUGINS.map((q, n) => `<button data-k="n${n}" data-ir="${n}"${n === i ? ' aria-current="true"' : ''}>${q.nombre}</button>`).join('')}</nav>
    </div>
  </section>`).join('');
$('#capturas').innerHTML = PLUGINS.map(p => `<img alt="Vibing ${p.nombre}" width="${p.tam[0]}" height="${p.tam[1]}" style="--r:${p.tam[0] / p.tam[1]}">`).join('');
$('#pista').insertAdjacentHTML('beforeend', '<i></i>'.repeat(PLUGINS.length));
const paneles = $$('.panel').map(el => ({ el, nombre: $('.nombre', el), fijo: $('.fijo', el) }));
const capturas = $$('#capturas img');

function cargar(i) {
  const img = capturas[i], p = PLUGINS[i];
  if (!img || img.src) return;
  const url = w => `assets/webp/${p.id}-${w}.webp`;
  img.sizes = '(max-width: 760px) 92vw, 60vw';
  img.srcset = p.anchos.map(w => `${url(w)} ${w}w`).join(', ');
  img.src = url(p.anchos[1]);
}

// ---------- Textos ----------
const numero = n => n.toLocaleString(idioma === 'es' ? 'es-AR' : 'en-US');
const t = clave => TEXTOS[idioma][clave]
  .replace('{mac}', CFG.descargas.mac.megas).replace('{windows}', CFG.descargas.windows.megas).replace('{sonidos}', numero(CFG.sonidosGB));

function textos() {
  document.documentElement.lang = idioma;
  document.title = t('titulo');
  $('meta[name=description]').content = t('descripcion');
  $('#titulo').textContent = 'Vibing Plugins. ' + t('linea');
  $$('[data-t]').forEach(e => { e.textContent = t(e.dataset.t === 'paso1' ? 'paso1' + so : e.dataset.t); });
  $$('[data-l]').forEach(e => e.setAttribute('aria-label', t(e.dataset.l)));
  $$('[data-frase]').forEach(e => { e.textContent = PLUGINS[e.dataset.frase][idioma]; });
  $$('.bajar').forEach(e => { e.textContent = t('bajar' + (celular ? 'celular' : so)); });
  $$('[data-bajar]').forEach(e => { e.href = CFG.descargas[so].url; });
  $$('.req').forEach(e => { e.textContent = t('req' + (celular ? 'celular' : so)); });
  $$('[data-otro]').forEach(e => { e.textContent = t(so === 'mac' ? 'awindows' : 'amac'); });
  $$('[data-idioma]').forEach(b => b.setAttribute('aria-pressed', b.dataset.idioma === idioma));
  $$('[data-so]').forEach(b => b.setAttribute('aria-pressed', b.dataset.so === so));
  $('#bibliotecas').innerHTML = Object.entries(BIBLIOTECAS).map(([k, lista]) => `<section><h3>${k}</h3><ul>${lista.map(([n, autor, lic, repo]) =>
    `<li><a href="https://github.com/sfzinstruments/${repo}">${n}</a><br>${autor}. ${LICENCIAS[lic] ? `<a href="https://creativecommons.org/${LICENCIAS[lic][1]}">${LICENCIAS[lic][0]}</a>` : t('dominio')}</li>`).join('')}</ul></section>`).join('');
  $$('dialog[open] .enorme').forEach(ajustar);
}

// ---------- Las palabras enormes ocupan siempre todo el ancho: la letra se ensancha o se angosta ----------
function ajustar(el) {
  el.style.cssText = '';
  const total = el.clientWidth, cuerpo = parseFloat(getComputedStyle(el).fontSize), prueba = document.createElement('span');
  prueba.textContent = el.textContent;
  prueba.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;text-transform:uppercase;font:900 ${cuerpo}px Anybody,Impact,sans-serif`;
  document.body.append(prueba);
  const medir = w => { prueba.style.fontStretch = w + '%'; return prueba.getBoundingClientRect().width; };
  let min = 50, max = 150;
  for (let k = 0; k < 9; k++) { const m = (min + max) / 2; medir(m) > total ? max = m : min = m; }
  const ancho = medir(min), escala = Math.min(1.1, total / ancho);
  prueba.remove();
  el.style.fontStretch = min + '%';
  el.style.fontSize = cuerpo * escala + 'px';
  el.style.letterSpacing = Math.max(0, (total - ancho * escala) / el.textContent.length) + 'px';
}
const ajustarTodo = () => $$('.nombre span, dialog[open] .enorme').forEach(ajustar);

// ---------- El movimiento ----------
let actual = -1, pos = 0, ancho = 1, alto = 1, empujon = 0, cuadro = 0, ultimo = 0;
function dibujar(x) {
  if (quieto.matches) x = Math.round(x);
  paneles.forEach(({ el, nombre, fijo }, i) => {
    const d = i - x, visible = Math.abs(d) < 1;
    el.style.visibility = visible ? '' : 'hidden';
    if (!visible) return;
    el.style.transform = `translate3d(${d * ancho}px,0,0)`;            // color: igual que el scroll
    fijo.style.transform = `translate3d(${-d * ancho}px,0,0)`;         // textos: quietos
    nombre.style.transform = `translate3d(${-d * ancho * .5}px,0,0)`;  // nombre: a media velocidad
  });
  capturas.forEach((c, i) => {
    const d = i - x, visible = Math.abs(d) < 1.1;
    c.style.visibility = visible ? '' : 'hidden';                      // plugin: el más rápido
    if (visible) c.style.transform = `translate3d(${d * ancho * 1.35}px,${Math.abs(d) * 5}vh,0) rotate(${d * 9}deg) scale(${1 - Math.abs(d) * .12})`;
  });
  const i = Math.max(0, Math.min(ULTIMO, Math.round(x)));
  if (i !== actual) llegar(i);
}
function llegar(i) {
  const antes = paneles[actual]?.el, el = paneles[i].el;
  const foco = antes?.contains(document.activeElement) && document.activeElement.dataset.k;
  actual = i;
  paneles.forEach((p, n) => { p.el.inert = n !== i; });
  if (foco) $(`[data-k="${foco}"]`, el)?.focus({ preventScroll: true });
  [i, i + 1, i - 1].forEach(cargar);
  const s = document.documentElement.style, p = PLUGINS[i];
  s.setProperty('--hex', p.hex); s.setProperty('--on', p.on);
  $('meta[name=theme-color]').content = p.hex;
  if (antes) $('#aviso-voz').textContent = `${p.nombre}. ${p[idioma]}`;
}
function paso(hora) {
  const dt = ultimo ? hora - ultimo : 16; ultimo = hora;
  const meta = Math.max(0, Math.min(ULTIMO, scrollY / alto)) + empujon;
  pos += (meta - pos) * (1 - Math.exp(-dt / 75)); // un poco de peso, igual en pantallas de 60 y 120 Hz
  if (Math.abs(meta - pos) < .0004) pos = meta;
  dibujar(pos);
  cuadro = pos === meta ? 0 : requestAnimationFrame(paso);
  if (!cuadro) ultimo = 0;
}
const despertar = () => { cuadro ||= requestAnimationFrame(paso); };
const ir = i => scrollTo({ top: Math.max(0, Math.min(ULTIMO, i)) * alto, behavior: quieto.matches ? 'instant' : 'smooth' });
function medidas() {
  const i = Math.max(0, actual);
  ancho = $('#escena').clientWidth; alto = $('#pista > i').offsetHeight;
  if (actual >= 0 && Math.abs(scrollY - i * alto) > 1) scrollTo({ top: i * alto, behavior: 'instant' });
  pos = i; dibujar(pos); ajustarTodo();
}
let tocado = false;
addEventListener('scroll', () => { tocado = true; empujon = 0; despertar(); }, { passive: true });
let vw = innerWidth, vh = innerHeight;
addEventListener('resize', () => { // que se esconda la barra del celular no es un cambio de tamaño
  if (celular && innerWidth === vw && Math.abs(innerHeight - vh) < 130) return;
  vw = innerWidth; vh = innerHeight; medidas();
});

// Una sola vez, si nadie se movió: asoma el plugin siguiente para mostrar que hay más
setTimeout(() => {
  if (tocado || scrollY || quieto.matches || $('dialog[open]')) return;
  empujon = .13; despertar();
  setTimeout(() => { empujon = 0; despertar(); }, 480);
}, 1600);

// ---------- Instalar y Créditos: tienen dirección propia (#install, #credits) y se cierran con "atrás" ----------
let abiertoAca = false;
const abrir = id => { abiertoAca = true; location.hash = id; };
function ruta() {
  const id = 'v-' + location.hash.slice(1);
  $$('dialog').forEach(d => {
    if (d.id === id && !d.open) {
      d.showModal(); d.viva = true; d.scrollTop = 0; ajustar($('.enorme', d));
      document.documentElement.classList.add('tapado');
    } else if (d.id !== id && d.open) cerrar(d);
  });
  if (!$('dialog[open]')) abiertoAca = false;
}
function cerrar(d) {
  if (d.open) d.close();
  if (!$('dialog[open]')) document.documentElement.classList.remove('tapado');
  if (!d.viva) return; // ya se cerró
  d.viva = false;
  if ('#' + d.id.slice(2) !== location.hash) return;
  if (abiertoAca) { history.back(); return; }
  try { history.replaceState(null, '', location.pathname + location.search); } catch { location.hash = ''; }
}
$$('dialog').forEach(d => d.addEventListener('close', () => cerrar(d))); // también con Esc
addEventListener('hashchange', ruta);

// ---------- Botones ----------
async function copiar(b) {
  const url = location.href.split('#')[0];
  try {
    await navigator.clipboard.writeText(url);
    b.textContent = t('copiado');
    setTimeout(textos, 1800);
  } catch { $$('.req').forEach(e => { e.textContent = url; e.style.display = 'block'; }); } // sin permiso: que lo copien a mano
}
document.addEventListener('click', e => {
  const b = e.target.closest('button, [data-bajar]'); if (!b) return;
  const x = b.dataset;
  if (x.idioma) {
    idioma = x.idioma; textos();
    const url = new URL(location.href); url.searchParams.set('lang', idioma);
    try { history.replaceState(null, '', url); } catch { /* abierto como archivo */ }
  }
  else if (x.ir) ir(+x.ir);
  else if (x.abrir) abrir(x.abrir);
  else if ('bajar' in x) abrir('install'); // el enlace baja el archivo; de paso, los pasos
  else if ('cerrar' in x) cerrar(b.closest('dialog'));
  else if (x.so) { so = x.so; textos(); }
  else if ('otro' in x) { so = so === 'mac' ? 'windows' : 'mac'; textos(); }
  else if ('copiar' in x) copiar(b);
});
document.addEventListener('keydown', e => {
  if ($('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return; // Cmd/Alt + flecha es "atrás" en el navegador
  if (e.key === 'ArrowRight') ir(actual + 1); else if (e.key === 'ArrowLeft') ir(actual - 1);
});

try { history.scrollRestoration = 'manual'; } catch { /* no importa */ }
textos(); medidas(); ruta();
document.fonts.ready.then(ajustarTodo); document.fonts.addEventListener('loadingdone', ajustarTodo);
addEventListener('load', () => PLUGINS.forEach((_, i) => cargar(i)));
