'use strict';

const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];

// Cartographic lines behind the print and a family of curves for the Flowt cover.
function drawLines(selector, count, makePath) {
  const parent = $(selector);
  for (let i = 0; i < count; i++) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', makePath(i));
    parent.append(path);
  }
}
drawLines('.contours', 32, (i) => {
  const r = 30 + 9 * i;
  const f = (a) =>
    r *
    (1 + 0.14 * Math.sin(3 * a + 0.028 * i) + 0.075 * Math.cos(6 * a) + 0.023 * Math.sin(10 * a + 0.07 * i));
  const points = [];
  for (let p = 0; p < 260; p++) {
    const a = (Math.PI * p) / 130;
    points.push(
      (626 + 1.24 * Math.cos(a) * f(a) + 32 * Math.sin(a)).toFixed(1) +
        ' ' +
        (156 + Math.sin(a) * f(a)).toFixed(1),
    );
  }
  return 'M' + points.join('L') + 'Z';
});
drawLines(
  '.waves',
  42,
  (i) =>
    'M-10 ' +
    (188 + 3.8 * i) +
    ' C 155 ' +
    (380 - 5.2 * i) +
    ' 197 ' +
    (78 + 5.7 * i) +
    ' 345 ' +
    (165 + 1.5 * i) +
    ' S 540 ' +
    (238 - 5.3 * i) +
    ' 620 ' +
    (32 + 2.8 * i),
);

