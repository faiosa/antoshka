// ---------- floating желейки + листя ----------
(function gumRain() {
  const host = document.querySelector(".gum-rain");
  if (!host) return;
  const candies = ["🦈", "🐻", "🐟", "🍬", "🦖", "🐸", "🍭", "🍃", "🍃", "🍥"];
  const count = 28;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "gum";
    el.textContent = candies[Math.floor(Math.random() * candies.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = 1.1 + Math.random() * 1.8 + "rem";
    el.style.animationDuration = 14 + Math.random() * 22 + "s";
    el.style.animationDelay = -Math.random() * 30 + "s";
    el.style.opacity = 0.3 + Math.random() * 0.45;
    host.appendChild(el);
  }
})();

// ---------- chakra scroll progress bar ----------
(function chakraBar() {
  const bar = document.querySelector(".chakra-bar span");
  if (!bar) return;
  function update() {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = Math.min(100, Math.max(0, pct)) + "%";
  }
  window.addEventListener("scroll", update, { passive: true });
  update();
})();

// ---------- rasengan cursor ----------
(function rasengan() {
  const el = document.querySelector(".rasengan");
  if (!el) return;
  let tx = 0, ty = 0, cx = 0, cy = 0, first = true;
  document.addEventListener("mousemove", (e) => {
    tx = e.clientX; ty = e.clientY;
    if (first) { cx = tx; cy = ty; first = false; el.classList.add("on"); }
  });
  document.addEventListener("mouseleave", () => el.classList.remove("on"));
  function loop() {
    cx += (tx - cx) * 0.22;
    cy += (ty - cy) * 0.22;
    el.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();
})();

// ---------- shuriken rain (periodic throws) ----------
(function shurikenRain() {
  const host = document.querySelector(".shuriken-rain");
  if (!host) return;
  const shapes = ["✦", "✶", "❋", "❊"];
  function throwOne() {
    const s = document.createElement("span");
    s.className = "flying-shuriken";
    s.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    s.style.top = (10 + Math.random() * 80) + "vh";
    s.style.fontSize = (1.5 + Math.random() * 1.8) + "rem";
    s.style.animationDuration = (1.6 + Math.random() * 2.2) + "s";
    s.style.color = Math.random() > 0.5 ? "#1b1410" : "#b3440a";
    host.appendChild(s);
    setTimeout(() => s.remove(), 4500);
  }
  setInterval(throwOne, 2600);
  setTimeout(throwOne, 400);
})();

// ---------- jutsu click burst ----------
(function clickJutsu() {
  const layer = document.querySelector(".jutsu-layer");
  if (!layer) return;
  document.addEventListener("click", (e) => {
    // skip UI buttons of critical flows — still keep it fun
    const burst = document.createElement("div");
    burst.className = "jutsu-burst";
    burst.style.left = e.clientX + "px";
    burst.style.top  = e.clientY + "px";
    const parts = 14;
    for (let i = 0; i < parts; i++) {
      const p = document.createElement("span");
      p.className = "jutsu-particle";
      const angle = (Math.PI * 2 * i) / parts + Math.random() * 0.3;
      const dist = 40 + Math.random() * 50;
      p.style.setProperty("--tx", Math.cos(angle) * dist + "px");
      p.style.setProperty("--ty", Math.sin(angle) * dist + "px");
      p.style.animationDelay = (Math.random() * 0.1) + "s";
      burst.appendChild(p);
    }
    layer.appendChild(burst);
    setTimeout(() => burst.remove(), 800);
  });
})();

// ---------- DATTEBAYO! random bubbles ----------
(function dattebayo() {
  const layer = document.querySelector(".dattebayo-layer");
  if (!layer) return;
  const phrases = [
    "З 26-М!!!",
    "DATTEBAYO!",
    "BELIEVE IT!",
    "З ДНЕМ НАРОДЖЕННЯ!",
    "ЖЕЛЕЙКА-ДЗЮЦУ!",
    "ҐІТАР-ҐІРІ!",
    "ЛИСИЙ СЯЙВО!",
    "МАРІЧКА-НО-ДЗЮЦУ!",
    "ТРОСТЯНЕЦЬ-КЕНДО!",
    "БРАТЕ, З ДР!",
    "KAGE BUNSHIN!",
    "26 — ЦЕ ТІЛЬКИ ПОЧАТОК!",
  ];
  function popOne() {
    const b = document.createElement("div");
    b.className = "datte-bubble";
    b.textContent = phrases[Math.floor(Math.random() * phrases.length)];
    const side = Math.random() > 0.5 ? "left" : "right";
    b.style[side] = (3 + Math.random() * 6) + "vw";
    b.style.top = (15 + Math.random() * 60) + "vh";
    if (side === "right") b.style.transform = "rotate(6deg)";
    layer.appendChild(b);
    setTimeout(() => b.remove(), 4000);
  }
  setTimeout(popOne, 3500);
  setInterval(popOne, 9000);
})();

// ---------- Naruto-style pentatonic music loop ----------
// Original composition inspired by the Shakuhachi flute tradition
// (A minor pentatonic, no copyrighted melody used)
const MUSIC = {
  ctx: null,
  master: null,
  running: false,
  nextBeat: 0,
  step: 0,
  timer: null,
  pattern: [
    // [note, beats, ornament]
    ["A4", 1.5], ["C5", 0.5], ["D5", 1], ["E5", 2],
    ["E5", 0.5], ["G5", 0.5], ["E5", 1], ["D5", 2],
    ["C5", 1], ["D5", 1], ["A4", 1], ["A4", 2],
    ["E5", 1], ["D5", 0.5], ["C5", 0.5], ["A4", 1], ["G4", 2],
    ["A4", 1], ["C5", 0.5], ["D5", 0.5], ["E5", 1], ["D5", 1], ["C5", 2],
  ],
  bassPattern: ["A2", "E2", "A2", "G2", "A2", "C3"],
  beatDur: 0.48,
};
const MFREQ = {
  G2: 98.00, A2: 110.00, C3: 130.81, E2: 82.41,
  G4: 392.00, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25,
  F5: 698.46, G5: 783.99, A5: 880.00,
};

function musicPlayNote(t, freq, dur, gain) {
  const ctx = MUSIC.ctx;
  // shakuhachi-ish: triangle + low-pass + vibrato + breath noise
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.value = freq;
  const vib = ctx.createOscillator();
  vib.type = "sine";
  vib.frequency.value = 5.2;
  const vibGain = ctx.createGain();
  vibGain.gain.value = freq * 0.008;
  vib.connect(vibGain).connect(osc.frequency);

  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 2200;
  lp.Q.value = 0.8;

  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.08);
  g.gain.linearRampToValueAtTime(gain * 0.7, t + dur * 0.6);
  g.gain.linearRampToValueAtTime(0, t + dur);

  osc.connect(lp).connect(g).connect(MUSIC.master);
  osc.start(t); osc.stop(t + dur + 0.05);
  vib.start(t); vib.stop(t + dur + 0.05);

  // breath layer
  if (dur > 0.6) {
    const noise = ctx.createBufferSource();
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.6;
    noise.buffer = buf;
    const nbp = ctx.createBiquadFilter();
    nbp.type = "bandpass";
    nbp.frequency.value = freq * 2;
    nbp.Q.value = 4;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0, t);
    ng.gain.linearRampToValueAtTime(gain * 0.15, t + 0.05);
    ng.gain.linearRampToValueAtTime(0, t + 0.25);
    noise.connect(nbp).connect(ng).connect(MUSIC.master);
    noise.start(t); noise.stop(t + 0.3);
  }
}

