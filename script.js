/* ============================================================
   Our Little Universe — interactions
   ------------------------------------------------------------
   Everything you may want to personalize lives in CONFIG below.
   The only things you *need* to change are:
     1. relationshipStartDate   (⚠️ placeholder)
     2. quiz questions          (⚠️ placeholder)
   ============================================================ */

"use strict";

const CONFIG = {
  /* The day our story started: July 2.
     Format: "YYYY-MM-DDTHH:MM:SS" (local time). Add a time here if you
     want the counter to start at a specific hour, e.g. "2026-07-02T19:00:00". */
  relationshipStartDate: "2026-07-02T00:00:00",

  /* Our song. Drop the audio file at assets/our-song.mp3 and it plays right
     in the page. If that file is missing, the player falls back to YouTube. */
  music: {
    src: "assets/our-song.mp3",
    youtubeId: "ByfFurjQDb0",
    title: "You Are The Reason",
    artist: "Calum Scott & Leona Lewis",
  },

  /* The surprise behind the gift box.
     media: "" for message only, or e.g. "assets/us.jpg" / "assets/us.mp4". */
  surprise: {
    message:
      "You are my favourite place to be.\n\nThank you for these six months of laughter, " +
      "late-night talks and tiny everyday moments that somehow became my whole world.\n\n" +
      "Here's to a hundred more monthsaries with you, My Love. 💜",
    media: "",
  },

  /* The Open When… cards. Add or remove as many as you like. */
  openWhen: [
    {
      emoji: "🌧️",
      title: "Open when you're sad",
      image: "assets/sad.gif",
      imageAlt: "A soft little comfort, just for you",
      message:
        "Hey, it's okay to feel heavy today.\n\n" +
        "You don't have to fix anything or explain it. Just breathe, and remember that " +
        "I'm only a message away — even if all you need is someone to sit in the quiet with you.\n\n" +
        "I'm proud of you for getting through today. 💜",
    },
    {
      emoji: "🌙",
      title: "Open when you miss me",
      message:
        "Close your eyes for a second. Somewhere, I'm thinking about you too — probably " +
        "at the exact moment you opened this.\n\n" +
        "Distance is only space. It doesn't change how much of my day belongs to you.\n\n" +
        "Call me. I'll pick up. 💌",
    },
    {
      emoji: "🫂",
      title: "Open when you need a hug",
      image: "assets/hug.gif",
      imageAlt: "A great big hug, just for you",
      message:
        "Consider this a very long, very warm hug.\n\n" +
        "Arms around you, chin on your shoulder, no rush to let go. You are safe here, " +
        "and you are so, so loved.\n\n" +
        "Now wrap yourself in your softest blanket — that's me, in blanket form. 🤍",
    },
    {
      emoji: "💗",
      title: "Open when you need a reminder that you're loved",
      message:
        "You are loved on your loud days and your quiet days.\n\n" +
        "On the days you feel like sunshine and the days you feel like a storm. " +
        "Nothing about you has to be earned or performed for me to stay.\n\n" +
        "I choose you. Today, tomorrow, and all the ordinary days in between. 💜",
    },
  ],

  /* Our quiz. `answer` is the zero-based index of the correct option. */
  quiz: [
    {
      question: "Where did we first meet?",
      options: ["ML / Mobile Legends", "At school", "Through friends", "Online"],
      answer: 0,
      explanation: "In Mobile Legends — one match, and my whole life changed.",
    },
    {
      question: "What was our first date?",
      options: ["A home date", "A movie night", "Coffee and a long walk", "Dinner out"],
      answer: 0,
      explanation: "A home date — just us, no rush, nowhere else I'd rather be.",
    },
    {
      question: "What color was my shirt when I first came to your house?",
      options: ["Blue", "Red", "Black", "White"],
      // Correct answer: blue.
      answer: 0,
      explanation: "The shirt I wore the very first time I stood at your door.",
    },
    {
      question: "What's my favourite thing about you?",
      options: ["Your laugh", "Your kindness", "Your eyes", "All of it (obviously)"],
      answer: 3,
      explanation: "Trick question. It's all of it.",
    },
    {
      question: "How long have we been together?",
      options: ["3 months", "6 months", "1 year", "Forever, technically"],
      answer: 1,
      explanation: "Six months of us — and counting. 💜",
    },
  ],
};

