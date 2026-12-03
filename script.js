// Efek mengetik pada teks peran di bagian hero
const roles = ["Mahasiswa Teknik Informatika", "Junior Developer "];
const el = document.getElementById("rotator");
let r = 0, c = 0, hapus = false;

function ketik() {
  const teks = roles[r];
  el.textContent = teks.slice(0, c);
  if (!hapus && c < teks.length) { c++; setTimeout(ketik, 80); }
  else if (!hapus) { hapus = true; setTimeout(ketik, 1600); }
  else if (c > 0) { c--; setTimeout(ketik, 40); }
  else { hapus = false; r = (r + 1) % roles.length; setTimeout(ketik, 300); }
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) { c = 0; ketik(); }

// Tahun otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();

// Tutup menu mobile setelah link diklik
document.querySelectorAll("#menu .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    const menu = document.getElementById("menu");
    if (menu.classList.contains("show")) bootstrap.Collapse.getInstance(menu).hide();
  });
});
