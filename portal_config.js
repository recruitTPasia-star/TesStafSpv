// ============================================================================
// KONFIGURASI PORTAL ASESMEN STAFF & SUPERVISOR (4-IN-1 LINEAR RELAY)
// ============================================================================
window.PORTAL_CONFIG = {
  APP_TITLE: "Portal Asesmen Terpadu — Staff & Supervisor",
  COMPANY_NAME: "HR Assessment Center",
  WEBHOOK_URL: "https://script.google.com/macros/s/AKfycby2rURRTnj7F6fwaPfmDqzOGCr3cYt5BgYJwd9w9TPd-7xrhUzDNtnZNuFEWcEJUkaIAw/exec",

  // Urutan estafet wajib (tidak bisa dilompati atau dikerjakan terpisah)
  BATTERY_ORDER: ["PAPI", "DISC", "KRAEPELIN", "IST"],

  // Pengaturan Anti-Cheat Global
  MAX_STRIKES: 3,
  TRANSITION_GRACE_MS: 3500,

  // Metadata & Durasi per Modul
  MODULES: {
    PAPI: {
      code: "PAPI",
      stepLabel: "Tes 1 dari 4",
      title: "PAPI Kostick (Inventori Kepribadian Kerja)",
      type: "papi-ab",
      durationSec: 1200, // 20 menit batas maksimal pengaman
      summary: "90 pasang pernyataan pilihan paksa (A atau B) untuk memetakan 20 dimensi peran dan kebutuhan kerja.",
      rules: [
        "Pilih satu pernyataan (A atau B) yang paling menggambarkan diri Anda saat bekerja.",
        "Tidak ada jawaban benar atau salah; jawablah secara spontan dan konsisten.",
        "Pastikan seluruh 90 nomor terisi sebelum mengirim jawaban."
      ]
    },
    DISC: {
      code: "DISC",
      stepLabel: "Tes 2 dari 4",
      title: "DISC Personality Assessment",
      type: "disc-matrix",
      durationSec: 420, // 7 menit
      summary: "24 kelompok pernyataan untuk mengukur profil perilaku Dominance, Influence, Steadiness, dan Compliance.",
      rules: [
        "Pada setiap nomor, pilih 1 pernyataan yang PALING sesuai (P / Most) dan 1 yang PALING TIDAK sesuai (K / Least).",
        "Kolom P dan K pada satu nomor tidak boleh dipilih pada baris pernyataan yang sama.",
        "Waktu pengerjaan 7 menit dan otomatis tersubmit saat waktu habis."
      ]
    },
    KRAEPELIN: {
      code: "KRAEPELIN",
      stepLabel: "Tes 3 dari 4",
      title: "Tes Kraepelin (Kecepatan, Ketelitian & Ketahanan Kerja)",
      type: "kraepelin-grid",
      colsCount: 50,
      rowsPerCol: 28,
      secPerCol: 15, // 50 x 15 detik = 12,5 menit
      summary: "Penjumlahan dua angka berdekatan dari bawah ke atas secara cepat pada 50 lajur vertikal.",
      rules: [
        "Jumlahkan dua angka dari BAWAH ke ATAS, lalu ketik/klik DIGIT SATUANNYA saja (contoh: 7 + 8 = 15 → tekan 5).",
        "Setiap lajur berdurasi 15 detik dan akan berpindah ke lajur berikutnya secara otomatis.",
        "Gunakan tombol angka keyboard (0–9) atau tombol angka di layar."
      ]
    },
    IST: {
      code: "IST",
      stepLabel: "Tes 4 dari 4",
      title: "IST (Intelligenz Struktur Test — 9 Subtes)",
      type: "ist-battery",
      summary: "9 subtes kemampuan kognitif komprehensif (SE, WA, AN, GE, RA, ZR, FA, WU, ME) dengan timer ketat per subtes.",
      rules: [
        "Terdiri dari 9 subtes yang berjalan berurutan secara otomatis sesuai batas waktu masing-masing.",
        "Pada subtes ke-4 (GE), ketik jawaban kata/frasa singkat secara tepat.",
        "Pada subtes ke-9 (ME), Anda diberi waktu 3 menit untuk menghafal daftar kata sebelum soal dibuka."
      ]
    }
  }
};