/* ============================================================
   Small helpers
   ============================================================ */

const $ = (selector, root = document) => root.querySelector(selector);

const pad = (value) => String(value).padStart(2, "0");

function loadBestScore() {
  try {
    const stored = Number(localStorage.getItem("olu.bestScore"));
    return Number.isFinite(stored) && stored > 0 ? stored : 0;
  } catch (error) {
    return 0;
  }
}

function saveBestScore(score) {
  try {
    localStorage.setItem("olu.bestScore", String(score));
  } catch (error) {
    /* localStorage unavailable — best score just isn't remembered. */
  }
}

/* ============================================================
   Floating hearts & stars
   ============================================================ */

function buildSky() {
  const sky = $("#sky");
  if (!sky) return;

  const glyphs = ["♥", "✦", "♡", "✧", "♥"];
  const count = window.matchMedia("(max-width: 640px)").matches ? 12 : 22;

  for (let i = 0; i < count; i += 1) {
    const item = document.createElement("span");
    item.className = "sky-item" + (Math.random() > 0.55 ? " is-star" : "");
    item.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    item.style.left = `${Math.random() * 100}%`;
    item.style.fontSize = `${10 + Math.random() * 16}px`;
    item.style.animationDuration = `${12 + Math.random() * 14}s`;
    item.style.animationDelay = `${-Math.random() * 20}s`;
    item.style.setProperty("--drift", `${Math.random() * 90 - 45}px`);
    sky.appendChild(item);
  }
}

/* ============================================================
   Open When… cards + modal
   ============================================================ */

let lastFocusedElement = null;

function openNote(item, trigger) {
  const modal = $("#note-modal");
  if (!modal) return;

  lastFocusedElement = trigger || document.activeElement;
  $("#note-emoji").textContent = item.emoji || "💌";
  $("#note-title").textContent = item.title;
  $("#note-body").textContent = item.message;

  const media = $("#note-media");
  media.textContent = "";
  if (item.image) {
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.imageAlt || "";
    image.decoding = "async";
    media.appendChild(image);
    media.hidden = false;
  } else {
    media.hidden = true;
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  $("#note-close").focus();
}

function closeNote() {
  const modal = $("#note-modal");
  if (!modal || modal.hidden) return;

  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function initOpenWhen() {
  const wrap = $("#open-when-cards");
  if (!wrap) return;

  CONFIG.openWhen.forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "note-card";

    const emoji = document.createElement("span");
    emoji.className = "note-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = item.emoji || "💌";

    const title = document.createElement("span");
    title.className = "note-title";
    title.textContent = item.title;

    const hint = document.createElement("span");
    hint.className = "note-hint";
    hint.textContent = "tap to open";

    card.append(emoji, title, hint);
    card.addEventListener("click", () => openNote(item, card));
    wrap.appendChild(card);
  });

  const modal = $("#note-modal");
  if (!modal) return;

  $("#note-close").addEventListener("click", closeNote);
  modal.addEventListener("click", (event) => {
    if (event.target instanceof HTMLElement && event.target.hasAttribute("data-close")) {
      closeNote();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNote();
  });
}

/* ============================================================
   Relationship quiz
   ============================================================ */

const quizState = {
  index: 0,
  score: 0,
  answered: false,
};

function quizElements() {
  return {
    body: $("#quiz-body"),
    result: $("#quiz-result"),
    progress: $("#quiz-progress"),
    score: $("#quiz-score"),
    question: $("#quiz-question"),
    options: $("#quiz-options"),
    feedback: $("#quiz-feedback"),
    next: $("#quiz-next"),
  };
}

function startQuiz() {
  quizState.index = 0;
  quizState.score = 0;
  quizState.answered = false;

  const el = quizElements();
  el.body.hidden = false;
  el.result.hidden = true;
  renderQuestion();
}

function renderQuestion() {
  const el = quizElements();
  const total = CONFIG.quiz.length;
  const current = CONFIG.quiz[quizState.index];

  if (!current) {
    showQuizResult();
    return;
  }

  quizState.answered = false;
  el.progress.textContent = `Question ${quizState.index + 1} of ${total}`;
  el.score.textContent = `Score ${quizState.score}`;
  el.question.textContent = current.question;
  el.feedback.textContent = "";
  el.next.hidden = true;
  el.options.textContent = "";

  current.options.forEach((optionText, index) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "option";
    option.textContent = optionText;
    option.addEventListener("click", () => answerQuestion(index));
    el.options.appendChild(option);
  });
}