const nav = $('#nav');
const menu = $('.menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('header')) setMenu(false);
});
const navLinks = all('nav a');
function trackSection() {
  const current = navLinks
    .filter((link) => $(link.hash).getBoundingClientRect().top <= innerHeight / 3)
    .pop();
  for (const link of navLinks) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
trackSection();
window.addEventListener('scroll', trackSection, { passive: true });
window.addEventListener('resize', trackSection);
const layouts = all('.views button');
for (const view of layouts) {
  view.addEventListener('click', () => {
    $('#works').className = view.dataset.layout;
    for (const button of layouts) button.setAttribute('aria-pressed', String(button === view));
  });
}

const projects = {
  flowt: {
    name: 'Flowt',
    image: 'flowt.webp',
    alt: 'Panel de Flowt en escritorio y móvil con datos de demostración.',
    text: [
      'El banco ya me envía un correo por cada pago. Creé Flowt para convertir esos avisos en movimientos y ver cuánto puedo gastar hasta la próxima nómina.',
      'Antes de enviar el texto a Gemini, Flowt oculta IBAN, números de tarjeta y documentos de identidad. Si hay dudas sobre una operación, la deja pendiente para que la revise.',
    ],
    stack: 'React · TypeScript · Python · Gmail API · Gemini · Firebase',
    links: [
      ['Probar la demo', 'https://flowt.aetherhub.es/'],
      ['Código', 'https://github.com/Isalvan/flowt'],
    ],
  },
  aether: {
    name: 'Aether',
    stages: [
      [
        'Zenith detecta una falta',
        'Entrené dos de los tres días previstos. Al cerrar la semana, Zenith avisa a Aether de que me falta una sesión.',
      ],
      [
        'Aether aplica mi regla',
        'En este ejemplo, cada falta supone 5 €. Aether calcula cuánto apartar y le envía la instrucción a Flowt.',
      ],
      [
        'Flowt ajusta mi presupuesto',
        'De los 50 € que tenía para salir, quedan 45 € para ocio y 5 € para ahorro. Mi saldo en el banco sigue igual.',
      ],
    ],
    stack: 'Laravel · PostgreSQL · Redis · RabbitMQ · Docker · GitHub Actions',
    links: [
      ['Código', 'https://github.com/Isalvan/aether-backend'],
      ['Probar otras semanas', '#historia'],
    ],
  },
  aldea: {
    name: 'Aldea Aether',
    screens: [
      {
        label: 'Escritorio',
        image: 'aldea-escritorio.webp',
        alt: 'Aldea en pixel art con sus diez vecinos, un jabalí entre los cultivos y la lista de lo que hace cada uno.',
      },
      {
        label: 'Móvil',
        image: 'aldea-movil.webp',
        alt: 'Plaza de la aldea en el móvil, con el reloj, los recursos y el menú inferior.',
      },
    ],
    text: [
      'Diez vecinos comercian, se pelean, se enamoran y votan sus leyes. Un modelo de lenguaje que corre en mi ordenador decide qué quiere hacer cada uno, según su carácter y lo que recuerda.',
      'El modelo propone y el servidor manda: comprueba cada acción antes de aplicarla. Si el modelo tarda, la cola pide menos decisiones; si apago el ordenador, la aldea se pausa y sigue donde estaba cuando vuelve.',
    ],
    stack: 'Python · FastAPI · WebSockets · SQLite · Ollama · React · Phaser',
    links: [
      ['Ver en directo', 'https://aldea.aetherhub.es'],
      ['Código', 'https://github.com/Isalvan/aldea-aether'],
    ],
  },
  zenith: {
    name: 'Zenith',
    screens: [
      {
        label: 'Escritorio',
        image: 'zenith-home.jpg',
        alt: 'Panel de Zenith Fit con la rutina Torso A, el objetivo semanal y el rendimiento de los últimos 30 días.',
      },
      {
        label: 'Móvil',
        image: 'zenith-movil.jpg',
        alt: 'Inicio móvil de Zenith Fit con accesos para empezar la rutina, entrenar libre o registrar cardio.',
      },
      {
        label: 'Entreno',
        image: 'zenith-entreno.jpg',
        alt: 'Registro de series de press de banca con el peso anterior, las repeticiones y el temporizador de descanso.',
      },
    ],
    text: [
      'En el gimnasio uso Zenith para consultar cuánto levanté la última vez, apuntar cada serie y controlar los descansos. En el ordenador reviso cómo evoluciona mi carga semanal.',
      'Si pierdo la cobertura, la sesión se queda en el móvil. Cuando vuelve la conexión, se sincroniza sin duplicar series. Si no alcanzo mi objetivo semanal, Aether calcula cuánto debo apartar para ahorrar.',
    ],
    stack: 'React · TypeScript · PWA · Capacitor · MCP · GitHub Actions',
    links: [
      ['Código', 'https://github.com/Isalvan/zenith-fit'],
      ['Ver la simulación', '#historia'],
    ],
  },
  jobify: {
    name: 'Jobify',
    image: 'jobify.webp',
    alt: 'Buscador de ofertas de Jobify con filtros por ubicación y salario.',
    text: [
      'Jobify fue mi proyecto final de Desarrollo de Aplicaciones Web. Construí una plataforma para buscar empleo, gestionar candidaturas y conversar durante el proceso de selección.',
      'La API de Laravel controla los permisos de candidatos, empresas, empleados y administradores. La interfaz en React se comunica con la API a través de Nginx y el entorno se levanta con Docker Compose.',
    ],
    stack: 'Laravel 12 · React 19 · MySQL · Sanctum · Nginx · Docker',
    links: [['Ver código', 'https://github.com/Isalvan/jobify-devel']],
  },
  radar: {
    name: 'Aether Radar',
    screens: [
      {
        label: 'Escritorio',
        image: 'radar-escritorio.webp',
        alt: 'Aether Radar con unos auriculares listos para comprar y, debajo, los productos en espera con el motivo de cada uno.',
      },
      {
        label: 'Móvil',
        image: 'radar-movil.webp',
        alt: 'Aether Radar en el móvil, con lo que se puede comprar hoy y lo que sigue en espera.',
      },
    ],
    text: [
      'Guardo el enlace de lo que quiero comprar y Radar apunta su precio cada día. Me avisa cuando está cerca de su mínimo de 90 días y tengo ese dinero en mi hucha de Flowt.',
      'También señala las rebajas dudosas: compara el precio tachado con el más bajo de los 30 días anteriores. Si la tienda no deja claro cuánto cuesta algo, Radar no se lo inventa y me pide que lo apunte.',
    ],
    stack: 'Symfony · API Platform · PostgreSQL · Svelte · TypeScript · Docker',
    links: [
      ['Probar la demo', 'https://radar.aetherhub.es'],
      ['Código', 'https://github.com/Isalvan/aether-radar'],
    ],
  },
};

const modal = $('dialog[aria-labelledby="case-name"]');
const caseData = $('#case-data');
const viewer = $('#viewer');
const viewport = $('.viewer-scroll');

function screenshot(view) {
  const img = document.createElement('img');
  img.src = 'assets/' + view.image;
  img.alt = view.alt;
  return img;
}

function gallery(project) {
  const figure = document.createElement('figure');
  figure.className = 'gallery';
  const controls = document.createElement('div');
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Pantallas de ' + project.name);
  const preview = document.createElement('button');
  preview.className = 'preview';
  preview.setAttribute('aria-haspopup', 'dialog');
  const expand = document.createElement('span');
  expand.append($('.contact svg').cloneNode(true));
  const buttons = project.screens.map((view) => {
    const button = document.createElement('button');
    button.textContent = view.label;
    button.addEventListener('click', () => select(view));
    controls.append(button);
    return button;
  });

  function select(view) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(project.screens[i] === view)));
    preview.replaceChildren(screenshot(view), expand);
    preview.setAttribute('aria-label', 'Ampliar captura. ' + view.alt);
    const portrait = view !== project.screens[0];
    preview.classList.toggle('portrait', portrait);
    preview.onclick = () => {
      $('#view-title').textContent = project.name + ' · ' + view.label;
      viewport.replaceChildren(screenshot(view));
      viewer.classList.toggle('portrait', portrait);
      viewer.showModal();
      viewport.scrollTo(0, 0);
    };
  }
  select(project.screens[matchMedia('(max-width: 600px)').matches ? 1 : 0]);
  figure.append(controls, preview);
  return figure;
}

