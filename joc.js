// ===== SETĂRI =====
const MARIME_CELULA = 20;
const NR_CELULE = 20;
const VITEZA = 150;

// ===== TABLA ȘI SCORUL =====
const tabla = document.getElementById("tabla");
const ctx = tabla.getContext("2d");
const scorText = document.getElementById("scor");
const recordText = document.getElementById("record");

// ===== STAREA JOCULUI =====
let sarpe, directie, directieNoua, scor, mancare;
let gameOver = false;
let cronometru = null;   // ține minte setInterval-ul, ca să-l putem opri

// recordul rămâne salvat în browser și după refresh
let record = Number(localStorage.getItem("snake-record")) || 0;
recordText.textContent = record;

// ===== FUNCȚII =====
function jocNou() {
  sarpe = [
    { x: 10, y: 10 },
    { x: 9,  y: 10 },
    { x: 8,  y: 10 }
  ];
  directie = { x: 1, y: 0 };
  directieNoua = { x: 1, y: 0 };
  scor = 0;
  scorText.textContent = scor;
  mancare = pozitieMancare();
  gameOver = false;

  clearInterval(cronometru);
  cronometru = setInterval(pas, VITEZA);
  deseneaza();
}

function pozitieMancare() {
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
    mancare.x * MARIME_CELULA + MARIME_CELULA / 2,
    mancare.y * MARIME_CELULA + MARIME_CELULA / 2,
    MARIME_CELULA / 2 - 2,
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

function deseneazaGameOver() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.7)";          // strat negru semi-transparent
  ctx.fillRect(0, 0, tabla.width, tabla.height);

  ctx.fillStyle = "#ff5c5c";
  ctx.font = "bold 36px Arial";
  ctx.textAlign = "center";
  ctx.fillText("GAME OVER", tabla.width / 2, tabla.height / 2 - 10);

  ctx.fillStyle = "#e0e0e0";
  ctx.font = "16px Arial";
  ctx.fillText("Apasă Space pentru joc nou", tabla.width / 2, tabla.height / 2 + 25);
}

function deseneaza() {
  deseneazaTabla();
  deseneazaMancare();
  deseneazaSarpe();
  if (gameOver) deseneazaGameOver();
}

function terminaJocul() {
  gameOver = true;
  clearInterval(cronometru);   // oprește mișcarea

  if (scor > record) {
    record = scor;
    recordText.textContent = record;
    localStorage.setItem("snake-record", record);
  }

  deseneaza();
}

function pas() {
  directie = directieNoua;

  const cap = sarpe[0];
  const capNou = { x: cap.x + directie.x, y: cap.y + directie.y };

  // 1) s-a lovit de perete?
  const ieseDinTabla =
    capNou.x < 0 || capNou.x >= NR_CELULE ||
    capNou.y