function answerQuestion(choice) {
  if (quizState.answered) return;
  quizState.answered = true;

  const el = quizElements();
  const current = CONFIG.quiz[quizState.index];
  const isCorrect = choice === current.answer;

  if (isCorrect) quizState.score += 1;

  const buttons = el.options.querySelectorAll(".option");
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === current.answer) button.classList.add("is-correct");
    else if (index === choice) button.classList.add("is-wrong");
  });

  const prefix = isCorrect ? "Correct! " : "Not quite — ";
  el.feedback.textContent = prefix + (current.explanation || "");
  el.score.textContent = `Score ${quizState.score}`;

  el.next.hidden = false;
  el.next.textContent = quizState.index === CONFIG.quiz.length - 1 ? "See result" : "Next";
  el.next.focus();
}

function goToNextQuestion() {
  if (!quizState.answered) return;

  quizState.index += 1;
  if (quizState.index >= CONFIG.quiz.length) showQuizResult();
  else renderQuestion();
}

function showQuizResult() {
  const el = quizElements();
  const total = CONFIG.quiz.length;
  const score = quizState.score;
  const ratio = total > 0 ? score / total : 0;

  el.body.hidden = true;
  el.result.hidden = false;
  el.score.textContent = "";
  $("#quiz-final-score").textContent = `${score} / ${total}`;

  let message;
  if (ratio === 1) message = "Perfect score! You remember every little piece of us. 💜";
  else if (ratio >= 0.6) message = "So close to perfect — you know our story by heart.";
  else message = "Every memory is still there, waiting to be made again. Want to try once more?";
  $("#quiz-result-message").textContent = message;

  const previousBest = loadBestScore();
  if (score > previousBest) {
    saveBestScore(score);
    $("#quiz-best").textContent = "New best score! ✨";
  } else if (previousBest > 0) {
    $("#quiz-best").textContent = `Best so far: ${previousBest} / ${total}`;
  } else {
    $("#quiz-best").textContent = "";
  }
}

function initQuiz() {
  if (!CONFIG.quiz.length) {
    $("#quiz-body").hidden = true;
    $("#quiz-result").hidden = false;
    $("#quiz-final-score").textContent = "—";
    $("#quiz-result-message").textContent =
      "Add questions to CONFIG.quiz in script.js to play.";
    return;
  }

  $("#quiz-next").addEventListener("click", goToNextQuestion);
  $("#quiz-restart").addEventListener("click", startQuiz);
  startQuiz();
}

/* ============================================================
   Surprise gift
   ============================================================ */

function initGift() {
  const box = $("#gift-box");
  const reveal = $("#gift-reveal");
  if (!box || !reveal) return;

  $("#gift-message").textContent = CONFIG.surprise.message;

  box.addEventListener("click", () => {
    if (box.classList.contains("open")) return;

    box.classList.add("open");
    box.setAttribute("aria-expanded", "true");
    reveal.hidden = false;

    const mediaPath = CONFIG.surprise.media;
    if (mediaPath) {
      const container = $("#gift-media");
      const isVideo = /\.(mp4|webm|ogv)$/i.test(mediaPath);

      const media = document.createElement(isVideo ? "video" : "img");
      if (isVideo) {
        media.controls = true;
        media.playsInline = true;
      } else {
        media.alt = "A photo of us";
      }

      media.addEventListener("error", () => {
        container.textContent = "";
        const note = document.createElement("p");
        note.className = "section-lead";
        note.textContent = `Couldn't load "${mediaPath}" — check the path in script.js.`;
        container.appendChild(note);
      });

      media.src = mediaPath;
      container.appendChild(media);
    }
  });
}

/* ============================================================
   Love counter
   ============================================================ */

