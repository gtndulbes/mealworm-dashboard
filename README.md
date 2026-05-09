# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

Berikut **README.md** lengkap untuk proyek Dashboard IoT Mealworm Farming React Anda. Simpan di root proyek sebagai `README.md`.

---

```markdown
# Smart Mealworm Farming – IoT Dashboard (React + Vite + Tailwind)

Dashboard monitoring dan kontrol **peternakan ulat tepung** berbasis IoT. Proyek ini adalah hasil konversi dari vanilla HTML/JS (CDN) ke **React modern** dengan:

- ⚡ **Vite** sebagai build tool
- 🎨 **Tailwind CSS** untuk styling
- 📊 **Chart.js** via React wrapper
- 🧩 **Font Awesome** ikon dari npm (bukan CDN)
- 🧠 **Simulasi data** siap ganti ke WebSocket ESP32

---

## 🚀 Cara Menjalankan (Development)

1. **Clone / buka folder proyek**  
   ```bash
   cd mealworm-dashboard
   ```

2. **Install dependensi**  
   ```bash
   npm install
   ```

3. **Jalankan server development**  
   ```bash
   npm run dev
   ```
   Dashboard akan terbuka di `http://localhost:5173`.

---

## 📁 Struktur Proyek

```
mealworm-dashboard/
├── index.html               # Entry HTML (hanya mount React)
├── src/
│   ├── main.jsx             # ReactDOM render
│   ├── App.jsx              # Komponen utama (layout)
│   ├── index.css            # Tailwind + CSS custom
│   └── components/
│       ├── Header.jsx       # Header (judul, status koneksi, jam)
│       ├── LeftPanel.jsx    # Suhu, kelembapan, kualitas udara
│       ├── CenterPanel.jsx  # Grafik dan status Fuzzy-PID
│       ├── RightPanel.jsx   # Kontrol aktuator & self-monitoring
│       ├── Footer.jsx       # Log sistem & info daya
│       └── Simulator.jsx    # Custom hook: simulasi/logika data
├── tailwind.config.js       # Konfigurasi Tailwind
├── postcss.config.js        # PostCSS plugin
└── package.json
```

---

## 🧠 Memahami Logika & Cara Memodifikasi

### 1. **Mengubah Data / Logika Simulasi**  
Semua data (suhu, kelembapan, NH3, dll.) dikelola di **`src/components/Simulator.jsx`** (custom hook `useDashboardSimulation`).  
Di dalamnya ada `useState` dan `useEffect` yang menjalankan interval 1 detik untuk memperbarui data dummy.

**Contoh modifikasi:**
- Ubah suhu dasar: cari `temp: 28.5` di `useState`.
- Ubah kecepatan update: ganti `1000` (ms) di `setInterval`.
- Tambah variabel baru: tambahkan properti di state awal dan di dalam `setData`.

### 2. **Mengganti Data dengan WebSocket ESP32 asli**
Di `Simulator.jsx`, ganti `useEffect` interval simulasi dengan koneksi WebSocket:

```jsx
useEffect(() => {
  const ws = new WebSocket('ws://192.168.1.100:81');
  ws.onmessage = (e) => {
    const d = JSON.parse(e.data);
    setData(prev => ({ ...prev, ...d }));
  };
  return () => ws.close();
}, [])
```

Semua komponen otomatis akan menggunakan data nyata karena mereka menerima props dari `App.jsx` yang mengambil nilai dari custom hook ini.

### 3. **Mengubah Tampilan / Styling**
Karena menggunakan **Tailwind CSS**, Anda bisa mengedit class langsung di JSX.

**Contoh modifikasi:**
- Ubah warna background card: cari `glass-card` di komponen, tambahkan class seperti `bg-blue-900/50` atau ubah langsung di `index.css` pada `.glass-card`.
- Ubah ukuran font: cari `text-xs`, `text-2xl`, dll., lalu ganti sesuai kebutuhan.
- Tambahkan efek hover: tambahkan `hover:...` di class.

**Untuk styling global / animasi kustom**, edit `src/index.css`.

### 4. **Mengubah Grafik (Chart.js)**
Grafik di‑render di `CenterPanel.jsx`.  
- **Warna garis**: cari `borderColor` di `createChartData` atau di dalam `useEffect`.
- **Jumlah data point**: ubah parameter `Array(20)` (misal jadi 30).
- **Opsi grafik**: variabel `chartOptions` di `CenterPanel.jsx`.

### 5. **Menambah / Menghapus Komponen**
- Buat file baru di `src/components/`, misal `Alarm.jsx`.
- Import di `App.jsx` dan letakkan di layout.
- Kirim props yang diperlukan dari `App.jsx`.

---

## 📦 Build untuk Production

```bash
npm run build
```
Hasil build ada di folder **`dist/`**. Upload seluruh isinya ke hosting statis.

Untuk pratinjau hasil build secara lokal:
```bash
npm run preview
```

---

## 🔌 Dukungan WebSocket (ESP32)

Dashboard sudah siap menerima data dari WebSocket. Lihat `Simulator.jsx` – ada komentar dan contoh cara mengganti simulasi dengan WebSocket. Struktur data yang diharapkan dari ESP32:

```json
{
  "temp": 28.5,
  "hum": 75.0,
  "nh3": 12,
  "fan_rpm": 1850,
  "fan_pwm": 75,
  "peltier_mode": "HEATING",
  "peltier_power": 65,
  "humidifier_active": true,
  "pid_error": 0.15,
  "fuzzy_rule": "IF ... THEN ...",
  "uptime": "12h 4m",
  "power": 14.2,
  "voltage": 12.1,
  "current": 1.17
}
```

---

## 🛠️ Teknologi yang Digunakan

- React 19 (via Vite)
- Tailwind CSS 4
- Chart.js + react-chartjs-2
- FortAwesome (React Font Awesome)
- Font: Inter & JetBrains Mono (self-hosted via npm)

---

Dengan struktur ini, Anda dapat dengan mudah mengembangkan, mengubah, dan memelihara dashboard IoT Anda. Selamat berkarya! 🐛
```

README ini memberikan gambaran lengkap bagaimana struktur proyek, cara menjalankan, dan titik-titik modifikasi yang paling mungkin Anda perlukan saat mengembangkan lebih lanjut. Simpan sebagai `README.md` dan commit.