function musicPlayBass(t, freq, dur) {
  const ctx = MUSIC.ctx;
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.09, t + 0.2);
  g.gain.linearRampToValueAtTime(0, t + dur);
  osc.connect(g).connect(MUSIC.master);
  osc.start(t); osc.stop(t + dur + 0.05);
}

function musicTick() {
  if (!MUSIC.running) return;
  const ctx = MUSIC.ctx;
  const schedAhead = 0.3;
  while (MUSIC.nextBeat < ctx.currentTime + schedAhead) {
    const [note, beats] = MUSIC.pattern[MUSIC.step % MUSIC.pattern.length];
    const dur = beats * MUSIC.beatDur * 0.95;
    musicPlayNote(MUSIC.nextBeat, MFREQ[note], dur, 0.11);
    // bass drone once per phrase start
    if (MUSIC.step % 4 === 0) {
      const bn = MUSIC.bassPattern[(MUSIC.step / 4) % MUSIC.bassPattern.length];
      musicPlayBass(MUSIC.nextBeat, MFREQ[bn] || MFREQ.A2, MUSIC.beatDur * 4);
    }
    MUSIC.nextBeat += beats * MUSIC.beatDur;
    MUSIC.step++;
  }
  MUSIC.timer = setTimeout(musicTick, 100);
}

