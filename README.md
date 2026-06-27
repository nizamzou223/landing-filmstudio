# 🎞️ Kamera Tua — Landing Page Studio Fotografi Film Analog

Landing page satu halaman dengan animasi hero, scroll-reveal, dan efek "develop foto" — dibangun murni dengan HTML, CSS, dan JavaScript (tanpa framework/library eksternal).

## ✨ Konsep & Fitur

Temanya studio fotografi film analog — setiap elemen visual diturunkan dari dunia film roll, bukan sekadar dekorasi:

- 🎬 **Sprocket holes** (lubang film) di tepi atas/bawah hero, jadi identitas visual utama
- 📟 **Frame counter** (`01/24`) di pojok bawah yang naik mengikuti progres scroll — meniru penghitung frame di kamera analog
- ⌨️ **Hero text reveal** — judul muncul baris demi baris dengan animasi slide-up
- 🖼️ **Efek "develop foto"** — foto di contact sheet mulai blur lalu fokus (seperti muncul di cairan developer) saat discroll ke viewport
- 🎞️ **Marquee strip** berjalan otomatis sebagai pemisah section
- 🌗 **Transisi gelap → terang** — dari "kamar gelap" (dark) ke section kontak (cream), merepresentasikan foto yang akhirnya "dicetak"
- ♿ **Aksesibel** — menghormati `prefers-reduced-motion`, fokus keyboard terlihat jelas

## 📂 Struktur File

```
landing-filmstudio/
├── index.html   # Struktur halaman
├── style.css    # Semua styling & animasi CSS
├── script.js    # Scroll reveal, efek develop, frame counter, parallax
└── README.md    # Dokumentasi ini
```

## 🚀 Cara Menjalankan

Tidak perlu instalasi apa pun — cukup buka `index.html` langsung di browser, atau jalankan local server:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

## 🛠️ Teknologi

- **HTML5** semantik
- **CSS3** — custom properties, grid, clamp(), keyframe animations
- **JavaScript vanilla** — `IntersectionObserver` untuk scroll reveal & efek develop, `requestAnimationFrame` untuk parallax halus
- Font: [Fraunces](https://fonts.google.com/specimen/Fraunces) (display), [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) (body), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (label teknis)

## 💡 Konsep yang Dipelajari

- Scroll-triggered animation dengan `IntersectionObserver`
- CSS custom properties (token desain) untuk konsistensi warna/tipografi
- Animasi berbasis `transform` & `opacity` (performa lebih baik daripada animasi posisi)
- Responsive design dengan `clamp()` dan media query
- Aksesibilitas: `prefers-reduced-motion`, fokus keyboard

---
Dibuat dengan ❤️ — HTML, CSS & JavaScript murni.