function initCounter() {
  const note = $("#counter-note");
  const start = new Date(CONFIG.relationshipStartDate);

  if (Number.isNaN(start.getTime())) {
    if (note) {
      note.textContent =
        '⚠️ The date in CONFIG.relationshipStartDate (script.js) is not valid. Use "YYYY-MM-DDTHH:MM:SS".';
      note.classList.add("is-warning");
    }
    return;
  }

  if (note) {
    const readable = start.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const time = start.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
    note.textContent = `Counting since ${readable} at ${time}.`;
  }

  const daysEl = $("#count-days");
  const hoursEl = $("#count-hours");
  const minutesEl = $("#count-minutes");
  const secondsEl = $("#count-seconds");

  const update = () => {
    const diff = Date.now() - start.getTime();

    if (diff < 0) {
      daysEl.textContent = "0";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      if (note) {
        note.textContent = "Our countdown starts soon. 💜";
        note.classList.remove("is-warning");
      }
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = String(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  };

  update();
  setInterval(update, 1000);
}

/* ============================================================
   Catch My Hearts mini-game
   ============================================================ */

function initGame() {
  const canvas = $("#game-canvas");
  const panel = document.querySelector(".game-panel");
  const overlay = $("#game-overlay");
  const message = $("#game-message");
  const letter = $("#game-letter");
  const startButton = $("#game-start");
  const scoreLabel = $("#game-score");
  const timeLabel = $("#game-time");
  if (!canvas || !overlay || !startButton) return;

  const ctx = canvas.getContext("2d");
  const ROUND_SECONDS = 30;

  const game = {
    running: false,
    score: 0,
    timeLeft: ROUND_SECONDS,
    hearts: [],
    spawnTimer: 0,
    lastFrame: 0,
    rafId: 0,
    width: 0,
    height: 0,
  };

  const palette = [
    ["#f472b6", "#fbcfe8"],
    ["#a78bfa", "#ddd6fe"],
    ["#5eead4", "#ccfbf1"],
    ["#e879f9", "#f5d0fe"],
  ];

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    game.width = rect.width;
    game.height = rect.height;
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function spawnHeart(initial) {
    const colors = palette[Math.floor(Math.random() * palette.length)];
    const size = 24 + Math.random() * 16;
    game.hearts.push({
      x: size + Math.random() * Math.max(1, game.width - size * 2),
      y: initial ? Math.random() * game.height * 0.7 : -size * 2,
      size,
      speed: 45 + Math.random() * 55,
      swing: 12 + Math.random() * 26,
      phase: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.6,
      angle: (Math.random() - 0.5) * 0.4,
      fill: colors[0],
      glow: colors[1],
    });
  }

  function drawHeart(x, y, size, angle, fill, glow, alpha = 1) {
    const scale = size / 18;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;

    const gradient = ctx.createLinearGradient(-10, -12, 10, 8);
    gradient.addColorStop(0, glow);
    gradient.addColorStop(1, fill);

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-11, -2, -7, -12, 0, -6);
    ctx.bezierCurveTo(7, -12, 11, -2, 0, 6);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawBackground() {
    ctx.clearRect(0, 0, game.width, game.height);

    const gradient = ctx.createLinearGradient(0, 0, game.width * 0.5, game.height);
    gradient.addColorStop(0, "#241041");
    gradient.addColorStop(0.55, "#1b0d33");
    gradient.addColorStop(1, "#2a0f3c");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, game.width, game.height);

    // soft aurora wash so the glass panel still glows inside
    const glowLeft = ctx.createRadialGradient(0, 0, 0, 0, 0, game.width * 0.7);
    glowLeft.addColorStop(0, "rgba(124, 58, 237, 0.35)");
    glowLeft.addColorStop(1, "rgba(124, 58, 237, 0)");
    ctx.fillStyle = glowLeft;
    ctx.fillRect(0, 0, game.width, game.height);

    const glowRight = ctx.createRadialGradient(
      game.width,
      game.height * 0.25,
      0,
      game.width,
      game.height * 0.25,
      game.width * 0.6
    );
    glowRight.addColorStop(0, "rgba(219, 39, 119, 0.28)");
    glowRight.addColorStop(1, "rgba(219, 39, 119, 0)");
    ctx.fillStyle = glowRight;
    ctx.fillRect(0, 0, game.width, game.height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
    for (let i = 0; i < 30; i += 1) {
      const x = ((i * 137) % 101) / 100 * game.width;
      const y = ((i * 61) % 97) / 100 * game.height;
      ctx.beginPath();
      ctx.arc(x, y, i % 5 === 0 ? 1.9 : 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function updateHud() {
    scoreLabel.textContent = `${game.score} pts`;
    timeLabel.textContent = `${Math.ceil(game.timeLeft)}s`;
  }

  function frame(timestamp) {
    if (!game.running) return;

    if (!game.lastFrame) game.lastFrame = timestamp;
    const delta = Math.min((timestamp - game.lastFrame) / 1000, 0.05);
    game.lastFrame = timestamp;

    game.timeLeft -= delta;
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      updateHud();
      endGame();
      return;
    }

    game.spawnTimer -= delta;
    if (game.spawnTimer <= 0) {
      spawnHeart(false);
      game.spawnTimer = Math.max(0.28, 0.75 - (ROUND_SECONDS - game.timeLeft) * 0.012);
    }

    drawBackground();

    const seconds = timestamp / 1000;
    game.hearts = game.hearts.filter((heart) => {
      heart.y += heart.speed * delta;
      const drawX = heart.x + Math.sin(seconds * 1.6 + heart.phase) * heart.swing;
      heart.angle += heart.spin * delta;
      const alpha = Math.min(1, Math.max(0, (game.height - heart.y) / 90));
      drawHeart(drawX, heart.y, heart.size, heart.angle, heart.fill, heart.glow, alpha);
      return heart.y < game.height + heart.size * 2;
    });

    updateHud();
    game.rafId = requestAnimationFrame(frame);
  }

  function startGame() {
    resizeCanvas();
    game.running = true;
    game.score = 0;
    game.timeLeft = ROUND_SECONDS;
    game.hearts = [];
    game.spawnTimer = 0;
    game.lastFrame = 0;

    for (let i = 0; i < 5; i += 1) spawnHeart(true);
    updateHud();

    if (letter) letter.hidden = true;
    overlay.classList.remove("is-end");
    if (panel) panel.classList.remove("is-ended");
    overlay.scrollTop = 0;
    overlay.hidden = true;
    game.rafId = requestAnimationFrame(frame);
  }

  function endGame() {
    game.running = false;
    cancelAnimationFrame(game.rafId);
    game.hearts = [];
    drawBackground();

    message.textContent =
      game.score === 0
        ? "No hearts this time — they still love you, I promise."
        : `You caught ${game.score} ${game.score === 1 ? "heart" : "hearts"}! 💜`;
    startButton.textContent = "Play again";

    // The monthsary letter appears with the round result and scrolls inside the panel.
    if (letter) {
      letter.hidden = false;
      overlay.classList.add("is-end");
    }
    if (panel) panel.classList.add("is-ended");

    overlay.hidden = false;
    overlay.scrollTop = 0;

    if (letter) {
      letter.focus({ preventScroll: true });
    } else {
      startButton.focus();
    }
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (!game.running) return;
    event.preventDefault();

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const seconds = performance.now() / 1000;

    for (let i = game.hearts.length - 1; i >= 0; i -= 1) {
      const heart = game.hearts[i];
      const drawX = heart.x + Math.sin(seconds * 1.6 + heart.phase) * heart.swing;
      const dx = x - drawX;
      const dy = y - heart.y;
      if (Math.hypot(dx, dy) < heart.size * 0.72) {
        game.hearts.splice(i, 1);
        game.score += 1;
        updateHud();
        break;
      }
    }
  });

  startButton.addEventListener("click", startGame);

  window.addEventListener("resize", () => {
    if (!game.running) resizeCanvas();
  });

  // Only the song autoplays: the round always waits for her tap, including
  // when the browser restores the page from its back/forward cache.
  const resetToIdle = () => {
    game.running = false;
    cancelAnimationFrame(game.rafId);
    game.hearts = [];
    game.score = 0;
    game.timeLeft = ROUND_SECONDS;
    game.lastFrame = 0;
    updateHud();
    drawBackground();
    overlay.hidden = false;
    overlay.classList.remove("is-end");
    message.textContent = "Ready when you are.";
    if (panel) panel.classList.remove("is-ended");
    if (letter) letter.hidden = true;
    startButton.textContent = "Start game";
  };

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) resetToIdle();
  });

  resetToIdle();
}