function musicStart() {
  if (MUSIC.running) return;
  if (!MUSIC.ctx) {
    MUSIC.ctx = new (window.AudioContext || window.webkitAudioContext)();
    MUSIC.master = MUSIC.ctx.createGain();
    MUSIC.master.gain.value = 0.5;
    MUSIC.master.connect(MUSIC.ctx.destination);
  }
  MUSIC.ctx.resume();
  MUSIC.running = true;
  MUSIC.nextBeat = MUSIC.ctx.currentTime + 0.1;
  MUSIC.step = 0;
  // fade in master
  MUSIC.master.gain.cancelScheduledValues(MUSIC.ctx.currentTime);
  MUSIC.master.gain.setValueAtTime(0, MUSIC.ctx.currentTime);
  MUSIC.master.gain.linearRampToValueAtTime(0.45, MUSIC.ctx.currentTime + 1);
  musicTick();
}
function musicStop() {
  if (!MUSIC.running) return;
  MUSIC.running = false;
  clearTimeout(MUSIC.timer);
  if (MUSIC.master && MUSIC.ctx) {
    MUSIC.master.gain.cancelScheduledValues(MUSIC.ctx.currentTime);
    MUSIC.master.gain.setValueAtTime(MUSIC.master.gain.value, MUSIC.ctx.currentTime);
    MUSIC.master.gain.linearRampToValueAtTime(0, MUSIC.ctx.currentTime + 0.4);
  }
}

function setMusicBtn(on) {
  const btn = document.getElementById("music-toggle");
  if (!btn) return;
  const textEl = btn.querySelector(".mt-text");
  if (on) {
    btn.classList.add("on");
    if (textEl) textEl.textContent = "music: on";
  } else {
    btn.classList.remove("on");
    if (textEl) textEl.textContent = "music: off";
  }
}

(function musicToggle() {
  const btn = document.getElementById("music-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    if (MUSIC.running) {
      musicStop();
      setMusicBtn(false);
    } else {
      musicStart();
      setMusicBtn(true);
    }
  });
})();

(function musicModal() {
  const modal = document.getElementById("music-modal");
  if (!modal) return;
  function close() {
    modal.classList.add("closing");
    setTimeout(() => {
      modal.classList.remove("on", "closing");
    }, 550);
  }
  document.getElementById("mm-yes")?.addEventListener("click", () => {
    musicStart();
    setMusicBtn(true);
    close();
  });
  document.getElementById("mm-no")?.addEventListener("click", () => {
    setMusicBtn(false);
    close();
  });
})();

// ---------- Tailed Beast Bomb (biju-dama) finale ----------
function bijuBomb() {
  const layer = document.querySelector(".biju-layer");
  if (!layer) return;
  const bomb = document.createElement("div");
  bomb.className = "biju-bomb";
  layer.appendChild(bomb);
  setTimeout(() => bomb.remove(), 3800);
}

// ---------- Sharingan transition on exam enter ----------
(function sharinganExam() {
  const overlay = document.querySelector(".sharingan-overlay");
  const exam = document.getElementById("exam");
  if (!overlay || !exam) return;
  let fired = false;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !fired) {
        fired = true;
        overlay.classList.add("on");
        setTimeout(() => overlay.classList.remove("on"), 900);
      }
    });
  }, { threshold: 0.15 });
  io.observe(exam);
})();