// The same isometric drawing appears in the cover and in the walkthrough.
function architecture(stages) {
  const panel = $('#aether-case').content.firstElementChild.cloneNode(true);
  const scene = $('.aether .map-scene').cloneNode(true);
  panel.querySelector('.board').prepend(scene);
  const nodes = [...panel.querySelectorAll('.board button')];
  const routes = [...scene.querySelectorAll('.track path')];
  const packet = scene.querySelector('.packet');
  const previous = panel.querySelector('.back-flow');
  const next = panel.querySelector('.next-flow');
  const play = panel.querySelector('.play-flow');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const hold = 3500;
  const travel = 1100;
  let index = 0;
  let elapsed = 0;
  let lastTime;
  let frame;

  function select(step) {
    index = step;
    elapsed = 0;
    packet.setAttribute('opacity', '0');
    nodes.forEach((node, i) => node.setAttribute('aria-pressed', String(i === index)));
    routes.forEach((path, i) => {
      path.style.stroke = i < index ? '#d54010' : '';
      path.style.strokeDasharray = i < index ? 'none' : '';
    });
    panel.querySelector('.step-copy h3').textContent = stages[index][0];
    panel.querySelector('.step-copy p').textContent = stages[index][1];
    panel.querySelector('.transport .mono').textContent = index + 1 + ' / ' + stages.length;
    previous.disabled = index === 0;
    next.disabled = index === stages.length - 1;
  }
  function playback(running) {
    if (frame) cancelAnimationFrame(frame);
    frame = null;
    const finished = index === stages.length - 1;
    play.querySelector('span').textContent = running
      ? 'Pausar'
      : finished
        ? 'Repetir'
        : elapsed
          ? 'Continuar'
          : 'Reproducir';
    play.querySelector('path').setAttribute('d', running ? 'M5 4h4v16H5ZM15 4h4v16h-4Z' : 'M6 4l13 8L6 20Z');
    if (running) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function tick(now) {
    if (!modal.open || !panel.isConnected) return;
    elapsed += Math.min(100, now - lastTime);
    lastTime = now;
    if (elapsed >= hold + travel) {
      select(index + 1);
      if (index === stages.length - 1) return playback(false);
    } else if (elapsed >= hold && !reduceMotion.matches) {
      const route = routes[index];
      const progress = (elapsed - hold) / travel;
      const point = route.getPointAtLength(progress * route.getTotalLength());
      packet.setAttribute('transform', 'translate(' + point.x + ',' + point.y + ')');
      packet.setAttribute('opacity', String(Math.min(1, progress * 10, (1 - progress) * 10)));
    }
    frame = requestAnimationFrame(tick);
  }
  function inspect(step) {
    select(step);
    playback(false);
  }
  nodes.forEach((node, i) => node.addEventListener('click', () => inspect(i)));
  previous.addEventListener('click', () => inspect(index - 1));
  next.addEventListener('click', () => inspect(index + 1));
  play.addEventListener('click', () => {
    if (index === stages.length - 1) select(0);
    playback(!frame);
  });
  modal.addEventListener('close', () => cancelAnimationFrame(frame), { once: true });
  select(0);
  playback(!reduceMotion.matches);
  return panel;
}

function showProject(id) {
  const project = projects[id];
  $('#case-name').textContent = project.name;
  const visual = project.stages
    ? architecture(project.stages)
    : project.screens
      ? gallery(project)
      : screenshot(project);
  caseData.replaceChildren(visual);
  for (const text of [...(project.text || []), project.stack]) {
    const p = document.createElement('p');
    p.textContent = text;
    caseData.append(p);
  }
  caseData.lastElementChild.className = 'tech';
  for (const [label, url] of project.links) {
    const link = document.createElement('a');
    link.className = 'pill black';
    link.textContent = label;
    link.href = url;
    if (url.startsWith('#')) {
      link.addEventListener('click', () => modal.close());
      link.append($('.actions .pill svg').cloneNode(true));
    } else {
      link.target = '_blank';
      link.rel = 'noopener';
      link.append($('.contact svg').cloneNode(true));
    }
    caseData.append(link);
  }
  modal.showModal();
  modal.scrollTop = 0;
}
for (const card of all('.project')) card.addEventListener('click', () => showProject(card.dataset.id));
for (const dialog of [modal, viewer]) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}
viewer.addEventListener('close', () => viewport.replaceChildren());

