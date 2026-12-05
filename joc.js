// ===== SETĂRI =====
const MARIME_CELULA = 20;
const NR_CELULE = 20;
const VITEZA = 150;

// ===== TABLA ȘI SCORUL =====
const tabla = document.getElementById("tabla");
const ctx = tabla.getContext("2d");
const scorText = document.getElementById("scor");   // <b id="scor"> din index.html

// ===== STAREA JOCULUI =====
let sarpe = [
  { x: 10, y: 10 },
  { x: 9,  y: 10 },
  { x: 8,  y: 10 }
];
let directie = { x: 1, y: 0 };
let directieNoua = { x: 1, y: 0 };
let scor = 0;
let mancare = pozitieMancare();

// ===== FUNCȚII =====
function pozitieMancare() {
  // alege un pătrățel la întâmplare, dar nu unul pe care stă șarpele
  let poz;
  do {
    poz = {
      x: Math.floor(Math.random() * NR_CELULE),
      y: Math.floor(Math.random() * NR_CELULE)
    };
  } while (sarpe.some(function (b) { return b.x === poz.x && b.y === poz.y; }));
  return poz;
}

function deseneazaTabla() {
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, tabla.width, tabla.height);
}

function deseneazaMancare() {
  ctx.fillStyle = "#ff5c5c";
  ctx.beginPath();
  ctx.arc(
    mancare.x * MARIME_CELULA + MARIME_CELULA / 2,   // centrul pătrățelului
    mancare.y * MARIME_CELULA + MARIME_CELULA / 2,
    MARIME_CELULA / 2 - 2,                           // raza cercului
    0, Math.PI * 2
  );
  ctx.fill();
}

function deseneazaSarpe() {
  sarpe.forEach(function (bucata, index) {
    ctx.fillStyle = index === 0 ? "#a6f28f" : "#7fdc6a";
    ctx.fillRect(
      bucata.x * MARIME_CELULA,
      bucata.y * MARIME_CELULA,
      MARIME_CELULA - 2,
      MARIME_CELULA - 2
    );
  });
}

function deseneaza() {
  deseneazaTabla();
  deseneazaMancare();
  deseneazaSarpe();
}

function pas() {
  directie = directieNoua;

  const cap = sarpe[0];
  let capNou = { x: cap.x + directie.x, y: cap.y + directie.y };

  // deocamdată trece prin pereți (la Commit 6 devine game over)
  capNou.x = (capNou.x + NR_CELULE) % NR_CELULE;
  capNou.y = (capNou.y + NR_CELULE) % NR_CELULE;

  sarpe.unshift(capNou);

  if (capNou.x === mancare.x && capNou.y === mancare.y) {
    // a mâncat: NU scoatem coada, deci șarpele crește cu 1
    scor = scor + 1;
    scorText.textContent = scor;
    mancare = pozitieMancare();
  } else {
    sarpe.pop();
  }

  deseneaza();
}

// ===== TASTE =====
document.addEventListener("keydown", function (e) {
  let d = null;

  if (e.key === "ArrowUp"    || e.key === "w" || e.key === "W") d = { x: 0,  y: -1 };
  if (e.key === "ArrowDown"  || e.key === "s" || e.key === "S") d = { x: 0,  y: 1 };
  if (e.key === "ArrowLeft"  || e.key === "a" || e.key === "A") d = { x: -1, y: 0 };
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") d = { x: 1,  y: 0 };

  if (d === null) return;
  e.preventDefault();

  if (d.x === -directie.x && d.y === -directie.y) return;