// ---------- word split (intro + chapter headings) ----------
function splitWords(p) {
  const frag = document.createDocumentFragment();
  p.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/(\s+)/);
      parts.forEach((part) => {
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(" "));
        } else if (part.length) {
          const w = document.createElement("span");
          w.className = "word";
          w.textContent = part;
          frag.appendChild(w);
        }
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const w = document.createElement("span");
      w.className = "word";
      w.appendChild(node.cloneNode(true));
      frag.appendChild(w);
      frag.appendChild(document.createTextNode(" "));
    }
  });
  p.innerHTML = "";
  p.appendChild(frag);
}

(function splitAll() {
  document.querySelectorAll(".intro-text[data-split], .chapter-text h2, .panel-title[data-split]").forEach(splitWords);
})();

// ---------- scroll reveal ----------
(function reveal() {
  const targets = document.querySelectorAll(
    ".chapter, .panel, .wisdom-slate, .scroll-panel, .exam-header, .exam-hero, .quiz, .finale-panel, .finale-hero, .tl-item, .video-block, .bonus-col, .timeline, .photo.wide, .photo-row, .intro-text"
  );
  targets.forEach((t) => t.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          // word-stagger for intro
          if (e.target.classList.contains("intro-text")) {
            e.target.querySelectorAll(".word").forEach((w, i) => {
              w.style.transitionDelay = (i * 0.07) + "s";
            });
          }
          // word-stagger for chapter headings
          if (e.target.classList.contains("chapter")) {
            e.target.querySelectorAll(".chapter-text h2 .word").forEach((w, i) => {
              w.style.transitionDelay = (0.25 + i * 0.08) + "s";
            });
          }
          // word-stagger for panel titles
          if (e.target.classList.contains("panel")) {
            e.target.querySelectorAll(".panel-title .word").forEach((w, i) => {
              w.style.transitionDelay = (0.25 + i * 0.08) + "s";
            });
          }
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((t) => io.observe(t));
})();

// ---------- parallax hero headband ----------
(function parallax() {
  const hb = document.querySelector(".headband");
  const title = document.querySelector(".title");
  const subt = document.querySelector(".subtitle");
  if (!hb) return;
  let latest = 0, ticking = false;
  window.addEventListener("scroll", () => {
    latest = window.scrollY;
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = Math.min(latest, 800);
        hb.style.transform = `translateY(${y * 0.25}px) scale(${1 - y * 0.00025})`;
        if (title) title.style.transform = `translateY(${y * 0.15}px)`;
        if (subt) subt.style.transform = `translateY(${y * 0.08}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

// ---------- photo tilt follows cursor ----------
(function photoTilt() {
  document.querySelectorAll(".photo").forEach((el) => {
    el.style.transformStyle = "preserve-3d";
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      el.style.transform = `perspective(600px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) scale(1.03)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
})();

// ---------- chapter enter: kanji stamp ----------
(function kanjiStamp() {
  const marks = document.querySelectorAll(".rank-marker");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("stamped");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  marks.forEach((m) => io.observe(m));
})();

// ---------- quiz ----------
// TODO: tweak answers as needed
const QUESTIONS = [
  {
    q: "Звідки родом Антон?",
    options: ["Київ", "смт Тростянець", "Львів", "Одеса"],
    answer: 1,
  },
  {
    q: "Скільки років Антону сьогодні?",
    options: ["24", "25", "26", "27"],
    answer: 2,
  },
  {
    q: "На якому інструменті грає наш шинобі?",
    options: ["Піаніно", "Бандура", "Гітара", "Барабани"],
    answer: 2,
  },
  {
    q: "У якому підрозділі служить Антон?",
    options: ["ЗСУ · 93 бр.", "НГУ · батальйон «Свобода»", "ТРО", "ГУР"],
    answer: 1,
  },
  {
    q: "Які міста є на його бойовому шляху?",
    options: [
      "Рубіжне, Сєвєродонецьк, Бахмут, Покровськ",
      "Маріуполь, Ізюм, Херсон",
      "Авдіївка, Попасна, Лисичанськ",
      "Харків, Суми, Чернігів",
    ],
    answer: 0,
  },
  {
    q: "Як звуть дівчину, заради якої активується чакра метеликів?",
    options: ["Оксана", "Софія", "Марічка", "Наталка"],
    answer: 2,
  },
  {
    q: "Без чого Антон — не Антон?",
    options: ["Сухарики", "Желейки", "Горішки", "Чіпси"],
    answer: 1,
  },
  {
    q: "Яку нову звичку він нещодавно прокачує?",
    options: ["Танці", "Качалка", "Малювання", "Кулінарія"],
    answer: 1,
  },
  {
    q: "Фірмова риса його зовнішності?",
    options: ["Дреди", "Лисий блиск ✨", "Татуювання по всьому тілу", "Борода до пояса"],
    answer: 1,
  },
  {
    q: "Скільки разів Антон був поранений і все одно повернувся?",
    options: ["Жодного — обійшлося", "Один", "Двічі", "Тричі"],
    answer: 2,
  },
];

const RANKS = [
  { min: 0, max: 3, title: "Перехожий з Піщаного Села",
    body: "Ти ще не з клану. Але не хвилюйся — ходи на чай, слухай гітару, їж желейки. Пройдеш іспит наступного разу." },
  { min: 4, max: 6, title: "Ґенін-товариш",
    body: "Ти знаєш головне. Лишилось пару мільйонів деталей — і будеш своїм у селі Прихованого Листа." },
  { min: 7, max: 8, title: "Брат по зброї",
    body: "Ти ділив з Антоном як мінімум одну желейку. Цього достатньо, щоб тобі довіряли окоп." },
  { min: 9, max: 9, title: "Чюнін-сенсей",
    body: "Ти знаєш Антона краще, ніж він сам себе в 18. Респект, шинобі." },
  { min: 10, max: 10, title: "Ти — Марічка 💘",
    body: "Повний рахунок. Або ти побратим, або ти та сама. В обох випадках — обіймаємо." },
];

const quizEl = document.getElementById("quiz");

document.getElementById("start-quiz")?.addEventListener("click", startQuiz);

let currentQ = 0;
let score = 0;
let answered = false;

function startQuiz() {
  currentQ = 0;
  score = 0;
  renderQuestion();
}

function renderQuestion() {
  const q = QUESTIONS[currentQ];
  answered = false;
  quizEl.dataset.state = "question";
  quizEl.innerHTML = `
    <div class="q-progress">Питання ${currentQ + 1} / ${QUESTIONS.length}</div>
    <p class="q-question">${q.q}</p>
    <div class="q-options" role="radiogroup">
      ${q.options
        .map(
          (opt, i) =>
            `<button class="q-opt" data-i="${i}" type="button">${opt}</button>`
        )
        .join("")}
    </div>
  `;
  quizEl.querySelectorAll(".q-opt").forEach((btn) => {
    btn.addEventListener("click", () => pick(parseInt(btn.dataset.i, 10)));
  });
}

function pick(i) {
  if (answered) return;
  answered = true;
  const q = QUESTIONS[currentQ];
  const opts = quizEl.querySelectorAll(".q-opt");
  opts.forEach((o) => (o.disabled = true));
  const chosen = opts[i];
  const correctEl = opts[q.answer];
  if (i === q.answer) {
    chosen.classList.add("correct");
    score++;
  } else {
    chosen.classList.add("wrong");
    correctEl.classList.add("correct");
  }
  setTimeout(() => {
    currentQ++;
    if (currentQ >= QUESTIONS.length) showResult();
    else renderQuestion();
  }, 900);
}

function showResult() {
  quizEl.dataset.state = "result";
  const rank = RANKS.find((r) => score >= r.min && score <= r.max) || RANKS[0];
  quizEl.innerHTML = `
    <div class="q-result">
      <p class="score">${score} з ${QUESTIONS.length}</p>
      <h3 class="rank-reveal">${rank.title}</h3>
      <p class="rank-body">${rank.body}</p>
      <button class="btn ghost" id="retry-quiz" type="button">Скласти іспит ще раз</button>
    </div>
  `;
  document.getElementById("retry-quiz")?.addEventListener("click", () => {
    quizEl.dataset.state = "intro";
    quizEl.innerHTML = `
      <div class="quiz-intro">
        <button id="start-quiz" class="btn">Почати іспит</button>
      </div>
    `;
    document.getElementById("start-quiz")?.addEventListener("click", startQuiz);
  });
}

// ---------- cake candles + BOOM trigger ----------
let boomFired = false;
function checkAllCandlesOut() {
  if (boomFired) return;
  const candles = document.querySelectorAll(".candle");
  const out = document.querySelectorAll(".candle.out");
  if (candles.length > 0 && out.length >= candles.length) {
    boomFired = true;
    setTimeout(triggerBOOM, 350);
  }
}
document.querySelectorAll(".candle").forEach((c) => {
  c.addEventListener("click", () => {
    c.classList.add("out");
    setTimeout(checkAllCandlesOut, 250);
  });
});

// ---------- BOOM + Mountain reveal ----------
function playBoomSound() {
  if (!MUSIC.ctx) {
    MUSIC.ctx = new (window.AudioContext || window.webkitAudioContext)();
    MUSIC.master = MUSIC.ctx.createGain();
    MUSIC.master.gain.value = 0.5;
    MUSIC.master.connect(MUSIC.ctx.destination);
  }
  const ctx = MUSIC.ctx;
  const t = ctx.currentTime;
  // sub kick
  const kick = ctx.createOscillator();
  kick.type = "sine";
  kick.frequency.setValueAtTime(140, t);
  kick.frequency.exponentialRampToValueAtTime(28, t + 0.9);
  const kg = ctx.createGain();
  kg.gain.setValueAtTime(0.95, t);
  kg.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
  kick.connect(kg).connect(ctx.destination);
  kick.start(t); kick.stop(t + 1.1);

  // body boom (lower sine)
  const body = ctx.createOscillator();
  body.type = "sine";
  body.frequency.setValueAtTime(60, t);
  body.frequency.exponentialRampToValueAtTime(20, t + 1.4);
  const bg = ctx.createGain();
  bg.gain.setValueAtTime(0.6, t);
  bg.gain.exponentialRampToValueAtTime(0.001, t + 1.5);
  body.connect(bg).connect(ctx.destination);
  body.start(t); body.stop(t + 1.5);

  // noise explosion
  const sr = ctx.sampleRate;
  const noise = ctx.createBufferSource();
  const buf = ctx.createBuffer(1, sr * 1.2, sr);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) {
    d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sr * 0.35));
  }
  noise.buffer = buf;
  const nf = ctx.createBiquadFilter();
  nf.type = "lowpass";
  nf.frequency.setValueAtTime(1400, t);
  nf.frequency.exponentialRampToValueAtTime(200, t + 0.8);
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.55, t);
  ng.gain.exponentialRampToValueAtTime(0.001, t + 1.0);
  noise.connect(nf).connect(ng).connect(ctx.destination);
  noise.start(t); noise.stop(t + 1.0);
}