// Illustrative weekly budgets only. Changing the session count compares
// alternative weeks, so replaying a scenario never accumulates transfers.
const weeklyGoal = 3;
const startingBudget = 50;
const perSession = 5;
const segments = all('.meter i');
const fewer = $('#less');
const more = $('#more');
const connection = $('#connection');
let sessions = 2;
let connected = true;

function updateWeek(reconnected = false) {
  const missed = weeklyGoal - sessions;
  const amount = missed * perSession;
  const saved = connected ? amount : 0;
  $('#count').textContent = sessions + ' de ' + weeklyGoal;
  fewer.setAttribute('aria-disabled', String(sessions === 0));
  more.setAttribute('aria-disabled', String(missed === 0));
  segments.forEach((segment, i) => segment.classList.toggle('filled', i < sessions));
  $('#leisure').textContent = startingBudget - saved + ' €';
  $('#savings').textContent = saved + ' €';
  $('.week').classList.toggle('offline', !connected);
  $('#connection span').textContent = connected ? '¿Y si se corta la conexión?' : 'Restablecer conexión';
  let message;
  if (missed === 0) {
    message = connected
      ? '¡Objetivo cumplido! Conservo los 50 € para salir.'
      : 'He cumplido el objetivo. Aunque falle la conexión, no hay nada que transferir.';
  } else if (!connected) {
    message = 'Aether guarda el aviso hasta que vuelva la conexión. Quedan ' + amount + ' € por apartar.';
  } else if (reconnected) {
    message = 'Vuelve la conexión. Aether reenvía el aviso y Flowt aparta ' + amount + ' € una sola vez.';
  } else {
    const shortfall = missed === 1 ? 'Me falta una sesión.' : 'Me faltan ' + missed + ' sesiones.';
    message = shortfall + ' Flowt aparta ' + amount + ' € para ahorrar.';
  }
  $('#status').textContent = message;
}
fewer.addEventListener('click', () => {
  if (sessions === 0) return;
  sessions--;
  updateWeek();
});
more.addEventListener('click', () => {
  if (sessions === weeklyGoal) return;
  sessions++;
  updateWeek();
});
connection.addEventListener('click', () => {
  connected = !connected;
  updateWeek(connected);
});
updateWeek();

let clearMessage;
$('#copy').addEventListener('click', async () => {
  const link = $('.email a');
  const msg = $('#copied');
  clearTimeout(clearMessage);
  try {
    await navigator.clipboard.writeText(link.textContent.trim());
    msg.textContent = 'Correo copiado';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(link);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    msg.textContent = 'Correo seleccionado para copiar';
  }
  clearMessage = setTimeout(() => {
    msg.textContent = '';
  }, 3000);
});
