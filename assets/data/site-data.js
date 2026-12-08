/**
 * DAVID TIMOTEUS — SUMBER DATA TUNGGAL (bagian yang digerakkan JavaScript)
 *
 * File ini dimuat sebelum app.js. Semua data profil, sertifikasi, dan
 * repositori fallback yang dipakai UI berasal dari sini.
 *
 * Catatan: konten HTML statis, metadata SEO, dan PDF CV belum dibaca dari
 * file ini. Itu adalah batas arsitektur situs statis tanpa build step.
 */
(function (global) {
  'use strict';

  global.DT_SITE_DATA = {
    profile: {
      name: 'David Timoteus Arya Bakti Pamungkas',
      shortName: 'David Timoteus',
      role: 'Full-Stack Web & Mobile Engineer',
      email: 'kconkdeveloper@gmail.com',
      location: 'Sumenep & Malang, Indonesia',
      github: 'https://github.com/DavidTimoteus',
      linkedin: 'https://www.linkedin.com/in/davidtimoteus',
      portfolio: 'https://davidtimoteus.github.io/Portofolioku/',
      education: {
        institution: 'Politeknik Negeri Malang',
        degree: 'D-IV Sistem Informasi Bisnis',
        gpa: 3.82,
        maximumGpa: 4,
      },
    },

    certifications: {
      bnsp: {
        issuer: 'BADAN NASIONAL SERTIFIKASI PROFESI (BNSP) · LSP TEKNOLOGI DIGITAL',
        title: 'Sertifikat Kompetensi — Junior Web Developer',
        reg: 'No. Sertifikat: 62090 2513 3 0110805 2024 · No. Reg: TIK 1565 33316 2024 · Berlaku s/d Okt 2027',
        desc: 'Pengakuan kompetensi negara (BNSP) untuk kualifikasi Pengembang Web Pratama (Junior Web Developer). Mencakup penguasaan implementasi User Interface, eksekusi perintah pemrograman, organisasi struktur fungsi/file, penulisan kode sesuai guidelines, pemrograman terstruktur, dan pemanfaatan library pre-existing.',
        pages: [
          { label: 'Hal 1: Sertifikat BNSP', src: 'assets/img/certs/bnsp-jwd.webp' },
          { label: 'Hal 2: 6 Unit SKKNI', src: 'assets/img/certs/bnsp-units.webp' },
        ],
      },
      vsga: {
        issuer: 'KEMENTERIAN KOMINFO RI × POLITEKNIK NEGERI MALANG',
        title: 'Vocational School Graduate Academy (VSGA) — Web Developer (436 Jam)',
        reg: 'No: 1938970840-34/VSGA/BLSDM.Kominfo/2024 · Nilai Rata-Rata: 91,01 (Predikat A) · Top 2 Capstone Winner',
        desc: 'Pelatihan intensif 436 jam pelajaran (setara 20 SKS) yang mencakup 13 mata pelatihan teknis dan soft skills pengembangan aplikasi web. Meraih nilai rata-rata 91,01 (Predikat A) serta dinobatkan sebagai TOP 2 Team pada VSGA Competition Capstone Project "WEB Developer" 2024.',
        pages: [
          { label: 'Hal 1: Sertifikat Kominfo', src: 'assets/img/certs/dts-vsga.webp' },
          { label: 'Hal 2: Transkrip Nilai (91,01 / A)', src: 'assets/img/certs/transkrip-dts.webp' },
        ],
      },
      msib: {
        issuer: 'KEMENDIKBUDRISTEK × PT EDUCA SISFOMEDIA INDONESIA (GAMELAB.ID)',
        title: 'MSIB Batch 6 — Web Fullstack Developer (900 Jam Studi Independen)',
        reg: 'ID Kegiatan: 7459808 · Sertifikat: GL9965718018 · 16 Feb – 30 Jun 2024',
        desc: 'Menyelesaikan 900 jam Studi Independen Bersertifikat Kampus Merdeka sebagai Web Fullstack Developer. Berperan sebagai Team Lead pada proyek Zora Stamp dan Full-Stack Developer pada proyek Duit Tracker dengan skor proyek akhir (270 jam) sebesar 90 / 100.',
        pages: [
          { label: 'Hal 1: Sertifikat MSIB Batch 6', src: 'assets/img/certs/msib-gamelab.webp' },
          { label: 'Hal 2: Rapor Kompetensi (900 Jam)', src: 'assets/img/certs/msib-transkrip.webp' },
        ],
      },
      toeic: {
        issuer: 'EDUCATIONAL TESTING SERVICE (ETS) · INTERNATIONAL TEST CENTER',
        title: 'Official TOEIC Listening & Reading Score Report — Skor 600',
        reg: 'Result No: 1854917 · Listening: 370 · Reading: 230 · Total: 600 (Tanggal Uji: 12 Agu 2025)',
        desc: 'Sertifikasi kemampuan komunikasi Bahasa Inggris internasional resmi ETS TOEIC yang diselenggarakan di Politeknik Negeri Malang dengan skor total 600 (Listening 370, Reading 230), mendukung kolaborasi teknis dan dokumentasi perangkat lunak berbahasa Inggris.',
        pages: [{ label: 'Dokumen Skor Resmi ETS TOEIC', src: 'assets/img/certs/toeic-600.webp' }],
      },
      flutter: {
        issuer: 'HIMPUNAN MAHASISWA TEKNIK INFORMATIKA UTY × BISA AI',
        title: 'Workshop: Build Your First App with Flutter and Firebase',
        reg: 'No. Sertifikat: 2021/1139/37700 · Pengembangan Aplikasi Mobile Lintas Platform',
        desc: 'Pelatihan praktis arsitektur widget Flutter (Dart) dan integrasi layanan cloud Firebase, menjadi fondasi pengembangan proyek aplikasi mobile rekomendasi rute Route Wise.',
        pages: [{ label: 'Sertifikat Flutter & Firebase', src: 'assets/img/certs/flutter-firebase.webp' }],
      },
      aiconic: {
        issuer: 'POLITEKNIK NEGERI MALANG × BATANGAS STATE UNIVERSITY × PORT MALAYSIA',
        title: 'AICONIC International Program & Seminar Nasional Teknologi Informasi',
        reg: 'No: 13005/PL2/PK.01.02/2026 · Partisipasi Akademik Internasional & Industri IT',
        desc: 'Partisipasi aktif dalam forum internasional AICONIC bersama perguruan tinggi mitra Asia Tenggara serta seminar pengembangan karir dan arsitektur industri perangkat lunak bersama praktisi Sevima.',
        pages: [
          { label: 'Dokumen 1: AICONIC International', src: 'assets/img/certs/aiconic-intl.webp' },
          { label: 'Dokumen 2: Seminar IT Sevima', src: 'assets/img/certs/sevima-it.webp' },
        ],
      },
    },

    /**
     * Fallback saat GitHub API gagal. Nama, deskripsi, bahasa, dan URL
     * diverifikasi terhadap `gh api repos/DavidTimoteus/<name>` pada 2026-12-08.
     * Bukan perkiraan proficiency — hanya komposisi kode publik.
     */
    repositories: [
      {
        name: 'MyDuit',
        description: 'Offline-first personal finance PWA with tactile Claymorphism UI, Historical-FX display lens, smart receipt OCR & bilingual (EN/ID) support.',
        language: 'JavaScript',
        updated: 'Nov 2026',
        html_url: 'https://github.com/DavidTimoteus/MyDuit',
      },
      {
        name: 'klickcare',
        description: 'Sistem Informasi Manajemen Pelayanan Kesehatan.',
        language: 'Blade',
        updated: 'Nov 2026',
        html_url: 'https://github.com/DavidTimoteus/klickcare',
      },
      {
        name: 'route_wise',
        description: 'Aplikasi mobile Flutter (Dart) yang terintegrasi dengan ERP Odoo untuk pencatatan dan rekomendasi rute.',
        language: 'Dart',
        updated: 'Nov 2026',
        html_url: 'https://github.com/DavidTimoteus/route_wise',
      },
      {
        name: 'jhar-ajharan',
        description: 'PWA latihan CAT CPNS & BUMN offline dengan hint taktik bertingkat (SKD, RBB BUMN, TOEIC/IELTS-ready).',
        language: 'TypeScript',
        updated: 'Nov 2026',
        html_url: 'https://github.com/DavidTimoteus/jhar-ajharan',
      },
      {
        name: 'ClipVid',
        description: 'Super Engine Rust untuk Motion Klip: satu clip.json → render native 1080x1920 60fps → audit 11 gerbang → thumbnail HD.',
        language: 'Rust',
        updated: 'Des 2026',
        html_url: 'https://github.com/DavidTimoteus/ClipVid',
      },
      {
        name: 'MyDuit-GAS',
        description: 'Aplikasi pencatat keuangan pribadi berbasis Google Apps Script, Tailwind CSS (claymorphism), dan Gemini AI untuk rekomendasi serta OCR struk.',
        language: 'HTML',
        updated: 'Nov 2026',
        html_url: 'https://github.com/DavidTimoteus/MyDuit-GAS',
      },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
