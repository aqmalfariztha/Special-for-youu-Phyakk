// ===============================
// UBAH TANGGAL ULANG TAHUN DI SINI
// Format: "YYYY-MM-DDTHH:MM:SS"
// Contoh: "2026-12-15T00:00:00"
// ===============================
const BIRTHDAY_DATE = "2027-11-30T00:00:00";

const $ = (id) => document.getElementById(id);

// Amplop surat
$("envelope").addEventListener("click", () => {
  $("envelope").classList.toggle("open");
  $("letterContent").classList.add("show");
  launchConfetti(45);
});

// Countdown ke tanggal ulang tahun berikutnya
function getNextBirthday() {
  const now = new Date();
  const configured = new Date(BIRTHDAY_DATE);
  if (Number.isNaN(configured.getTime())) return null;

  let target = new Date(now.getFullYear(), configured.getMonth(), configured.getDate(),
    configured.getHours(), configured.getMinutes(), configured.getSeconds());

  if (target <= now) {
    target = new Date(now.getFullYear() + 1, configured.getMonth(), configured.getDate(),
      configured.getHours(), configured.getMinutes(), configured.getSeconds());
  }
  return target;
}

function updateCountdown() {
  const target = getNextBirthday();
  if (!target) return;
  const diff = Math.max(0, target - new Date());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  $("days").textContent = String(days).padStart(3, "0");
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Musik: browser meminta interaksi pengguna sebelum audio diputar.
const music = $("backgroundMusic");
$("musicToggle").addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      $("musicLabel").textContent = "Jeda musik";
      $("musicToggle").setAttribute("aria-label", "Jeda musik");
    } catch {
      $("musicLabel").textContent = "Tambahkan romantic.mp3";
      alert("Tambahkan file musik bernama romantic.mp3 ke folder music, lalu coba lagi.");
    }
  } else {
    music.pause();
    $("musicLabel").textContent = "Putar musik";
    $("musicToggle").setAttribute("aria-label", "Putar musik");
  }
});

// Lilin interaktif
$("blowButton").addEventListener("click", () => {
  const candle = $("candle");
  const isOut = candle.classList.toggle("out");
  $("wishMessage").textContent = isOut
    ? "Your wish is on its way to the universe. ♡"
    : "Make a wish, then blow out the candle ✨";
  $("blowButton").textContent = isOut ? "Nyalakan lagi ♡" : "Tiup lilinnya ♡";
  if (isOut) launchConfetti(90);
});

// Kejutan penutup
$("surpriseButton").addEventListener("click", () => {
  $("finalSurprise").classList.toggle("show");
  launchConfetti(65);
});

// Hati melayang
const heartLayer = document.querySelector(".floating-hearts");
function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart-particle";
  heart.textContent = Math.random() > .5 ? "♡" : "♥";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 18) + "px";
  heart.style.animationDuration = (7 + Math.random() * 7) + "s";
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 15000);
}
setInterval(createHeart, 900);

// Confetti sederhana tanpa library tambahan
function launchConfetti(amount = 50) {
  const colors = ["#e98ba5", "#f7c7d5", "#f5d6a5", "#ffffff", "#c9859b"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = (Math.random() * .8) + "s";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4000);
  }
}
