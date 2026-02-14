// © Zero - Código libre no comercial

document.addEventListener("DOMContentLoaded", () => {
  const svg = document.querySelector("#tree-container svg");
  if (!svg) return;

  const allPaths = Array.from(svg.querySelectorAll("path"));
  allPaths.forEach(path => {
    const length = path.getTotalLength();
    path.style.stroke = "#222";
    path.style.strokeWidth = "2.5";
    path.style.fillOpacity = "0";
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
  });

  setTimeout(() => {
    allPaths.forEach((path, i) => {
      path.style.transition = `stroke-dashoffset 1.2s ease ${i * 0.08}s, fill-opacity 0.5s ${0.9 + i * 0.08}s`;
      path.style.strokeDashoffset = 0;
      setTimeout(() => { path.style.fillOpacity = "1"; }, 1200 + i * 80);
    });

    const totalDuration = 1200 + (allPaths.length - 1) * 80 + 500;
    setTimeout(() => {
      svg.classList.add("move-and-scale");
      setTimeout(() => {
        showDedicationText();
        startFloatingObjects();
        showCountdown();
        playBackgroundMusic();

        // Abrir la carta con la foto
        const envelope = document.getElementById("envelope");
        if (envelope) envelope.classList.add("open");
      }, 1200);
    }, totalDuration);
  }, 50);

  // Corazones rojos del árbol
  const heartPaths = allPaths.filter(el => {
    const style = el.getAttribute("style") || "";
    return style.includes("#FC6F58") || style.includes("#C1321F");
  });
  heartPaths.forEach(path => path.classList.add("animated-heart"));
});

// --- Texto con efecto máquina de escribir ---
function getURLParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function showDedicationText() {
  let text = getURLParam("text") || `Para mi niña \n\nEres la razón por la que cada día despierto con ilusión. Tu risa ilumina mis momentos más oscuros, tu abrazo me da paz, y tu mirada me recuerda que el verdadero hogar está en ti.\n\nGracias por ser mi compañera, mi fuerza y mi alegría. Contigo aprendí que el amor no es solo un sentimiento, sino un viaje hermoso que quiero recorrer a tu lado por siempre.\n\nTe amo más de lo que las palabras pueden expresar.`;

  text = decodeURIComponent(text).replace(/\\n/g, "\n");
  const container = document.getElementById("dedication-text");
  container.classList.add("typing");
  let i = 0;
  (function type() {
    if (i <= text.length) {
      container.textContent = text.slice(0, i++);
      setTimeout(type, text[i - 2] === "\n" ? 350 : 45);
    } else {
      setTimeout(showSignature, 600);
    }
  })();
}

function showSignature() {
  const dedication = document.getElementById("dedication-text");
  let signature = dedication.querySelector("#signature");
  if (!signature) {
    signature = document.createElement("div");
    signature.id = "signature";
    signature.className = "signature";
    dedication.appendChild(signature);
  }
  let firma = getURLParam("firma");
  signature.textContent = firma ? decodeURIComponent(firma) : "Con amor, Joel";
  signature.classList.add("visible");
}

// --- Pétalos flotantes ---
function startFloatingObjects() {
  const container = document.getElementById("floating-objects");
  let count = 0;

  function spawn() {
    let el = document.createElement("div");

    const colors = ["white", "red", "pink"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    el.className = "floating-petal " + randomColor;

    el.style.left = `${Math.random() * 90 + 2}%`;
    el.style.top = `${100 + Math.random() * 10}%`;
    container.appendChild(el);

    const duration = 5000 + Math.random() * 5000;
    const drift = (Math.random() - 0.5) * 80;
    const scale = 0.7 + Math.random() * 0.8;

    setTimeout(() => {
      el.style.transition = `transform ${duration}ms linear, opacity 1.2s`;
      el.style.transform = `translate(${drift}px, -110vh) scale(${scale}) rotate(${Math.random() * 360}deg)`;
      el.style.opacity = 0.2;
    }, 30);

    setTimeout(() => el.remove(), duration + 2000);

    if (count++ < 40) {
      setTimeout(spawn, 300 + Math.random() * 500);
    } else {
      setTimeout(spawn, 1200 + Math.random() * 1200);
    }
  }

  spawn();
}

// --- Contador ---
function showCountdown() {
  const container = document.getElementById("countdown");

  let startDate = new Date("2018-03-02T00:00:00");
  let eventDate = new Date("2026-03-02T00:00:00");

  function update() {
    const now = new Date();

    let diff = now - startDate;
    let totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    let totalHours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    let totalMinutes = Math.floor((diff / (1000 * 60)) % 60);
    let totalSeconds = Math.floor((diff / 1000) % 60);

    let eventDiff = eventDate - now;
    let eventDays = Math.max(0, Math.floor(eventDiff / (1000 * 60 * 60 * 24)));
    let eventHours = Math.max(0, Math.floor((eventDiff / (1000 * 60 * 60)) % 24));
    let eventMinutes = Math.max(0, Math.floor((eventDiff / (1000 * 60)) % 60));
    let eventSeconds = Math.max(0, Math.floor((eventDiff / 1000) % 60));

    container.innerHTML =
      `Llevamos juntos: <b>${totalDays} días</b><br>` +
      `(${totalHours}h ${totalMinutes}m ${totalSeconds}s)<br>` +
      `Próximo aniversario: <b>${eventDays}d ${eventHours}h ${eventMinutes}m ${eventSeconds}s</b>`;
    container.classList.add("visible");
  }

  update();
  setInterval(update, 1000);
}

// --- Música ---
function playBackgroundMusic() {
  const audio = document.getElementById("bg-music");
  if (!audio) return;

  let btn = document.getElementById("music-btn");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "music-btn";
    btn.textContent = "▶️ Música";
    btn.style.position = "fixed";
    btn.style.bottom = "18px";
    btn.style.right = "18px";
    btn.style.zIndex = 99;
    btn.style.background = "rgba(255,255,255,0.85)";
    btn.style.border = "none";
    btn.style.borderRadius = "24px";
    btn.style.padding = "10px 18px";
    btn.style.fontSize = "1.1em";
    btn.style.cursor = "pointer";
    document.body.appendChild(btn);
  }

  audio.volume = 0.7;
  audio.loop = true;

  btn.onclick = () => {
    if (audio.paused) {
      audio.play();
      btn.textContent = "🔊 Música";
    } else {
      audio.pause();
      btn.textContent = "🔈 Música";
    }
  };
}