function triggerBOOM() {
  const flash = document.querySelector(".boom-flash");
  const reveal = document.querySelector(".mountain-reveal");
  if (!flash || !reveal) return;

  playBoomSound();
  flash.classList.remove("on");
  // force reflow to restart animation
  void flash.offsetWidth;
  flash.classList.add("on");
  document.body.classList.remove("shake");
  void document.body.offsetWidth;
  document.body.classList.add("shake");

  setTimeout(() => {
    document.body.classList.remove("shake");
    reveal.classList.add("on");
  }, 450);

  setTimeout(() => flash.classList.remove("on"), 1000);
}

document.getElementById("mt-close")?.addEventListener("click", () => {
  document.querySelector(".mountain-reveal")?.classList.remove("on");
});

// ---------- Happy Birthday via Web Audio ----------
const HB_NOTES = [
  // Happy birthday to you (1)
  ["G4", 0.5], ["G4", 0.5], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
  // Happy birthday to you (2)
  ["G4", 0.5], ["G4", 0.5], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
  // Happy birthday dear Anton
  ["G4", 0.5], ["G4", 0.5], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 2],
  // Happy birthday to you (final)
  ["F5", 0.5], ["F5", 0.5], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 2.5],
];

const FREQ = {
  G4: 392.00, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25,
  F5: 698.46, G5: 783.99,
};