/* ============================================================
   Music player
   ============================================================ */

function initMusic() {
  const button = $("#music-toggle");
  const label = $("#music-toggle-label");
  const status = $("#music-status");
  const title = $("#music-title");
  const audio = $("#song");
  if (!button || !label || !status || !title) return;

  const videoId = CONFIG.music.youtubeId;
  const idleStatus = CONFIG.music.artist;
  title.textContent = CONFIG.music.title;
  title.title = `${CONFIG.music.title} · ${CONFIG.music.artist}`;
  status.textContent = idleStatus;

  const missingMessage = "No song file yet — add assets/our-song.mp3 to hear it here.";
  const fileErrorMessage = "Our song file couldn't load — check assets/our-song.mp3.";

  let mode = null; // "file" or "youtube"
  let busy = false;
  let player = null;
  let ready = false;
  let pendingPlay = false;
  let unavailable = false;

  // Prefer the local audio file: it plays in the page with no YouTube involved.
  const detectSource = async () => {
    if (CONFIG.music.src && audio) {
      try {
        const response = await fetch(CONFIG.music.src, { method: "HEAD", cache: "no-store" });
        if (response.ok) return "file";
      } catch (error) {
        /* missing file or offline — fall through to YouTube */
      }
    }
    return CONFIG.music.youtubeId ? "youtube" : null;
  };

  if (audio) {
    audio.addEventListener("play", () => setPlaying(true));
    audio.addEventListener("pause", () => {
      if (!unavailable) setPlaying(false);
    });
    audio.addEventListener("error", () => {
      if (mode !== "file") return;
      unavailable = true;
      label.textContent = "Play";
      button.setAttribute("aria-pressed", "false");
      status.textContent = fileErrorMessage;
    });
  }

  const setPlaying = (isPlaying) => {
    label.textContent = isPlaying ? "Pause" : "Play";
    button.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    status.textContent = isPlaying ? "Now playing… ♪" : idleStatus;
  };

  const setUnavailable = () => {
    unavailable = true;
    label.textContent = "Play";
    button.setAttribute("aria-pressed", "false");
    status.textContent = "This song can't play here — open it on YouTube instead.";
  };

  // Load YouTube's iframe API only when the song is first requested.
  const loadApi = () =>
    new Promise((resolve, reject) => {
      if (window.YT && typeof window.YT.Player === "function") {
        resolve();
        return;
      }

      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof previous === "function") previous();
        resolve();
      };

      if (document.querySelector("script[data-youtube-api]")) return;

      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.dataset.youtubeApi = "true";
      script.addEventListener("error", () => reject(new Error("YouTube API unavailable")));
      document.head.appendChild(script);
    });

  const createPlayer = () => {
    player = new window.YT.Player("yt-player", {
      videoId,
      playerVars: {
        autoplay: 0,
        controls: 0,
        origin: window.location.origin,
        disablekb: 1,
        loop: 1,
        playlist: videoId,
        modestbranding: 1,
        playsinline: 1,
        rel: 0,
      },
      events: {
        onReady: () => {
          ready = true;
          if (pendingPlay) {
            pendingPlay = false;
            player.playVideo();
          }
        },
        onStateChange: (event) => {
          const state = event.data;
          if (state === window.YT.PlayerState.PLAYING) setPlaying(true);
          else if (state === window.YT.PlayerState.PAUSED) setPlaying(false);
          else if (state === window.YT.PlayerState.ENDED) setPlaying(false);
        },
        // 101 / 150 mean embedding is blocked — point people to YouTube.
        onError: setUnavailable,
      },
    });
  };

  const startYoutube = async () => {
    if (!ready) {
      pendingPlay = true;
      status.textContent = "Loading our song…";
      try {
        await loadApi();
        if (!player) createPlayer();
      } catch (error) {
        setUnavailable();
      }
      return;
    }

    if (player.getPlayerState() === window.YT.PlayerState.PLAYING) player.pauseVideo();
    else player.playVideo();
  };

  button.addEventListener("click", async () => {
    if (busy) return;
    if (Date.now() - justUnlockedAt < 600) return; // that same click turned the sound on

    if (mode === "file") {
      if (!audio) return;
      if (!audio.paused) {
        audio.pause();
        return;
      }
      try {
        await audio.play();
      } catch (error) {
        status.textContent = fileErrorMessage;
      }
      return;
    }

    if (mode === "youtube") {
      if (!unavailable) startYoutube();
      return;
    }

    busy = true;
    status.textContent = "Loading our song…";
    mode = await detectSource();
    busy = false;

    if (mode === "file" && audio) {
      audio.src = CONFIG.music.src;
      audio.volume = 0.6;
      try {
        await audio.play();
      } catch (error) {
        status.textContent = fileErrorMessage;
      }
      return;
    }

    if (mode === "youtube") {
      startYoutube();
      return;
    }

    status.textContent = missingMessage;
  });

  /* Try to start the song the moment the page opens. Browsers only allow
     autoplay with sound after a real visit to the site, so when that is
     blocked we start muted and turn the volume up on the first tap, scroll
     or key press anywhere on the page. */
  let awaitingUnmute = false;
  let justUnlockedAt = 0;
  const gestures = ["pointerdown", "keydown", "touchstart", "wheel", "scroll"];

  const unlockAudio = () => {
    if (!awaitingUnmute) return;
    awaitingUnmute = false;
    justUnlockedAt = Date.now();
    audio.muted = false;
    audio.volume = 0.6;
    status.textContent = "Now playing… ♪";
    gestures.forEach((type) => window.removeEventListener(type, unlockAudio, true));
  };

  const waitForGesture = () => {
    awaitingUnmute = true;
    status.textContent = "Tap anywhere to turn the music up ♪";
    gestures.forEach((type) =>
      window.addEventListener(type, unlockAudio, { capture: true, passive: true })
    );
  };

  const autoplay = async () => {
    if (!audio || !CONFIG.music.src) return;

    audio.src = CONFIG.music.src;
    audio.volume = 0.6;

    try {
      await audio.play();
      mode = "file";
      return;
    } catch (error) {
      /* blocked by the browser — fall back to a muted start */
    }

    try {
      audio.muted = true;
      await audio.play();
      mode = "file";
      waitForGesture();
    } catch (error) {
      audio.muted = false;
    }
  };

  autoplay();
}

