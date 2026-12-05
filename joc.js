// ===== SETĂRI =====
const MARIME_CELULA = 20;               // cât de mare e un pătrățel (în pixeli)
const NR_CELULE = 20;                   // tabla are 20 x 20 pătrățele
const VITEZA = 150;                     // folosim la Commit 4 (milisecunde între pași)

// ===== TABLA =====
const tabla = document.getElementById("tabla");
const ctx = tabla.getContext("2d");     // "pensula" cu care desenăm pe canvas

// ===== STAREA JOCULUI =====
// Șarpele e o listă de pătrățele. Primul element e capul.
let sarpe = [
  { x: 10, y: 10 },
  { x: 9,  y: 10 },
  { x: 8,  y: 10 }
];
let scor = 0;

// ===== FUNCȚII =====
function deseneazaTabla() {
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, tabla.width, tabla.height);
}

function deseneazaSarpe() {
  sarpe.forEach(function (bucata, index) {
    // capul e verde deschis, corpul verde mai închis
    ctx.fillStyle = index === 0 ? "#a6f28f" : "#7fdc6a";
    ctx.fillRect(
      bucata.x * MARIME_CELULA,
      bucata.y * MARIME_CELULA,
      MARIME_CELULA - 2,                // -2 lasă o mică margine între pătrățele
      MARIME_CELULA - 2
    );
  });
}

function deseneaza() {
  deseneazaTabla();
  deseneazaSarpe();
}

// ===== PORNIRE =====
deseneaza();