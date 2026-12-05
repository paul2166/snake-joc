// ===== SETĂRI =====
const MARIME_CELULA = 20;
const NR_CELULE = 20;
const VITEZA = 150;                     // milisecunde între pași (mai mic = mai rapid)

// ===== TABLA =====
const tabla = document.getElementById("tabla");
const ctx = tabla.getContext("2d");

// ===== STAREA JOCULUI =====
let sarpe = [
  { x: 10, y: 10 },
  { x: 9,  y: 10 },
  { x: 8,  y: 10 }
];
let directie = { x: 1, y: 0 };          // încotro merge acum (1,0 = dreapta)
let directieNoua = { x: 1, y: 0 };      // ce ai apăsat de la ultimul pas
let scor = 0;

// ===== FUNCȚII =====
function deseneazaTabla() {
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, tabla.width, tabla.height);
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
  deseneazaSarpe();
}

function pas() {
  directie = directieNoua;

  // noul cap = capul vechi + direcția
  const cap = sarpe[0];
  let capNou = { x: cap.x + directie.x, y: cap.y + directie.y };

  // deocamdată, dacă iese din tablă, apare pe partea cealaltă
  // (la Commit 6 înlocuim asta cu game over)
  capNou.x = (capNou.x + NR_CELULE) % NR_CELULE;
  capNou.y = (capNou.y + NR_CELULE) % NR_CELULE;

  sarpe.unshift(capNou);   // adaugă capul nou în față
  sarpe.pop();             // scoate ultima bucată din coadă

  deseneaza();
}

// ===== TASTE =====
document.addEventListener("keydown", function (e) {
  let d = null;

  if (e.key === "ArrowUp"    || e.key === "w" || e.key === "W") d = { x: 0,  y: -1 };
  if (e.key === "ArrowDown"  || e.key === "s" || e.key === "S") d = { x: 0,  y: 1 };
  if (e.key === "ArrowLeft"  || e.key === "a" || e.key === "A") d = { x: -1, y: 0 };
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") d = { x: 1,  y: 0 };

  if (d === null) return;   // altă tastă, o ignorăm
  e.preventDefault();       // ca săgețile să nu mai mute pagina în sus/jos

  // nu are voie să se întoarcă direct în el însuși
  if (d.x === -directie.x && d.y === -directie.y) return;

  directieNoua = d;
});

// ===== PORNIRE =====
deseneaza();
setInterval(pas, VITEZA);   // cheamă pas() la fiecare 150 ms