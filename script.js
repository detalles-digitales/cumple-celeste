// ==========================================
// 1. CONFIGURACIÓN DEL EVENTO
// ==========================================
const EVENTO = {
  fecha: "April 22, 2027 19:00:00", // Jueves 22 de abril de 2027 a las 7:00 PM
  telefonoWhatsApp: "51982479398",  // Cambia este número si las confirmaciones llegarán directo al celular de Celeste
  linkGoogleMaps: "https://maps.app.goo.gl/AQUI_PEGA_TU_ENLACE"
};

// ==========================================
// 2. APERTURA GENJUTSU + AUDIO + CUERVOS
// ==========================================
const openBtn = document.getElementById("open-btn");
const sharinganEye = document.getElementById("sharingan-eye");
const cover = document.getElementById("cover");
const app = document.getElementById("app");
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");

openBtn.addEventListener("click", () => {
  sharinganEye.classList.add("sharingan-activate");
  bgMusic.play().catch(() => {});

  setTimeout(() => {
    cover.style.opacity = "0";
    setTimeout(() => {
      cover.classList.add("hidden");
      app.classList.remove("hidden");
      spawnCrows();
    }, 500);
  }, 550);
});

musicToggle.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicToggle.textContent = "🔊";
  } else {
    bgMusic.pause();
    musicToggle.textContent = "🔇";
  }
});

// Generar cuervos volando suavemente
function spawnCrows() {
  const layer = document.getElementById("crows-layer");
  for (let i = 0; i < 6; i++) {
    const crow = document.createElement("img");
    crow.src = "img/cuervo.png";
    crow.className = "flying-crow";
    crow.style.left = `${Math.random() * 80}%`;
    crow.style.animationDuration = `${7 + Math.random() * 6}s`;
    crow.style.animationDelay = `${Math.random() * 4}s`;
    layer.appendChild(crow);
  }
}

// ==========================================
// 3. NAVEGACIÓN DE DIAPOSITIVAS HORIZONTALES
// ==========================================
const slider = document.getElementById("slider");
const bars = document.querySelectorAll(".bar");
const counter = document.getElementById("slide-counter");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let currentSlide = 0;
const totalSlides = bars.length;

function updateSlideUI(index) {
  currentSlide = index;
  bars.forEach((b, i) => b.classList.toggle("active", i <= index));
  counter.textContent = `${index + 1} / ${totalSlides}`;
  prevBtn.style.visibility = index === 0 ? "hidden" : "visible";
  nextBtn.style.visibility = index === totalSlides - 1 ? "hidden" : "visible";
}

slider.addEventListener("scroll", () => {
  const index = Math.round(slider.scrollLeft / slider.clientWidth);
  if (index !== currentSlide) updateSlideUI(index);
});

prevBtn.addEventListener("click", () => {
  slider.scrollTo({ left: (currentSlide - 1) * slider.clientWidth, behavior: "smooth" });
});

nextBtn.addEventListener("click", () => {
  slider.scrollTo({ left: (currentSlide + 1) * slider.clientWidth, behavior: "smooth" });
});

updateSlideUI(0);

// ==========================================
// 4. MAPS Y CONFIRMACIÓN WHATSAPP CON NOMBRE
// ==========================================
document.getElementById("send-rsvp").addEventListener("click", () => {
  const name = document.getElementById("guest-name").value.trim() || "Un invitado";
  const status = document.getElementById("guest-status").value;
  const text = `Hola, soy *${name}*. ${status} (Cumpleaños #22 de Celeste 🔴)`;
  window.open(`https://wa.me/${EVENTO.telefonoWhatsApp}?text=${encodeURIComponent(text)}`, "_blank");
});

// ==========================================
// 5. CUENTA REGRESIVA
// ==========================================
const targetDate = new Date(EVENTO.fecha).getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = targetDate - now;
  if (distance < 0) return;

  document.getElementById("days").textContent = String(Math.floor(distance / 86400000)).padStart(2, "0");
  document.getElementById("hours").textContent = String(Math.floor((distance % 86400000) / 3600000)).padStart(2, "0");
  document.getElementById("minutes").textContent = String(Math.floor((distance % 3600000) / 60000)).padStart(2, "0");
  document.getElementById("seconds").textContent = String(Math.floor((distance % 60000) / 1000)).padStart(2, "0");
}, 1000);