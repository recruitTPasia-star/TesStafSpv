window.PORTAL_CONFIG = {
  APP_TITLE: "Portal Asesmen Terpadu — Staff & Supervisor",
  WEBHOOK_URL: "https://script.google.com/macros/s/AKfycbz-GYx4kQQkDu5Z5r2agUApEgasFnD78B7D4yakDuB-a5y_LHU_fL83gMH8PWInwYoUYA/exec",
  BATTERY_ORDER: ["PAPI", "DISC", "KRAEPELIN", "IST"],
  MAX_STRIKES: 10, // <-- Ubah dari 3 menjadi 10
  TRANSITION_GRACE_MS: 3500,
  
  MODULES: {
    PAPI: {
      code: "PAPI",
      stepLabel: "Tes 1 dari 4",
      title: "PAPI Kostick (Inventori Kepribadian Kerja)",
      type: "papi-ab",
      durationSec: 900, // 15 Menit sesuai kalibrasi baku
      summary: "90 pasang pernyataan pilihan paksa (A atau B) untuk memetakan 20 dimensi peran dan kebutuhan kerja.",
      rules: [
        "Pilih satu pernyataan (A atau B) yang paling menggambarkan diri Anda saat bekerja.",
        "Waktu pengerjaan 15 menit; jawablah secara spontan dan konsisten.",
        "Pastikan seluruh 90 nomor terisi sebelum melanjutkan ke tes berikutnya."
      ]
    },
    DISC: {
      code: "DISC",
      stepLabel: "Tes 2 dari 4",
      title: "DISC Personality Assessment",
      type: "disc-matrix",
      durationSec: 420, // 7 Menit
      summary: "24 kelompok pernyataan untuk mengukur profil perilaku Dominance, Influence, Steadiness, dan Compliance.",
      rules: [
        "Pada setiap nomor, pilih 1 pernyataan PALING sesuai (P / Most) dan 1 PALING TIDAK sesuai (K / Least).",
        "Kolom P dan K pada satu nomor tidak boleh berada di baris yang sama.",
        "Waktu pengerjaan 7 menit."
      ]
    },
    KRAEPELIN: {
      code: "KRAEPELIN",
      stepLabel: "Tes 3 dari 4",
      title: "Tes Kraepelin (50 Lajur Standar Baku)",
      type: "kraepelin-grid",
      totalCols: 50,
      maxOpsPerCol: 27,
      intervalSec: 15,
      transitionPauseMs: 1500,
      summary: "Penjumlahan dua angka vertikal dari bawah ke atas pada 50 lajur baku dengan jeda transisi 1,5 detik antar lajur.",
      rules: [
        "Ketikkan HANYA digit satuannya saja (contoh: 7 + 8 = 15 → ketik 5).",
        "Selesaikan 3 soal simulasi latihan di bawah ini untuk mengaktifkan tombol Mulai.",
        "Gunakan keyboard angka (0–9) atau tombol angka di layar."
      ]
    },
    IST: {
      code: "IST",
      stepLabel: "Tes 4 dari 4",
      title: "IST (Intelligenz Struktur Test — 9 Subtes, 176 Soal)",
      type: "ist-battery",
      summary: "9 subtes kemampuan kognitif (SE, WA, AN, GE, RA, ZR, FA, WU, ME) lengkap dengan instruksi resmi per subtes.",
      rules: [
        "Setiap subtes diawali halaman instruksi & contoh soal sebelum timer berjalan.",
        "Subtes 5 (RA) dan Subtes 6 (ZR) menggunakan tombol pencoretan digit angka (0–9).",
        "Subtes 9 (ME) memiliki fase hafalan 3 menit sebelum tabel kata ditutup permanen."
      ]
    }
  }
};