/* ============================================================
   Glass UI motion: cursor spotlight, card glow, reveal, nav spy
   ============================================================ */

function initPointerGlow() {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduceMotion.matches) return;

  let queued = false;
  let pointerX = 0;
  let pointerY = 0;

  window.addEventListener(
    "pointermove",
    (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (queued) return;
      queued = true;

      requestAnimationFrame(() => {
        queued = false;
        root.style.setProperty("--mx", `${pointerX}px`);
        root.style.setProperty("--my", `${pointerY}px`);
      });
    },
    { passive: true }
  );

  // Cards pick up a glow that follows the pointer across each one.
  document.querySelectorAll(".note-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--gx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--gy", `${event.clientY - rect.top}px`);
    });
  });
}

function initReveal() {
  const sections = document.querySelectorAll(".section");
  if (!sections.length) return;

  if (!("IntersectionObserver" in window)) return;

  sections.forEach((section) => section.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

function initNavSpy() {
  const links = Array.from(document.querySelectorAll(".nav a"));
  if (!links.length || !("IntersectionObserver" in window)) return;

  const map = new Map();
  links.forEach((link) => {
    const id = link.getAttribute("href");
    const target = id ? document.querySelector(id) : null;
    if (target) map.set(target, link);
  });

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = map.get(entry.target);
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach((item) => item.classList.remove("is-active"));
          link.classList.add("is-active");
        }
      });
    },
    { threshold: 0.25, rootMargin: "-10% 0px -55% 0px" }
  );

  map.forEach((link, target) => spy.observe(target));
}

/* ============================================================
   Boot
   ============================================================ */

buildSky();
initOpenWhen();
initQuiz();
initGift();
initCounter();
initGame();
initMusic();
initPointerGlow();
initReveal();
initNavSpy();
