// ----------------------------
// 🎵 Audio de fondo
// ----------------------------
const music = document.getElementById("bgMusic");

document.addEventListener("click", () => {
  if (music && music.paused) {
    music.volume = 0.25; // volumen suave
    music.play();
  }
}, { once: true });

// ----------------------------
// 💾 Función para guardar palabras
// ----------------------------
function saveClue(word) {
  let clues = JSON.parse(localStorage.getItem("clues")) || [];

  if (!clues.includes(word)) {
    clues.push(word);
    localStorage.setItem("clues", JSON.stringify(clues));
    alert(`✨ You discovered a word: ${word}`);
  } else {
    alert(`✨ You already have the word: ${word}`);
  }
}

// ----------------------------
// ✅ Botones reutilizables para todos los días
// ----------------------------
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".day-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const word = button.dataset.word; // toma la palabra
      saveClue(word);                   // guarda la palabra
    });
  });
});

// ----------------------------
// 🎮 Día 8: botón corazón
// ----------------------------
const heartBtn = document.querySelector("#day8HeartBtn");
if (heartBtn) {
  heartBtn.addEventListener("click", () => saveClue("LOVE"));
}

// ----------------------------
// 🎮 Día 9: mini-juego o botón
// ----------------------------
const day9Btn = document.querySelector("#day9Btn");
if (day9Btn) {
  day9Btn.addEventListener("click", () => saveClue("TIME"));
}

// ----------------------------
// 🎮 Día 10: decisión YES
// ----------------------------
const day10Btn = document.querySelector("#day10YesBtn");
if (day10Btn) {
  day10Btn.addEventListener("click", () => saveClue("ALWAYS"));
}

// ----------------------------
// 🎮 Día 11: Always/Forever
// ----------------------------
function unlockDay11() {
  const btn = document.querySelector("#day11FinalBtn");
  if (btn) saveClue("US");
}

// ----------------------------
// 🎮 Día 12: Checklist
// ----------------------------
const day12List = document.getElementById("day12List");
const day12Btn = document.getElementById("day12Btn");

if (day12List && day12Btn) {
  day12List.addEventListener("change", () => {
    const checks = day12List.querySelectorAll("input[type='checkbox']");
    const allChecked = [...checks].every(c => c.checked);

    if (allChecked) {
      day12Btn.disabled = false;
      day12Btn.classList.add("active");
      day12Btn.onclick = () => saveClue("HOME");
    }
  });
}

// ----------------------------
// 🎮 Día 13: música / botón
// ----------------------------
const day13Btn = document.getElementById("day13Btn");
if (day13Btn) {
  day13Btn.addEventListener("click", () => saveClue("SOUL"));
}

// ----------------------------
// 🎮 Día 14: puzzle final
// ----------------------------
const day14Btn = document.getElementById("day14Btn");
if (day14Btn) {
  day14Btn.addEventListener("click", () => saveClue("LOVE_FINAL"));
}

// ----------------------------
// 🌸 Opcional: mostrar todas las palabras guardadas (debug / visualización)
// ----------------------------
function showClues() {
  const clues = JSON.parse(localStorage.getItem("clues")) || [];
  console.log("Clues collected:", clues);
}
