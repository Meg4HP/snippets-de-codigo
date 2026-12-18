/* ── LocalStorage ── */
function saveProgress(t)  { try { localStorage.setItem("videoplayer", String(t)); } catch(_){} }
function loadProgress()   { try { return parseFloat(localStorage.getItem("videoplayer")) || 0; } catch(_){ return 0; } }
function clearProgress()  { try { localStorage.removeItem("videoplayer"); } catch(_){} }
function hasVisited()     { try { return !!localStorage.getItem("videoplayer_visited"); } catch(_){ return false; } }
function setVisited()     { try { localStorage.setItem("videoplayer_visited", "1"); } catch(_){} }

/* ── DOM ── */
const wrap         = document.getElementById("player-wrap");
const vid          = document.getElementById("vid");
const loading      = document.getElementById("loading");
const loadPct      = document.getElementById("load-pct");
const posterWrap   = document.getElementById("poster-wrap");
const aoOverlay    = document.getElementById("autoplay-overlay");
const resumeDialog = document.getElementById("resume-dialog");
const btnReplay    = document.getElementById("btn-replay");
const btnResume    = document.getElementById("btn-resume");
const btnPlay      = document.getElementById("btn-play");
const iconPlay     = document.getElementById("icon-play");
const iconPause    = document.getElementById("icon-pause");
const btnMute      = document.getElementById("btn-mute");
const volSlider    = document.getElementById("vol-slider");
const timeDisplay  = document.getElementById("time-display");
const progressWrap = document.getElementById("progress-wrap");
const fakeBar      = document.getElementById("fake-bar");
const realBar      = document.getElementById("real-bar");
const btnFs        = document.getElementById("btn-fs");

posterWrap.style.backgroundImage = "url('./video/cover.jpg')";

/* ── Fake loading 50 -> 99% ── */
let fakePct = 50;
const fakeInterval = setInterval(() => {
  fakePct++;
  loadPct.textContent = fakePct + "%";
  if (fakePct >= 99) clearInterval(fakeInterval);
}, 30);

/* ── Init player ── */
function initPlayer() {
  const savedTime = loadProgress();

  function onCanPlay() {
    clearInterval(fakeInterval);
    loadPct.textContent = "100%";
    loading.classList.add("hidden");

    if (savedTime > 5) {
      showResumeDialog(savedTime);
    } else {
      /* tempo < 5s: autoplay mutado + overlay, independente de visita anterior */
      startPlayback(0);
    }
  }

  vid.src = "./video/video.mp4";
  vid.addEventListener("canplay", onCanPlay, { once: true });
}

/* ── Resume dialog ── */
function showResumeDialog(savedTime) {
  resumeDialog.classList.remove("hidden");
  btnResume.onclick = () => {
    resumeDialog.classList.add("hidden");
    startPlayback(savedTime, true);
  };
  btnReplay.onclick = () => {
    clearProgress();
    resumeDialog.classList.add("hidden");
    startPlayback(0, true);
  };
}

/* ── Start playback ──
   Se chamado pelo resume dialog (seekTo > 0 ou replay), o usuario ja interagiu:
   inicia com som. Se chamado automaticamente (seekTo == 0, tempo < 5s):
   autoplay mutado + overlay "clique para ouvir". */
function startPlayback(seekTo, withSound) {
  vid.currentTime = seekTo;

  if (withSound) {
    setVisited();
    vid.muted = false;
    vid.play().then(() => {
      posterWrap.classList.add("hidden");
    }).catch(() => {
      vid.muted = true;
      vid.play().then(() => {
        posterWrap.classList.add("hidden");
        aoOverlay.classList.remove("hidden");
      });
    });
  } else {
    vid.muted = true;
    vid.play().then(() => {
      posterWrap.classList.add("hidden");
      aoOverlay.classList.remove("hidden");
    }).catch(() => {
      posterWrap.classList.remove("hidden");
    });
  }
}

/* clique no overlay -> desmuta e marca como visitado */
wrap.addEventListener("click", (e) => {
  if (!aoOverlay.classList.contains("hidden")) {
    setVisited();
    vid.muted = false;
    volSlider.value = vid.volume;
    aoOverlay.classList.add("hidden");
    return;
  }
  if (e.target === wrap || e.target === vid) togglePlay();
});

/* ── Play / Pause ── */
function togglePlay() {
  if (vid.paused) { vid.play(); } else { vid.pause(); }
}
btnPlay.addEventListener("click", togglePlay);
vid.addEventListener("play",  () => { iconPlay.style.display = "none"; iconPause.style.display = ""; });
vid.addEventListener("pause", () => { iconPlay.style.display = "";     iconPause.style.display = "none"; });
vid.addEventListener("ended", () => {
  clearProgress();
  iconPlay.style.display = ""; iconPause.style.display = "none";
});

/* ── Progress bar (real + fake) ── */
let fakeBarPct = 0;
vid.addEventListener("timeupdate", () => {
  if (!vid.duration) return;
  const pct = (vid.currentTime / vid.duration) * 100;
  realBar.style.width = pct + "%";

  const target = Math.min(pct + 6, 100);
  if (target > fakeBarPct) fakeBarPct = target;
  fakeBar.style.width = fakeBarPct + "%";

  if (Math.floor(vid.currentTime) % 5 === 0) saveProgress(vid.currentTime);

  updateTime();
});

progressWrap.addEventListener("click", (e) => {
  if (!vid.duration) return;
  const rect = progressWrap.getBoundingClientRect();
  vid.currentTime = ((e.clientX - rect.left) / rect.width) * vid.duration;
  saveProgress(vid.currentTime);
});

/* ── Tempo ── */
function fmt(s) {
  s = Math.floor(s || 0);
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
function updateTime() {
  timeDisplay.textContent = fmt(vid.currentTime) + " / " + fmt(vid.duration);
}
vid.addEventListener("loadedmetadata", updateTime);

/* ── Volume / Mute ── */
btnMute.addEventListener("click", () => {
  vid.muted = !vid.muted;
  volSlider.value = vid.muted ? 0 : vid.volume;
});
volSlider.addEventListener("input", () => {
  vid.volume = parseFloat(volSlider.value);
  vid.muted  = vid.volume === 0;
});

/* ── Fullscreen ── */
btnFs.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    (wrap.requestFullscreen || wrap.webkitRequestFullscreen).call(wrap);
  } else {
    (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  }
});

/* ── Auto-hide controles ── */
let ctrlTimer;
wrap.addEventListener("mousemove", () => {
  wrap.classList.add("show-ctrl");
  clearTimeout(ctrlTimer);
  ctrlTimer = setTimeout(() => wrap.classList.remove("show-ctrl"), 2500);
});
wrap.addEventListener("touchstart", () => {
  wrap.classList.add("show-ctrl");
  clearTimeout(ctrlTimer);
  ctrlTimer = setTimeout(() => wrap.classList.remove("show-ctrl"), 2500);
}, { passive: true });

/* ── Boot ── */
initPlayer();