let hbPlaying = false;
document.getElementById("sing-hb")?.addEventListener("click", () => {
  if (hbPlaying) return;
  hbPlaying = true;
  playHB().then(() => {
    hbPlaying = false;
    // tailed-beast bomb forms and detonates
    bijuBomb();
    setTimeout(() => {
      burstConfetti();
      document.querySelectorAll(".candle:not(.out)").forEach((c) => c.classList.add("out"));
      startPetals();
      setTimeout(checkAllCandlesOut, 400);
    }, 2800);
  });
});

async function playHB() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const beat = 0.4; // seconds per unit (tempo)
  let t = ctx.currentTime + 0.1;
  HB_NOTES.forEach(([note, beats]) => {
    const dur = beats * beat;
    playNote(ctx, FREQ[note], t, dur * 0.9);
    t += dur;
  });
  // wait until finished
  const total = HB_NOTES.reduce((acc, [, b]) => acc + b * beat, 0);
  await new Promise((r) => setTimeout(r, (total + 0.3) * 1000));
  ctx.close();
}

function playNote(ctx, freq, startAt, duration) {
  // main voice
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.value = freq;
  // soft vibrato
  const vib = ctx.createOscillator();
  vib.frequency.value = 5;
  const vibGain = ctx.createGain();
  vibGain.gain.value = 2.5;
  vib.connect(vibGain).connect(osc.frequency);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, startAt);
  gain.gain.linearRampToValueAtTime(0.22, startAt + 0.04);
  gain.gain.linearRampToValueAtTime(0.18, startAt + duration * 0.6);
  gain.gain.linearRampToValueAtTime(0, startAt + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(startAt);
  osc.stop(startAt + duration + 0.05);
  vib.start(startAt);
  vib.stop(startAt + duration + 0.05);

  // soft harmony one octave below
  const osc2 = ctx.createOscillator();
  osc2.type = "sine";
  osc2.frequency.value = freq / 2;
  const g2 = ctx.createGain();
  g2.gain.setValueAtTime(0, startAt);
  g2.gain.linearRampToValueAtTime(0.08, startAt + 0.05);
  g2.gain.linearRampToValueAtTime(0, startAt + duration);
  osc2.connect(g2).connect(ctx.destination);
  osc2.start(startAt);
  osc2.stop(startAt + duration + 0.05);
}

