// ===== UBAH BAGIAN INI =====
const FOTO = ["foto/foto1.jpeg","foto/foto2.jpeg","foto/foto3.jpeg","foto/foto4.jpeg","foto/foto5.jpeg","foto/foto6.jpeg"];
const CAPTION = ["Senyum favoritku","Kita berdua","Hari yang seru","Cantik banget","Kesayangan","Sampai nanti"];
const SURAT = `Untuk maniezzkuu Lyraa,

Makasih sudah nemenin aku sampai di tahun yang baru ini. Makasih buat sabarmu, ketawamu, dan semua cerita kecil yang bikin hariku lebih hangat.

Di 2027 nanti, semoga kamu selalu sehat, bahagia, dan semua impianmu pelan-pelan jadi nyata. Aku ingin ada di sana, ikut senang di setiap ceritamu.

Selamat tahun baru, sayang.
Aku sayang kamu ♥.`;
// ===========================

const $ = id => document.getElementById(id);
const semua = s => document.querySelectorAll(s);
const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("bendera").innerHTML = "<i></i>".repeat(11);

FOTO.forEach((src, i) => {
  const l = document.createElement("label");
  l.innerHTML = `<div class="foto">+ Taruh foto</div><p>${CAPTION[i]}</p><input type="file" accept="image/*">`;
  const kotak = l.firstChild;
  const pasang = url => { kotak.style.backgroundImage = `url("${url}")`; kotak.classList.add("isi"); };
  const img = new Image();
  img.onload = () => pasang(src);
  img.src = src;
  l.querySelector("input").onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => pasang(r.result);
    r.readAsDataURL(f);
  };
  $("galeri").append(l);
});

let ketik;
function tampil() {
  let nama = location.hash.slice(1);
  if (!$("h-" + nama)) nama = "beranda";
  semua(".hal").forEach(h => h.classList.toggle("aktif", h.id === "h-" + nama));
  semua("nav [data-ke]").forEach(b => b.dataset.ke === nama ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  scrollTo(0, 0);
  clearInterval(ketik);
  if (nama !== "surat") return;
  let i = tenang ? SURAT.length : 0;
  $("kertas").textContent = SURAT.slice(0, i);
  ketik = setInterval(() => {
    $("kertas").textContent = SURAT.slice(0, ++i);
    if (i >= SURAT.length) clearInterval(ketik);
  }, 35);
}
const menu = buka => {
  document.body.classList.toggle("buka-menu", buka);
  $("menu").setAttribute("aria-expanded", buka);
};
semua("[data-ke]").forEach(b => b.onclick = () => { menu(false); location.hash = b.dataset.ke; });
addEventListener("hashchange", tampil);
tampil();
$("menu").onclick = () => menu(true);
$("tirai").onclick = $("tutup").onclick = () => menu(false);
addEventListener("keydown", e => e.key === "Escape" && menu(false));
let awalY = 0;
$("sheet").ontouchstart = e => awalY = e.touches[0].clientY;
$("sheet").ontouchend = e => { if (e.changedTouches[0].clientY - awalY > 60) menu(false); };
semua(".harap button").forEach(b => b.onclick = () => {
  const nyala = b.getAttribute("aria-pressed") !== "true";
  b.setAttribute("aria-pressed", nyala);
  if (nyala) pesta(2);
});

const c = $("langit"), x = c.getContext("2d");
let titik = [];
const ukur = () => { c.width = innerWidth; c.height = innerHeight; };
addEventListener("resize", ukur); ukur();
function ledak() {
  const px = Math.random()*c.width, py = Math.random()*c.height*.5 + 40;
  const warna = ["#ffb3c6","#ff4d6d","#fff7fa","#e5383b"][Math.random()*4|0];
  for (let i = 0; i < 50; i++) {
    const a = Math.random()*7, v = Math.random()*4+1;
    titik.push({x:px, y:py, vx:Math.cos(a)*v, vy:Math.sin(a)*v, u:1, warna});
  }
}
function pesta(n = 6) {
  if (tenang) return;
  for (let i = 0; i < n; i++) setTimeout(ledak, i*300);
}
(function gambar() {
  x.clearRect(0, 0, c.width, c.height);
  titik = titik.filter(p => p.u > 0);
  titik.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .05; p.u -= .014;
    x.globalAlpha = Math.max(p.u, 0); x.fillStyle = p.warna;
    x.fillRect(p.x, p.y, 3, 3);
  });
  requestAnimationFrame(gambar);
})();

$("sayang").onclick = () => { $("amplop").classList.add("hilang"); pesta(); };

// Tombol "Nggak" selalu kabur
const nggak = $("nggak");
function kabur(e) {
  e.preventDefault();
  const w = nggak.offsetWidth, h = nggak.offsetHeight, a = $("sayang").getBoundingClientRect();
  let px, py, coba = 0;
  do {
    px = 16 + Math.random() * (innerWidth - w - 32);
    py = 60 + Math.random() * (innerHeight - h - 120);
  } while (++coba < 50 && px < a.right + 20 && px + w > a.left - 20 && py < a.bottom + 20 && py + h > a.top - 20);
  Object.assign(nggak.style, { position: "fixed", left: px + "px", top: py + "px" });
}
["pointerenter", "pointerdown", "click"].forEach(n => nggak.addEventListener(n, kabur));
nggak.addEventListener("touchstart", kabur, { passive: false });
$("api").onclick = () => { menu(false); pesta(); };
$("ulang").onclick = () => { menu(false); nggak.style.cssText = ""; location.hash = "beranda"; $("amplop").classList.remove("hilang"); };
let adaHati = true;
$("toggle").onclick = () => {
  adaHati = !adaHati;
  $("toggle").textContent = (adaHati ? "Matikan" : "Nyalakan") + " hati berjatuhan";
  if (!adaHati) semua(".hati").forEach(h => h.remove());
  menu(false);
};
setInterval(() => {
  if (!adaHati || document.hidden) return;
  const h = document.createElement("span");
  h.className = "hati"; h.textContent = "♥";
  h.style.cssText = `left:${Math.random()*96}vw;font-size:${Math.random()*16+10}px;animation-duration:${Math.random()*4+5}s`;
  document.body.append(h);
  setTimeout(() => h.remove(), 9000);
}, 600);

const target = new Date(2027, 0, 1);
let sudah = Date.now() >= target;
function hitung() {
  const s = Math.floor((target - Date.now()) / 1000);
  if (s <= 0) {
    $("waktu").innerHTML = "<p>Sudah 2027, sayang!</p>";
    if (!sudah) { sudah = true; pesta(); }
    return;
  }
  $("waktu").innerHTML = [[s/86400,"hari"],[s%86400/3600,"jam"],[s%3600/60,"menit"],[s%60,"detik"]].map(([n,t]) => `<div><b>${n|0}</b>${t}</div>`).join("");
}
hitung(); setInterval(hitung, 1000);

// Air mancur hati yang membentuk love
const m = $("mancur").getContext("2d");
m.scale(2, 2);
const N = 160;
function mancur(ms) {
  m.clearRect(0, 0, 360, 300);
  m.textAlign = "center";
  const hidup = $("pancar").getAttribute("aria-pressed") === "true";
  const denyut = hidup && !tenang ? 1 + .07 * Math.max(0, Math.sin(ms / 140)) : 1;
  m.shadowColor = "#ff5c8a";
  m.shadowBlur = hidup ? 10 : 0;
  for (let i = 0; i < N; i++) {
    const t = i * 2.39996;
    const hx = 180 + 16 * Math.sin(t) ** 3 * 9.5;
    const hy = 125 - (13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) * 8;
    const f = tenang ? .5 : (ms / 6000 + (i * .618) % 1) % 1;
    let px = hx, py = hy, alfa = 1;
    if (f < .3) {                 // memancar ke atas
      const u = f / .3, v = 1 - u;
      px = v*v*180 + 2*v*u*180 + u*u*hx;
      py = v*v*295 - 2*v*u*40 + u*u*hy;
    } else if (f > .8) {          // jatuh berguguran
      const u = (f - .8) / .2;
      px = hx + (hx - 180) * u * .25;
      py = hy + u * u * 110;
      alfa = 1 - u;
    }
    m.globalAlpha = alfa;
    m.fillStyle = ["#ff4d6d", "#ff5c8a", "#f7b6c8", "#ff8fab"][i % 4];
    m.font = (11 + i % 4 * 3) * (hidup ? 1.3 : 1) + "px serif";
    m.fillText("♥", 180 + (px - 180) * denyut, 125 + (py - 125) * denyut);
  }
  m.globalAlpha = 1;
  if (hidup) {
    m.fillStyle = "#fff5f7";
    m.font = '56px "Great Vibes", cursive';
    m.fillText("Lyraa", 180, 135);
    m.font = "16px serif";
    m.fillStyle = "#ff5c8a";
    for (let i = 0; i < 18; i++) {
      m.globalAlpha = tenang ? 1 : Math.abs(Math.sin(ms / 300 + i));
      m.fillText("✦", 20 + (i * 137) % 320, 20 + (i * 89) % 260);
    }
    m.globalAlpha = 1;
  }
  if (!tenang) requestAnimationFrame(mancur);
}
$("pancar").onclick = () => {
  const b = $("pancar"), nyala = b.getAttribute("aria-pressed") !== "true";
  b.setAttribute("aria-pressed", nyala);
  b.textContent = nyala ? "Redakan air mancur" : "💗 Pancarkan cinta";
  if (nyala) pesta(4);
  if (tenang) mancur(0);
};
requestAnimationFrame(mancur);