// ---------- confetti burst ----------
function burstConfetti() {
  const colors = ["#e8641a", "#f3d34a", "#005bbb", "#ffd500", "#b3261e", "#3e8a3e"];
  const host = document.createElement("div");
  host.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;";
  document.body.appendChild(host);
  for (let i = 0; i < 120; i++) {
    const p = document.createElement("span");
    const size = 6 + Math.random() * 8;
    p.style.cssText = `
      position:absolute;
      left:${50 + (Math.random() - 0.5) * 20}vw;
      top:${60 + (Math.random() - 0.5) * 10}vh;
      width:${size}px;height:${size * 0.4}px;
      background:${colors[i % colors.length]};
      transform:rotate(${Math.random() * 360}deg);
      opacity:0.9;
      border-radius:2px;
      transition:transform 2.5s cubic-bezier(0.1,0.6,0.2,1), opacity 2.5s ease, top 2.5s cubic-bezier(0.1,0.6,0.2,1);
    `;
    host.appendChild(p);
    requestAnimationFrame(() => {
      p.style.top = 100 + Math.random() * 30 + "vh";
      p.style.left = 50 + (Math.random() - 0.5) * 140 + "vw";
      p.style.transform = `rotate(${Math.random() * 1440}deg)`;
      p.style.opacity = "0";
    });
  }
  setTimeout(() => host.remove(), 3200);
}

// ---------- petals (finale) ----------
function startPetals() {
  const host = document.querySelector(".petals");
  if (!host || host.dataset.on === "1") return;
  host.dataset.on = "1";
  host.classList.add("on");
  for (let i = 0; i < 30; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = 10 + Math.random() * 10 + "s";
    p.style.animationDelay = -Math.random() * 10 + "s";
    p.style.transform = `scale(${0.6 + Math.random() * 0.8})`;
    host.appendChild(p);
  }
}
