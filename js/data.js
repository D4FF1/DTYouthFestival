/* ============================================================
   DT YOUTH FESTIVAL 2027 — data.js
   Sudah disesuaikan dengan guidebook resmi DTYF 2027.
   ============================================================ */

window.DTYF = {

  /* ── EVENT / COUNTDOWN ──────────────────────────────────── */
  event: {
    startDate: "2027-01-23T08:00:00+07:00",
    dateLabel: "23–29 Januari 2027",
    year: "2027"
  },

  /* ── LEVEL / JENJANG ──────────────────────────────────── */
  levels: ["TK", "SD", "SMP", "SMA/K"],

  /* ── KLASIFIKASI GENDER PERLOMBAAN ─────────────────────── */
  competitionGender: {
    // TK
    "tk-mewarnai": { gender: ["umum"], genderMode: "open" },
    "tk-ninja-3-4": { gender: ["umum"], genderMode: "open" },
    "tk-ninja-4-5": { gender: ["umum"], genderMode: "open" },
    "tk-ninja-5-6": { gender: ["umum"], genderMode: "open" },
    "tk-mhq": { gender: ["umum"], genderMode: "open" },

    // SD
    "sd-olimpiade-mtk": { gender: ["umum"], genderMode: "open" },
    "sd-olimpiade-ipa": { gender: ["umum"], genderMode: "open" },
    "sd-olimpiade-ips": { gender: ["umum"], genderMode: "open" },
    "sd-pildacil": { gender: ["putri"], genderMode: "exclusive" },
    "sd-solo-vokal": { gender: ["putri"], genderMode: "exclusive" },
    "sd-mhq": { gender: ["umum"], genderMode: "open" },
    "sd-futsal": { gender: ["putra"], genderMode: "exclusive" },
    "sd-pencak-silat": { gender: ["putra", "putri"], genderMode: "separate" },
    "sd-panahan": { gender: ["putra", "putri"], genderMode: "separate" },

    // SMP
    "smp-lcc": { gender: ["umum"], genderMode: "open" },
    "smp-mmq": { gender: ["putra", "putri"], genderMode: "separate" },
    "smp-mhq": { gender: ["umum"], genderMode: "open" },
    "smp-storytelling": { gender: ["umum"], genderMode: "mixed" },
    "smp-nasyid": { gender: ["putri"], genderMode: "exclusive" },
    "smp-ilustrasi-digital": { gender: ["umum"], genderMode: "open" },
    "smp-reels": { gender: ["umum"], genderMode: "mixed" },
    "smp-fotografi": { gender: ["umum"], genderMode: "open" },
    "smp-futsal": { gender: ["putra"], genderMode: "exclusive" },
    "smp-pencak-silat": { gender: ["putra", "putri"], genderMode: "separate" },
    "smp-robot": { gender: ["umum"], genderMode: "open" },
    "smp-panahan": { gender: ["putra", "putri"], genderMode: "separate" },

    // SMA/K
    "sma-ilustrasi-digital": { gender: ["umum"], genderMode: "open" },
    "sma-mhq": { gender: ["putri"], genderMode: "exclusive" },
    "sma-speech": { gender: ["putra", "putri"], genderMode: "separate" },
    "sma-futsal": { gender: ["putra"], genderMode: "exclusive" },
    "sma-dai-muda": { gender: ["umum"], genderMode: "open" },
    "sma-cci": { gender: ["putra", "putri"], genderMode: "separate" },
    "sma-kaligrafi": { gender: ["putra", "putri"], genderMode: "separate" },
    "sma-nasyid": { gender: ["putri"], genderMode: "exclusive" }
  },

  /* ── PENDAFTARAN UMUM ─────────────────────────────────── */
  registration: {
    url: "https://bit.ly/PendaftaranDTYF2027",
    qr: "",
    requirements: [
      "Peserta merupakan pelajar aktif sesuai jenjang yang diikuti",
      "Mengisi formulir pendaftaran secara online (Google Forms)",
      "Mengunggah kartu pelajar atau surat keterangan aktif dari sekolah",
      "Mengunggah bukti pembayaran biaya pendaftaran",
      "Pendaftaran ditutup 15 Januari 2027"
    ],
    note: "Technical Meeting dilaksanakan Sabtu, 16 Januari 2027 via Zoom. Grand Opening 25 Januari 2027. Rangkaian acara berlangsung 23–29 Januari 2027 di lingkungan Sekolah Daarut Tauhiid Indonesia, Bandung."
  },

  /* ── PERLOMBAAN ───────────────────────────────────────── */
  competitions: [

    /* ══════════ TK ══════════ */

    {
      id: "tk-mewarnai",
      name: "Mewarnai",
      level: ["TK"],
      category: "Seni & Kreativitas",
      schedule: "Sabtu, 23 Januari 2027",
      desc: "Lomba mewarnai kolaborasi anak dan orang tua untuk usia 4–5 tahun. Menguji kreativitas, kerapian, dan keserasian warna.",
      detail: "Lomba mewarnai DTYF 2027 merupakan kompetisi kolaborasi antara anak dan orang tua/pendamping. Peserta berusia 4–5 tahun dan dilaksanakan secara tatap muka di Dome Central V. Kertas gambar disediakan panitia; peserta membawa meja lipat dan krayon sendiri. Total durasi pengerjaan 50 menit (15 menit anak, 15 menit orang tua, 20 menit bersama). Penilaian meliputi kolaborasi, kreativitas, kerapian, keserasian warna, dan keindahan karya.",
      requirements: [
        "Peserta berusia 4–5 tahun (anak RA/TK)",
        "Didampingi orang tua atau pendamping",
        "Biaya pendaftaran Rp25.000/peserta",
        "Transfer ke: Bank Muamalat 740640262700001 a.n. TK LOMBA MEWARNAI DTYF"
      ],
      rules: [
        "Lomba berupa kolaborasi anak dan ayah/bunda",
        "Peserta wajib membawa meja lipat sendiri",
        "Peserta wajib membawa perlengkapan mewarnai (krayon) sendiri",
        "Kertas gambar disediakan panitia",
        "Peserta wajib berpakaian rapi, sopan, dan menutup aurat",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1YGI0_Z3IXfa9FYFPuNHv8LTb5W7s7Cz_/edit#heading=h.9n2h01zi9foh",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person: Bu Syafira (081312339359) / Bu Dini (08112243019)"
    },

    {
      id: "tk-ninja-3-4",
      name: "Ninja Warrior (Usia 3-4 Tahun)",
      level: ["TK"],
      category: "Olahraga",
      schedule: "Senin, 25 Januari 2027",
      desc: "Lomba ketangkasan fisik melewati rintangan bersama pendamping untuk anak usia 3–4 tahun. Menguji keberanian, keseimbangan, dan kecepatan.",
      detail: "Ninja Warrior DTYF 2027 adalah kompetisi fisik anak yang mengasah keseimbangan, kelincahan, koordinasi, dan berpikir taktis. Peserta berusia 3–4 tahun didampingi ayah/pendamping. Pemenang ditentukan dari keberanian, keberhasilan menyelesaikan track, dan kecepatan. Lokasi: Dome Central V Gegerkalong.",
      requirements: [
        "Peserta usia 3–4 tahun, didampingi ayah/pendamping",
        "Biaya pendaftaran Rp15.000/peserta",
        "Mendaftar secara online melalui tautan panitia"
      ],
      rules: [
        "Peserta merupakan pasangan antara anak dan ayah/pendamping",
        "Memakai pakaian olahraga nyaman dan menutup aurat",
        "Memakai alas kaki aman atau tanpa alas kaki sesuai jenis arena",
        "Pemenang ditentukan dari keberanian, menyelesaikan track, dan kecepatan"
      ],
      detailUrl: "https://docs.google.com/document/d/1lUIpNou_FX6GQhGs5q3LealXHf2ow0Tl/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person: Husna Athiyah R (087776736350)"
    },

        {
      id: "tk-ninja-4-5",
      name: "Ninja Warrior (Usia 4-5 Tahun)",
      level: ["TK"],
      category: "Olahraga",
      schedule: "Senin, 25 Januari 2027",
      desc: "Lomba ketangkasan fisik melewati rintangan bersama pendamping untuk anak usia 3–5 tahun. Menguji keberanian, keseimbangan, dan kecepatan.",
      detail: "Ninja Warrior DTYF 2027 adalah kompetisi fisik anak yang mengasah keseimbangan, kelincahan, koordinasi, dan berpikir taktis. Peserta berusia 4–5 tahun didampingi ayah/pendamping. Pemenang ditentukan dari keberanian, keberhasilan menyelesaikan track, dan kecepatan. Lokasi: Dome Central V Gegerkalong.",
      requirements: [
        "Peserta usia 4–5 tahun, didampingi ayah/pendamping",
        "Biaya pendaftaran Rp15.000/peserta",
        "Mendaftar secara online melalui tautan panitia"
      ],
      rules: [
        "Peserta merupakan pasangan antara anak dan ayah/pendamping",
        "Memakai pakaian olahraga nyaman dan menutup aurat",
        "Memakai alas kaki aman atau tanpa alas kaki sesuai jenis arena",
        "Pemenang ditentukan dari keberanian, menyelesaikan track, dan kecepatan"
      ],
      detailUrl: "https://docs.google.com/document/d/1lUIpNou_FX6GQhGs5q3LealXHf2ow0Tl/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person: Husna Athiyah R (087776736350)"
    },

    {
      id: "tk-ninja-5-6",
      name: "Ninja Warrior (5-6 Tahun)",
      level: ["TK"],
      category: "Olahraga",
      schedule: "Selasa, 26 Januari 2027",
      desc: "Lomba ketangkasan fisik melewati rintangan bersama pendamping untuk anak usia 5–6 tahun. Menguji keberanian, keseimbangan, dan kecepatan.",
      detail: "Ninja Warrior DTYF 2027 kategori usia 5–6 tahun. Peserta didampingi ayah/pendamping dalam menyelesaikan setiap track rintangan. Pemenang adalah peserta paling cepat menyelesaikan misi pada setiap track. Lokasi: Lapangan Parkir SD Daarut Tauhiid.",
      requirements: [
        "Peserta usia 5–6 tahun, didampingi ayah/pendamping",
        "Biaya pendaftaran Rp25.000/peserta",
        "Mendaftar secara online melalui tautan panitia"
      ],
      rules: [
        "Peserta merupakan pasangan antara anak dan ayah/pendamping",
        "Memakai pakaian olahraga nyaman dan menutup aurat",
        "Memakai alas kaki aman atau tanpa alas kaki sesuai arena",
        "Pemenang ditentukan dari keberanian, menyelesaikan track, dan kecepatan"
      ],
      detailUrl: "https://docs.google.com/document/d/1rpdb2yCcXZdTulPE6miDe2W5d86M0W8L/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person: Husna Athiyah R (087776736350)"
    },

    {
      id: "tk-mhq",
      name: "MHQ",
      level: ["TK"],
      category: "Keagamaan",
      schedule: "Rabu, 27 Januari 2027",
      desc: "Lomba hafalan surah pendek Al-Qur'an untuk anak usia 4–6 tahun. Menguji kelancaran, tajwid dasar, dan adab membaca Al-Qur'an.",
      detail: "Musabaqah Hifzhil Qur'an (MHQ) TK DTYF 2027 diperuntukkan bagi peserta usia 4–6 tahun. Hafalan wajib: Surah Al-Fatihah dan Al-Ikhlas. Hafalan pilihan dari Surah Adh-Dhuha hingga An-Naas. Terdiri atas babak penyisihan dan babak final (5 peserta terbaik). Peserta boleh didampingi 1 pendamping di atas panggung (hanya berdiri di belakang). Penilaian: Tahfidz (50 poin), Tajwid (30 poin), Fashahah & Adab (20 poin).",
      requirements: [
        "Peserta didik aktif TK/RA, usia 4–6 tahun (dibuktikan Akta Kelahiran)",
        "Biaya pendaftaran Rp25.000/peserta",
        "Transfer ke: Bank Muamalat VA 7406402627000004 (a.n. TK LOMBA MHQ DTYF)"
      ],
      rules: [
        "Hafalan wajib: Surah Al-Fatihah dan Surah Al-Ikhlas",
        "Hafalan pilihan dari Surah Adh-Dhuha hingga An-Naas",
        "Peserta dipanggil berdasarkan nomor undian",
        "Didampingi max 1 pendamping (berdiri di belakang, tidak membantu)",
        "3 jenis pengujian: Surah wajib, Surah pilihan, dan babak final",
        "5 peserta terbaik penyisihan masuk babak final"
      ],
      detailUrl: "https://docs.google.com/document/d/1JMijZckYnryzEUFy-InzcOndCduEeMUq/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person: Husna Athiyah R (087776736350)"
    },

    /* ══════════ SD ══════════ */

    {
      id: "sd-olimpiade-mtk",
      name: "Olimpiade MTK (Kelas 4-6)",
      level: ["SD"],
      category: "Akademik",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Olimpiade akademik bidang Matematika untuk peserta kelas 4–6 SD. Terdiri dari babak penyisihan dan final.",
      detail: "Lomba Olimpiade Matematika DTYF 2027 terdiri dari dua babak (penyisihan dan final) untuk peserta kelas 4–6 SD/sederajat. Kisi-kisi meliputi bilangan, geometri, pola, dan pengolahan data. Lomba dilaksanakan secara tatap muka (onsite).",
      requirements: [
        "Peserta kelas 4, 5, atau 6 SD/sederajat",
        "Biaya pendaftaran Rp65.000/peserta",
        "Transfer ke: Bank Muamalat 7406402627000001 (a.n. YAYASAN DAARUT TAUHID)"
      ],
      rules: [
        "Peserta hanya boleh mengikuti satu bidang olimpiade",
        "Lomba terdiri atas babak penyisihan dan babak final",
        "Dilaksanakan secara tatap muka (onsite)",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1HS_CrdfCwLJigLbrLuj8XXDgA3PDuEYU/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Kisi-kisi lengkap tersedia dalam guidebook resmi"
    },

    {
      id: "sd-olimpiade-ipa",
      name: "Olimpiade IPA (Kelas 4-6)",
      level: ["SD"],
      category: "Akademik",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Olimpiade akademik bidang IPA untuk peserta kelas 4–6 SD. Terdiri dari babak penyisihan dan final.",
      detail: "Lomba Olimpiade IPA DTYF 2027 terdiri dari dua babak (penyisihan dan final) untuk peserta kelas 4–6 SD/sederajat. Kisi-kisi meliputi makhluk hidup, tubuh manusia, energi, dan bumi. Lomba dilaksanakan secara tatap muka (onsite).",
      requirements: [
        "Peserta kelas 4, 5, atau 6 SD/sederajat",
        "Biaya pendaftaran Rp65.000/peserta",
        "Transfer ke: Bank Muamalat 7406402627000001 (a.n. YAYASAN DAARUT TAUHID)"
      ],
      rules: [
        "Peserta hanya boleh mengikuti satu bidang olimpiade",
        "Lomba terdiri atas babak penyisihan dan babak final",
        "Dilaksanakan secara tatap muka (onsite)",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1HS_CrdfCwLJigLbrLuj8XXDgA3PDuEYU/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Kisi-kisi lengkap tersedia dalam guidebook resmi"
    },

    {
      id: "sd-olimpiade-ips",
      name: "Olimpiade IPS (Kelas 4-6)",
      level: ["SD"],
      category: "Akademik",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Olimpiade akademik bidang IPS untuk peserta kelas 4–6 SD. Terdiri dari babak penyisihan dan final.",
      detail: "Lomba Olimpiade IPS DTYF 2027 terdiri dari dua babak (penyisihan dan final) untuk peserta kelas 4–6 SD/sederajat. Kisi-kisi meliputi geografi, sejarah, sosial-budaya, dan ekonomi. Lomba dilaksanakan secara tatap muka (onsite).",
      requirements: [
        "Peserta kelas 4, 5, atau 6 SD/sederajat",
        "Biaya pendaftaran Rp65.000/peserta",
        "Transfer ke: Bank Muamalat 7406402627000001 (a.n. YAYASAN DAARUT TAUHID)"
      ],
      rules: [
        "Peserta hanya boleh mengikuti satu bidang olimpiade",
        "Lomba terdiri atas babak penyisihan dan babak final",
        "Dilaksanakan secara tatap muka (onsite)",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1HS_CrdfCwLJigLbrLuj8XXDgA3PDuEYU/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Kisi-kisi lengkap tersedia dalam guidebook resmi"
    },

    {
      id: "sd-pildacil",
      name: "Pildacil (Kelas 4-6)",
      level: ["SD"],
      category: "Keagamaan",
      schedule: "Selasa, 26 Januari 2027",
      desc: "Lomba ceramah/pidato keislaman untuk siswi kelas 4–6 SD. Peserta menyampaikan pesan dakwah sesuai tema yang ditentukan. Khusus putri. Durasi 5–8 menit.",
      detail: "Pildacil DTYF 2027 adalah lomba pidato da'i cilik khusus putri untuk siswi kelas 4–6 SD/MI. Peserta menyampaikan pidato bertema keislaman (pilihan dari 7 tema yang ditetapkan panitia) dengan durasi minimal 5 menit dan maksimal 8 menit. Teks pidato harus original. Peserta wajib menyerahkan 3 rangkap naskah saat daftar ulang.",
      requirements: [
        "Siswi aktif kelas 4, 5, atau 6 SD/MI sederajat",
        "Khusus putri (tidak bercampur gender)",
        "Biaya pendaftaran Rp65.000/orang",
        "Transfer ke: Bank Muamalat 7406402627000005 (a.n. SD LOMBA PILDACIL DTYF)"
      ],
      rules: [
        "Lomba bersifat individu, khusus putri",
        "Durasi pidato minimal 5 menit, maksimal 8 menit",
        "Tema pilihan: Rajab sebagai Awal Langkah Berprestasi; Bekal Menyambut Ramadhan; Cahaya Al-Qur'an; Menjaga Lisan; Bakti kepada Orang Tua & Guru; Aksi Sedekah; Mengendalikan Amarah",
        "Naskah original, belum pernah dilombakan",
        "Hadir 30 menit sebelum jadwal dan serahkan 3 rangkap naskah"
      ],
      detailUrl: "https://docs.google.com/document/d/1c9P2nGSK30FYxjlxpnyGh8uPr8dr8qTi/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Fasilitas: E-Sertifikat, ID Card, akses Grand Opening DTYF"
    },

    {
      id: "sd-solo-vokal",
      name: "Solo Vokal (Kelas 4-6)",
      level: ["SD"],
      category: "Seni & Kreativitas",
      schedule: "Rabu, 27 Januari 2027",
      desc: "Lomba menyanyi solo khusus siswi kelas 4–6 SD. Membawakan 1 lagu wajib dan 1 lagu pilihan. Penilaian mencakup teknik vokal, penghayatan, dan penampilan panggung.",
      detail: "Solo Vokal DTYF 2027 diperuntukkan bagi siswi kelas 4–6 SD/MI. Peserta membawakan 2 lagu: 1 lagu wajib (pilihan dari 'Kembara Cahaya' atau 'Khalifah Penjaga Bumi') dan 1 lagu pilihan dari daftar panitia. Durasi penampilan maksimal 12 menit. Musik pengiring berupa minus one (MP3/WAV).",
      requirements: [
        "Siswi kelas 4–6 SD/MI sederajat",
        "Biaya pendaftaran Rp65.000/orang",
        "Transfer ke: Bank Muamalat VA 7406402627000010 (a.n. SD LOMBA SOLO VOCAL DTYF)"
      ],
      rules: [
        "Membawakan 2 lagu: 1 wajib + 1 pilihan",
        "Lagu wajib: Kembara Cahaya atau Khalifah Penjaga Bumi",
        "Lagu pilihan: Perahu Laju, Anganku Serta, Lihatlah Lebih Dekat, atau Berani Bermimpi",
        "Durasi penampilan maksimal 12 menit",
        "Dilarang playback vokal, auto-tune, atau lip-sync"
      ],
      detailUrl: "https://docs.google.com/document/d/1L3APBB3Ky1qgeeq5xoQzqbFlYGJ3-3oa/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Link minus one lagu wajib: https://bit.ly/LaguWajibDTYF2627"
    },

    {
      id: "sd-mhq",
      name: "MHQ (Kelas 4-6)",
      level: ["SD"],
      category: "Keagamaan",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Musabaqah Hifzhil Qur'an (MHQ) untuk siswa kelas 4–6 SD. Hafalan Juz 30. Empat bentuk soal: membaca surah, sambung ayat, melanjutkan hafalan, dan menebak nama surah. Terbuka untuk putra dan putri.",
      detail: "Lomba MHQ DTYF 2027 menggunakan sistem Musabaqah Hifzhil Qur'an, dilaksanakan secara individu. Materi hafalan Juz 30. Empat bentuk soal: (1) Membacakan surah, (2) Sambung ayat, (3) Melanjutkan hafalan, (4) Menebak nama surah. Penilaian: kelancaran hafalan, ketepatan ayat, tajwid, dan makharijul huruf. Peserta putra dan putri.",
      requirements: [
        "Siswa/i aktif kelas 4–6 SD/MI sederajat",
        "Terbuka untuk putra dan putri",
        "Biaya pendaftaran Rp65.000/peserta"
      ],
      rules: [
        "Lomba individu, putra dan putri",
        "Materi hafalan: Juz 30",
        "Penilaian: kelancaran hafalan, ketepatan ayat, tajwid, makharijul huruf"
      ],
      detailUrl: "https://docs.google.com/document/d/1RyZTx3eoZT2ejSjjVipqQkyf6AfsBJsO/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Fasilitas: E-Sertifikat, ID Card, akses Grand Opening"
    },

    {
      id: "sd-futsal",
      name: "Lomba Futsal",
      level: ["SD"],
      category: "Olahraga",
      schedule: "23–28 Januari 2027",
      desc: "Kompetisi futsal antarpelajar SD/MI putra kategori kelas 3–4 dan 5–6. Setiap sekolah maksimal 1 tim (kecuali tuan rumah), maksimal 14 pemain + 1–2 official/pelatih. Kuota 16 tim per kategori; jika kuota tidak terpenuhi akan digabung.",
      detail: "Lomba Futsal DTYF 2027 untuk jenjang SD/MI putra dengan dua kategori: kelas 3–4 dan kelas 5–6. Setiap pertandingan dimainkan 5 pemain inti termasuk kiper + maksimal 9 pemain cadangan. Durasi pertandingan 2×10 menit (penyisihan) dan 2×15 menit (semifinal dan final). Sistem pertandingan ditentukan berdasarkan jumlah tim terdaftar. Tim yang tidak hadir sesuai batas waktu dinyatakan WO dan lawan menang 3–0. Peserta wajib mengikuti Grand Opening dan Grand Closing.",
      requirements: [
        "Peserta merupakan siswa aktif SD/MI/sederajat, putra",
        "Setiap sekolah mengirimkan maksimal 1 tim, kecuali tuan rumah",
        "Setiap tim terdiri dari maksimal 14 pemain + 1–2 official/pelatih",
        "Wajib mengumpulkan kartu pelajar/biodata rapor dan surat rekomendasi sekolah",
        "Pemain hanya diperbolehkan membela satu sekolah",
        "Kuota 16 tim kelas 3–4 dan 16 tim kelas 5–6; jika kuota tidak terpenuhi akan digabung",
        "Biaya pendaftaran Rp300.000/tim",
        "Deposit Rp150.000/tim",
        "Transfer ke: Bank Muamalat 740640262700011 a.n. SD LOMBA FUTSAL DTYF",
        "Pendaftaran ditutup 15 Januari 2027"
      ],
      rules: [
        "Setiap pertandingan dimainkan 5 pemain inti termasuk kiper, maksimal 9 pemain cadangan",
        "Jersey bernomor, sepatu futsal, legging, dan shin guard wajib; tanpa legging dan shin guard tidak diperbolehkan bermain",
        "Kartu kuning: denda Rp25.000",
        "Kartu merah: denda Rp50.000 dan harus meninggalkan 1 pertandingan",
        "Tim yang tidak hadir sesuai batas waktu dinyatakan WO; lawan menang 3–0",
        "Keputusan wasit selama pertandingan bersifat mutlak",
        "Peserta wajib mengikuti Grand Opening dan Grand Closing",
        "Technical Meeting wajib dihadiri perwakilan setiap tim"
      ],
      detailUrl: "https://docs.google.com/document/d/1GDJC6UHbwAhl4ye7tfzbqqIptNEP-czS/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Technical Meeting: Sabtu, 16 Januari 2027 via Zoom. Contact Person: PJ Lomba Civitas (0821-4104-3056 – Pak Azmil), PJ Humas Santri (0831-5754-2820 – DTYF), PJ Lomba Santri (0856-9716-1374 – Syabil)."
    },

    {
      id: "sd-pencak-silat",
      name: "Pencak Silat",
      level: ["SD"],
      category: "Olahraga",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Kompetisi pencak silat tingkat SD sederajat se-Jawa Barat untuk mengembangkan potensi atlet muda, sportivitas, dan prestasi melalui kategori tanding dan seni.",
      detail: "DT Youth Festival Cabor Pencak Silat 2027 merupakan kompetisi pencak silat yang diselenggarakan di ECO Pesantren Daarut Tauhiid. Perlombaan terbagi menjadi kelompok usia pemula dan usia prestasi (Usia Dini I, Usia Dini II). Pendaftaran dilakukan secara kolektif melalui sistem IndoSilat.",
      requirements: [
        "Peserta merupakan atlet pencak silat tingkat SD/sederajat se-Jawa Barat",
        "Melakukan pendaftaran kontingen melalui https://indosilat.com",
        "Membawa surat keterangan sehat dan izin orang tua"
      ],
      rules: [
        "Pertandingan dibagi menjadi kelompok usia pemula dan usia prestasi",
        "Kategori tanding menggunakan pembagian kelas berdasarkan berat badan",
        "Kategori seni meliputi Tunggal Putra, Tunggal Putri, Tangan Kosong, dan Bersenjata"
      ],
      detailUrl: "https://drive.google.com/file/d/1PhwJp-hVh9PsM9tCNc_U_3OOk8LEN0EF/view?usp=drive_link",
      registrationUrl: "https://indosilat.com",
      note: "Biaya pendaftaran: Tanding Rp300.000/atlet, Tunggal Rp300.000/atlet. Pembayaran kolektif per kontingen."
    },

    {
      id: "sd-panahan",
      name: "Lomba Panahan",
      level: ["SD"],
      category: "Olahraga",
      schedule: "Ahad, 24 Januari 2027",
      desc: "Lomba panahan Horsebow untuk pelajar SD. Kategori SD kelas 1–3 (5 m) dan SD kelas 3–5 (10 m). Menggunakan busur tradisional tanpa alat bidik modern.",
      detail: "Panahan Horsebow DTYF 2027 berlangsung di Lapangan Dome Daarus Sunnah MQ Equestrian. Kategori: Horsebow SD kelas 1,2,3 (jarak 5 m) dan Horsebow SD kelas 3,4,5 (jarak 10 m). Babak kualifikasi dan eliminasi: 1 rambahan percobaan + 5 rambahan penilaian; 6 anak panah dalam quiver. Face target 70×70 cm.",
      requirements: [
        "Peserta mewakili sekolah atau umum",
        "Peserta SD/MI",
        "Biaya pendaftaran Rp100.000/peserta",
        "Transfer ke Bank Muamalat: 7406402627000013 (SD HORSEBOW ARCHERY DTYF)"
      ],
      rules: [
        "SD kelas 1–3: jarak 5 m; SD kelas 3–5: jarak 10 m",
        "Kualifikasi/eliminasi: 1 rambahan percobaan + 5 rambahan penilaian",
        "1 bantalan target diisi 2 peserta",
        "Busur satu bagian utuh; alat bantu bidik dilarang"
      ],
      detailUrl: "https://docs.google.com/document/d/1xSiG6U1OUNXNw2N0ROw2gSZskjuDv796/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person: Pak Naufal (087837138837)"
    },

    /* ══════════ SMP ══════════ */

    {
      id: "smp-lcc",
      name: "Lomba Cerdas Cermat",
      level: ["SMP"],
      category: "Akademik",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Kompetisi cerdas cermat beregu (3 orang) untuk siswa SMP. Tiga babak: penyisihan (cerdas cermat digital), semifinal (memory match game), dan final (sistem lelang poin).",
      detail: "LCC DTYF 2027 diikuti oleh kelompok 3 orang dari sekolah yang sama. Tiga babak: (1) Penyisihan – cerdas cermat digital, (2) Semifinal – Memory Match Game, (3) Final – sistem lelang poin. Materi: pengetahuan umum, Agama Islam, sains & teknologi, sejarah & budaya.",
      requirements: [
        "Siswa/i aktif SMP/MTs sederajat",
        "Kelompok 3 orang dari sekolah yang sama",
        "Biaya pendaftaran Rp165.000/tim"
      ],
      rules: [
        "Kelompok terdiri dari 3 orang dari sekolah yang sama",
        "Poin tidak diakumulasi antar babak (kecuali modal awal final)",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1gZLCpcIteAi6sQvzKlREAGw0Cbz1XZMt/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "smp-mmq",
      name: "Lomba MMQ",
      level: ["SMP"],
      category: "Keagamaan",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Lomba Musabaqah Murottal Al-Qur'an (MMQ) individu untuk siswa SMP putra dan putri. Membaca Al-Qur'an secara tartil dengan mengutamakan ketepatan tajwid dan kejelasan makharijul huruf.",
      detail: "MMQ DTYF 2027 jenjang SMP/sederajat adalah lomba membaca Al-Qur'an secara tartil dengan mengutamakan ketepatan hukum bacaan (tajwid) dan kejelasan pelafalan huruf (makharijul huruf), serta berfokus pada bacaan bertempo sedang, fasih, serta kekhidmatan ayat-ayat Al-Qur'an. Dilaksanakan secara individu, peserta putra dan putri.",
      requirements: [
        "Siswa/i aktif SMP/sederajat (putra/putri)",
        "Biaya pendaftaran Rp80.000/orang",
        "Transfer ke: Bank Danamon 007700202067 (a.n. YAYASAN DAARUT TAUHIID)"
      ],
      rules: [
        "Lomba individu, putra/putri",
        "Penilaian: tajwid, makharijul huruf, fashahah, irama tilawah"
      ],
      detailUrl: "https://docs.google.com/document/d/1WmO3Cr_c-lyRcY9VamJpxoGQxzpPqmDJMvaSR4oY_5w/edit?usp=sharing",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "smp-mhq",
      name: "Lomba MHQ",
      level: ["SMP"],
      category: "Keagamaan",
      schedule: "Sabtu, 23 Januari 2027",
      desc: "Lomba Musabaqah Hifzhil Qur'an (MHQ) individu untuk siswa/siswi SMP/sederajat. Materi hafalan Juz 30 dan Juz 29 dengan empat bentuk soal dari dewan juri.",
      detail: "MHQ DTYF 2027 jenjang SMP/sederajat dilaksanakan secara individu. Materi hafalan Juz 30 dan Juz 29. Empat bentuk soal: (1) Membaca surah yang ditetapkan panitia dan Juz 30 atau Juz 29, (2) Sambung ayat, (3) Melanjutkan hafalan surah sesuai instruksi penguji, (4) Menebak nama surah berdasarkan potongan ayat kemudian melanjutkan bacaan. Penilaian meliputi kelancaran hafalan (25%), ketepatan ayat dan urutan hafalan (25%), tajwid (25%), serta makharijul huruf (25%).",
      requirements: [
        "Peserta merupakan siswa/siswi SMP/sederajat yang masih aktif",
        "Melampirkan kartu pelajar sebagai bukti identitas siswa",
        "Melampirkan surat rekomendasi dari kepala sekolah",
        "Mendaftar melalui formulir online panitia: https://bit.ly/Pendaftaran-DTYF2027",
        "Biaya pendaftaran Rp75.000/orang",
        "Transfer ke: Bank Muamalat 7406402027000016 a.n. SMP LOMBA MHQ DTYF",
        "Mengunggah bukti transfer JPG/PNG/JPEG yang jelas",
        "Wajib mengikuti akun Instagram resmi @sekolahdtindonesia dan @dtyfestival",
        "Pendaftaran dibuka 10 Desember 2026 – 15 Januari 2027"
      ],
      rules: [
        "Lomba individu untuk siswa/siswi SMP/sederajat",
        "Materi hafalan: Juz 30 dan Juz 29",
        "Empat bentuk soal: membaca surah, sambung ayat, lanjut surat, tebak surah dan lanjutkan ayat",
        "Penilaian: kelancaran hafalan 25%, ketepatan ayat dan urutan 25%, tajwid 25%, makharijul huruf 25%",
        "Peserta dilarang membawa catatan, buku hafalan, atau alat bantu lain",
        "Peserta dilarang menerima bantuan, bisikan, kode, atau petunjuk jawaban",
        "Peserta dilarang menggunakan perangkat komunikasi/elektronik untuk mencari jawaban",
        "Keputusan dewan juri bersifat final dan tidak dapat diganggu gugat"
      ],
      detailUrl: "https://docs.google.com/document/d/175pSih5mJKLt9pbvP_II0Z5uqGX8nB8wGp_QYBahNMY/edit",
      registrationUrl: "https://bit.ly/Pendaftaran-DTYF2027",
      note: "Technical Meeting: Sabtu, 16 Januari 2027 (online). Pelaksanaan: Aula RKB SMA DT Putri Gegerkalong. Contact Person: PJ Lomba MHQ Civitas (Yayan) 085294474535; Humas DTYF (Husna) 087776736350. Catatan: guidebook menulis 'Rabu, 23 Januari 2027', tetapi 23 Januari 2027 jatuh pada Sabtu—cek ulang ke panitia."
    },

    {
      id: "smp-storytelling",
      name: "Lomba Story Telling",
      level: ["SMP"],
      category: "Seni & Kreativitas",
      schedule: "Selasa, 26 Januari 2027",
      desc: "Lomba bercerita (storytelling) dalam bahasa Inggris secara beregu 3 orang untuk siswa SMP. Durasi 5–10 menit. Naskah orisinal.",
      detail: "Storytelling Competition DTYF 2027 untuk siswa SMP. Lomba beregu (3 orang, putra/putri/campuran) dengan penyampaian cerita dalam bahasa Inggris. Durasi minimal 5 menit dan maksimal 10 menit. Biaya Rp165.000/grup.",
      requirements: [
        "Siswa SMP/sederajat yang aktif",
        "Grup 3 orang (putra/putri/campuran)",
        "Biaya pendaftaran Rp165.000/grup"
      ],
      rules: [
        "Lomba beregu (3 orang)",
        "Cerita disampaikan dalam bahasa Inggris",
        "Naskah orisinal, belum pernah dilombakan"
      ],
      detailUrl: "https://docs.google.com/document/d/1V-hE0Tp_0HiDG-l721PJ9L1-AKGRj4gFsFR7Dz1QI5g/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "smp-nasyid",
      name: "Lomba Nasyid",
      level: ["SMP"],
      category: "Seni & Kreativitas",
      schedule: "Rabu, 27 Januari 2027",
      desc: "Lomba nasyid/grup vokal 5 orang khusus siswi SMP. Membawakan lagu islami/bertema positif dan dapat didukung iringan musik. Khusus grup putri.",
      detail: "Nasyid/Grup Vokal DTYF 2027 jenjang SMP diikuti oleh grup 5 orang siswi (tidak boleh campuran gender). Membawakan lagu islami atau bertema positif. Biaya Rp165.000/grup. Peserta wajib menutup aurat.",
      requirements: [
        "Siswi aktif SMP/MTs sederajat",
        "Grup 5 orang, hanya perempuan",
        "Biaya pendaftaran Rp165.000/grup",
        "Transfer ke: Bank Muamalat 7406402627000018 (a.n. SMP LOMBA NASYID DTYF)"
      ],
      rules: [
        "Grup 5 orang, khusus putri",
        "Lagu bernuansa islami",
        "Dapat didukung oleh iringan musik"
      ],
      detailUrl: "https://docs.google.com/document/d/1HrHmyO4llG7AETKG43_jaZ_TRjfl7Z0n/edit",
      registrationUrl: "https://docs.google.com/forms/d/17EB9-thVPwl5Ke0TwExgHxJAv1EUjK17swcCbTbm7y0/edit",
      note: "Format konfirmasi WA: NasyidSMP_NamaSekolah_JumlahTim_NamaPengirim"
    },

    {
      id: "smp-ilustrasi-digital",
      name: "Lomba Ilustrasi Digital",
      level: ["SMP"],
      category: "Teknologi & Digital",
      schedule: "Selasa, 26 Januari 2027 (Offline)",
      desc: "Lomba desain grafis digital individu untuk siswa SMP. Karya berupa ilustrasi digital orisinal tanpa AI. Tema: Unstoppable Youth: Berani Bergerak, Berani Berdampak.",
      detail: "Lomba Ilustrasi Digital DTYF 2027 untuk siswa SMP/MTs. Peserta membuat ilustrasi digital menggunakan aplikasi desain. Karya orisinal, tidak menggunakan AI. Kuota maksimal 50 peserta. Biaya Rp75.000.",
      requirements: [
        "Siswa/i SMP/MTs/sederajat yang masih aktif",
        "Biaya pendaftaran Rp75.000/peserta",
        "Transfer ke: Bank Muamalat 7406402627000019 (a.n. SMP Lomba Ilustrasi Digital DTYF)"
      ],
      rules: [
        "Lomba individu, 1 karya per peserta",
        "Karya orisinal, tidak menggunakan AI",
        "Dilarang menggunakan template instan"
      ],
      detailUrl: "https://docs.google.com/document/d/1-uVw92cIjGwm3M5RiwhoLf6T5Es_Iqsv9sXXY3XG0Ig/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Kuota terbatas 50 peserta"
    },

    {
      id: "smp-reels",
      name: "Lomba Reels",
      level: ["SMP"],
      category: "Teknologi & Digital",
      schedule: "Online; Closing ceremony offline (pemenang)",
      desc: "Lomba pembuatan konten video Reels secara beregu (3 orang) untuk siswa SMP. Karya orisinal tanpa AI atau template jadi.",
      detail: "Lomba Reels DTYF 2027 untuk siswa SMP. Kelompok 3 orang (putra, putri, atau campuran). Konten orisinal tanpa AI atau template jadi. Biaya Rp35.000/grup.",
      requirements: [
        "Siswa SMP/sederajat yang aktif",
        "Kelompok 3 orang (putra/putri/campuran)",
        "Biaya pendaftaran Rp35.000/grup",
        "Transfer ke: Bank Danamon 007700202067 (a.n. YAYASAN DAARUT TAUHIID)"
      ],
      rules: [
        "Kelompok 3 orang, 1 karya per kelompok",
        "Tanpa AI atau template jadi",
        "Closing ceremony offline hanya untuk pemenang"
      ],
      detailUrl: "https://docs.google.com/document/d/1QsZWkbpRTKVpYDX6R1zsyUw2IHfGjWFw0yUmsDhaYHg/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Pendaftaran dibuka 10 Desember 2026 – 15 Januari 2027"
    },

    {
      id: "smp-fotografi",
      name: "Lomba Fotografi",
      level: ["SMP"],
      category: "Seni & Kreativitas",
      schedule: "Penilaian online; Closing ceremony offline",
      desc: "Lomba foto individu untuk siswa SMP. Setiap peserta mengirimkan 3 karya terbaik dengan tema Inovasi dan Eksplorasi Potensi.",
      detail: "Lomba Fotografi DTYF 2027 untuk siswa SMP/sederajat. Peserta boleh menggunakan kamera DSLR/Mirrorless atau kamera HP. Editing sebatas penyesuaian warna. Karya orisinal, tidak menggunakan AI.",
      requirements: [
        "Siswa/i SMP/sederajat yang masih aktif",
        "Karya orisinal, tidak menggunakan AI",
        "Kuota minimal 20 peserta"
      ],
      rules: [
        "Lomba individu, mengirimkan 3 karya foto terbaik",
        "Editing hanya penyesuaian warna, kontras, pencahayaan",
        "Karya belum pernah dipublikasikan"
      ],
      detailUrl: "https://docs.google.com/document/d/1UngmmtomALdM_QPceWrB6tZMjSR0UKxG/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Closing ceremony dihadiri para pemenang secara offline"
    },

    {
      id: "smp-futsal",
      name: "Lomba Futsal",
      level: ["SMP"],
      category: "Olahraga",
      schedule: "23–28 Januari 2027",
      desc: "Kompetisi futsal antarpelajar tingkat SMP putra. Setiap sekolah maksimal 1 tim (kecuali tuan rumah), maksimal 14 pemain + 1–2 official/pelatih. Kuota 32 tim.",
      detail: "Lomba Futsal DTYF 2027 diikuti oleh peserta SMP putra. Setiap pertandingan dimainkan 5 pemain inti termasuk kiper + maksimal 9 pemain cadangan. Durasi pertandingan 2×10 menit (penyisihan) dan 2×15 menit (semifinal dan final). Tim yang tidak hadir sesuai batas waktu dinyatakan WO dan lawan menang 3–0. Peserta wajib mengikuti Grand Opening dan Grand Closing.",
      requirements: [
        "Peserta siswa aktif SMP/sederajat, putra",
        "Setiap sekolah mengirimkan maksimal 1 tim, kecuali tuan rumah",
        "Setiap tim: maks 14 pemain + 1–2 official/pelatih",
        "Wajib mengumpulkan kartu pelajar/biodata rapor dan surat rekomendasi sekolah",
        "Pemain hanya diperbolehkan membela satu sekolah",
        "Biaya pendaftaran Rp400.000/tim",
        "Deposit Rp150.000/tim",
        "Transfer ke: Bank Muamalat 740640262700022 a.n. SMP LOMBA FUTSAL DTYF",
        "Pendaftaran ditutup 15 Januari 2027"
      ],
      rules: [
        "5 pemain inti termasuk kiper, maks 9 cadangan",
        "Jersey bernomor, sepatu futsal, legging, dan shin guard wajib; tanpa legging dan shin guard tidak diperbolehkan bermain",
        "Kartu kuning: denda Rp25.000; Kartu merah: denda Rp50.000 + absen 1 pertandingan",
        "Tim yang tidak hadir sesuai batas waktu dinyatakan WO; lawan menang 3–0",
        "Keputusan wasit bersifat mutlak",
        "Peserta wajib mengikuti Grand Opening dan Grand Closing"
      ],
      detailUrl: "https://docs.google.com/document/d/1VhcnYpC4sTqhNEkaGkYOEFX0Y2bzQUk0/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Technical Meeting: Sabtu, 16 Januari 2027 via Zoom. Contact Person: PJ Lomba Civitas (0821-4104-3056 – Pak Azmil), PJ Humas Santri (0831-5754-2820 – DTYF), PJ Lomba Santri (0856-9716-1374 – Syabil)."
    },

    {
      id: "smp-pencak-silat",
      name: "Lomba Pencak Silat",
      level: ["SMP"],
      category: "Olahraga",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Kompetisi pencak silat tingkat SMP sederajat se-Jawa Barat untuk mengembangkan potensi atlet muda, sportivitas, dan prestasi.",
      detail: "DT Youth Festival Cabor Pencak Silat 2027 untuk tingkat SMP. Perlombaan terbagi menjadi kelompok usia Pra Remaja (11-14 tahun). Pendaftaran dilakukan secara kolektif melalui sistem IndoSilat.",
      requirements: [
        "Peserta merupakan atlet pencak silat tingkat SMP/sederajat se-Jawa Barat",
        "Melakukan pendaftaran kontingen melalui https://indosilat.com",
        "Membawa surat keterangan sehat dan izin orang tua"
      ],
      rules: [
        "Kategori tanding menggunakan pembagian kelas berdasarkan berat badan",
        "Kategori seni meliputi Tunggal Putra, Tunggal Putri, Tangan Kosong, dan Bersenjata"
      ],
      detailUrl: "https://drive.google.com/file/d/1tvUaYDRZxNWpQqLqKitzn-6pIEP6zUDw/view?usp=drive_link",
      registrationUrl: "https://indosilat.com",
      note: "Pembayaran kolektif per kontingen. Biaya menyesuaikan kategori."
    },

    {
      id: "smp-robot",
      name: "Lomba Robotik",
      level: ["SMP"],
      category: "Teknologi & Digital",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Kompetisi robotik beregu 2 orang untuk siswa SMP. Robot Line Follower mengikuti garis pada lintasan secara otomatis.",
      detail: "Lomba Robotik DTYF 2027 untuk siswa SMP. Setiap tim 2 orang, 1 tim per sekolah dengan 1 pendamping. Robot adalah Line Follower. Biaya Rp125.000/tim.",
      requirements: [
        "Siswa aktif SMP/MTs sederajat",
        "Tim terdiri dari 2 orang, 1 tim per sekolah",
        "Biaya pendaftaran Rp125.000/tim",
        "Transfer ke: Bank Danamon 007700202067 (a.n. YAYASAN DAARUT TAUHIID)"
      ],
      rules: [
        "Tim terdiri dari 2 orang",
        "Robot harus Line Follower otomatis",
        "Robot tidak boleh membahayakan peserta"
      ],
      detailUrl: "https://docs.google.com/document/d/12DyNjHdHVtINJHiBMr-K83QkunY96-M6/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "smp-panahan",
      name: "Lomba Panahan",
      level: ["SMP"],
      category: "Olahraga",
      schedule: "Ahad, 24 Januari 2027",
      desc: "Lomba panahan Horsebow untuk pelajar SMP. Kategori SMP (15 m; final 20 m). Menggunakan busur tradisional tanpa alat bidik modern.",
      detail: "Panahan Horsebow DTYF 2027 berlangsung di Lapangan Dome Daarus Sunnah MQ Equestrian. Kategori: Horsebow SMP (jarak 15 m; final 20 m). Babak kualifikasi dan eliminasi: 1 rambahan percobaan + 5 rambahan penilaian.",
      requirements: [
        "Peserta mewakili sekolah atau umum",
        "Peserta SMP/sederajat",
        "Biaya pendaftaran Rp100.000/peserta",
        "Transfer ke Bank Muamalat: 7406402627000025 (SMP HORSEBOW ARCHERY DTYF)"
      ],
      rules: [
        "SMP: jarak 15 m; final SMP: 20 m",
        "Kualifikasi/eliminasi: 1 rambahan percobaan + 5 rambahan penilaian",
        "1 bantalan target diisi 2 peserta",
        "Alat bantu bidik dilarang"
      ],
      detailUrl: "https://docs.google.com/document/d/1xSiG6U1OUNXNw2N0ROw2gSZskjuDv796/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person: Pak Naufal (087837138837)"
    },

    /* ══════════ SMA/K ══════════ */

    {
      id: "sma-ilustrasi-digital",
      name: "Lomba Ilustrasi Digital",
      level: ["SMA/K"],
      category: "Teknologi & Digital",
      schedule: "Akan diumumkan panitia",
      desc: "Kompetisi visualisasi gagasan dan kajian edukatif berbasis nilai-nilai Al-Qur’an dalam bentuk postingan Instagram berslide (carousel).",
      detail: "Lomba Infografis Digital DTYF 2027 merupakan kompetisi visualisasi gagasan berbasis nilai-nilai Al-Qur’an dalam bentuk postingan Instagram berslide (carousel) bagi peserta didik tingkat SMA/SMK/MA sederajat. Lomba ini menjadi bagian dari induk Lomba Ilustrasi Digital.",
      requirements: [
        "Peserta didik aktif SMA/SMK/MA sederajat",
        "Peserta putra/putri",
        "Mendaftar melalui tautan resmi panitia"
      ],
      rules: [
        "Karya berupa postingan Instagram berslide (carousel)",
        "Visualisasi gagasan berbasis nilai-nilai Al-Qur’an"
      ],
      detailUrl: "https://docs.google.com/document/d/1zfRir_ZOL5AS2b3Fberx-Hq7I1K0TPV3/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Nama lomba mengikuti guidebook: Lomba Infografis Digital."
    },

    {
      id: "sma-mhq",
      name: "Lomba MHQ",
      level: ["SMA/K"],
      category: "Keagamaan",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Lomba hafalan Al-Qur'an khusus siswi SMA/SMK/MA. Materi Juz 26–30 (5 Juz). Sistem sambung ayat. Khusus putri.",
      detail: "MHQ DTYF 2027 jenjang SMA untuk siswi (khusus putri). Materi hafalan Juz 26 sampai Juz 30 (5 juz). Setiap peserta mendapat 5 soal sambung ayat. Biaya Rp80.000.",
      requirements: [
        "Pelajar putri aktif SMA/MA/SMK sederajat",
        "Khusus putri",
        "Biaya pendaftaran Rp80.000/siswi",
        "Transfer ke: Bank Danamon 007700202067 (a.n. YAYASAN DAARUT TAUHIID)"
      ],
      rules: [
        "Lomba individu, khusus putri",
        "Materi: Juz 26 s.d. Juz 30 (5 juz)",
        "5 soal sambung ayat"
      ],
      detailUrl: "https://docs.google.com/document/d/19K6jYIet1w1SfxM_uOGwPuy4jMceclhJg9nn4T80I5c/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "sma-speech",
      name: "Lomba Speech",
      level: ["SMA/K"],
      category: "Seni & Kreativitas",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Kompetisi pidato bahasa Inggris individu untuk siswa SMA/SMK/MA. Tema: 'Youth Voices, Real Changes'. Durasi 3–5 menit.",
      detail: "English Speech Competition DTYF 2027 untuk siswa SMA/SMK/MA (putra/putri). Durasi pidato 3–5 menit. Biaya Rp65.000/peserta.",
      requirements: [
        "Pelajar aktif SMA/MA/SMK sederajat (putra/putri)",
        "Biaya pendaftaran Rp65.000/peserta",
        "Transfer ke: Bank Muamalat VA 7406402627000026 (a.n. YAYASAN DAARUT TAUHIID)"
      ],
      rules: [
        "Lomba individu",
        "Durasi pidato 3–5 menit",
        "Naskah karya asli peserta, berbahasa Inggris",
        "Tema utama: Youth Voices, Real Changes"
      ],
      detailUrl: "https://docs.google.com/document/d/160-UKjmb5se0T9lBlvrcTy-bHZBvG60Z/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Lokasi: Aula RKB SMA Daarut Tauhiid Pi, Geger Kalong"
    },

    {
      id: "sma-futsal",
      name: "Lomba Futsal",
      level: ["SMA/K"],
      category: "Olahraga",
      schedule: "23–28 Januari 2027",
      desc: "Kompetisi futsal antarpelajar tingkat SMA/SMK putra. Setiap sekolah maksimal 1 tim (kecuali tuan rumah), maksimal 14 pemain + 1–2 official/pelatih. Kuota 32 tim.",
      detail: "Lomba Futsal DTYF 2027 diikuti oleh peserta SMA/SMK putra. Setiap pertandingan dimainkan 5 pemain inti termasuk kiper + maksimal 9 pemain cadangan. Durasi pertandingan 2×10 menit (penyisihan) dan 2×15 menit (semifinal dan final). Tim yang tidak hadir sesuai batas waktu dinyatakan WO dan lawan menang 3–0. Peserta wajib mengikuti Grand Opening dan Grand Closing.",
      requirements: [
        "Peserta siswa aktif SMA/SMK/sederajat, putra",
        "Setiap sekolah mengirimkan maksimal 1 tim, kecuali tuan rumah",
        "Setiap tim: maks 14 pemain + 1–2 official/pelatih",
        "Wajib mengumpulkan kartu pelajar/biodata rapor dan surat rekomendasi sekolah",
        "Pemain hanya diperbolehkan membela satu sekolah",
        "Biaya pendaftaran Rp400.000/tim",
        "Deposit Rp150.000/tim",
        "Transfer ke: Bank Muamalat 740640262700029 a.n. SMA LOMBA FUTSAL DTYF",
        "Pendaftaran ditutup 15 Januari 2027"
      ],
      rules: [
        "5 pemain inti termasuk kiper, maks 9 cadangan",
        "Jersey bernomor, sepatu futsal, legging, dan shin guard wajib; tanpa legging dan shin guard tidak diperbolehkan bermain",
        "Kartu kuning: denda Rp25.000; Kartu merah: denda Rp50.000 + absen 1 pertandingan",
        "Tim yang tidak hadir sesuai batas waktu dinyatakan WO; lawan menang 3–0",
        "Keputusan wasit bersifat mutlak",
        "Peserta wajib mengikuti Grand Opening dan Grand Closing"
      ],
      detailUrl: "https://docs.google.com/document/d/1tqeA0C1EvUgDTrrF83ryH07ovOGWGsWi/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Technical Meeting: Sabtu, 16 Januari 2027 via Zoom. Contact Person: PJ Lomba Civitas (0821-4104-3056 – Pak Azmil), PJ Humas Santri (0831-5754-2820 – DTYF), PJ Lomba Santri (0856-9716-1374 – Syabil)."
    },

    {
      id: "sma-dai-muda",
      name: "Lomba Da'i Muda",
      level: ["SMA/K"],
      category: "Keagamaan",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Kompetisi ceramah/dakwah individu untuk siswa SMA/SMK/MA. Peserta menyampaikan pesan dakwah Islam dengan tema pilihan. Durasi 5–7 menit.",
      detail: "Da'i Muda DTYF 2027 adalah kompetisi individu menyampaikan dakwah Islam. Peserta memilih 1 dari 7 tema. Durasi 5–7 menit.",
      requirements: [
        "Siswa aktif SMA/MA/SMK sederajat (putra/putri)",
        "Lomba individu",
        "Kartu pelajar atau surat keterangan aktif"
      ],
      rules: [
        "Lomba individu",
        "Durasi 5–7 menit",
        "Harus menggunakan Al-Qur'an atau hadis sebagai landasan"
      ],
      detailUrl: "https://docs.google.com/document/d/1EAvkOLNLS_l0urONHOgAU38bJ5pZrkYj/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "sma-cci",
      name: "LCC PAI",
      level: ["SMA/K"],
      category: "Keagamaan",
      schedule: "Akan diumumkan panitia",
      desc: "Kompetisi adu ketangkasan berpikir dan kecepatan serta menguji wawasan, pemahaman materi Pendidikan Agama Islam.",
      detail: "LCC PAI DTYF 2027 diikuti oleh tim 3 orang SMA/SMK/MA (tim putra atau tim putri). Kuota 26 tim. Tiga babak: Penyisihan, Perebutan Tiket Final, dan Final. Biaya Rp165.000/tim.",
      requirements: [
        "Siswa aktif SMA/MA/SMK sederajat",
        "Tim 3 orang (putra saja atau putri saja)",
        "Biaya pendaftaran Rp165.000/tim"
      ],
      rules: [
        "Tim 3 orang, tidak boleh digantikan",
        "3 babak: Penyisihan → Perebutan Tiket Final → Final"
      ],
      detailUrl: "https://docs.google.com/document/d/1MR0c85fu4t-1raX3XAo7DT8L9Xhi9ucY/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "sma-kaligrafi",
      name: "Lomba Kaligrafi",
      level: ["SMA/K"],
      category: "Seni & Kreativitas",
      schedule: "Rabu, 27 Januari 2027",
      desc: "Lomba menulis kaligrafi Islam (Khat Naskhi) untuk siswa SMA/SMK/MA. Kertas karton plano 61×86 cm disediakan panitia. Durasi maks 3 jam.",
      detail: "Lomba Kaligrafi DTYF 2027 untuk siswa SMA/SMK/MA. Peserta menulis ayat Al-Qur'an pilihan (QS Fushilat:30 atau QS An-Nahl:97) dalam Khat Naskhi. Durasi maksimal 3 jam. Biaya Rp65.000/peserta.",
      requirements: [
        "Siswa aktif SMA/MA/SMK sederajat",
        "Biaya pendaftaran Rp65.000/peserta",
        "Transfer ke: Bank Muamalat 7406402627000032 (a.n. SMA SMK LOMBA KALIGRAFI DTYF)"
      ],
      rules: [
        "Jenis khat: Khat Naskhi",
        "Kertas karton plano 61×86 cm disediakan panitia",
        "Durasi maksimal 3 jam",
        "Dilarang dibantu orang lain"
      ],
      detailUrl: "https://docs.google.com/document/d/10WNih98ijzvzO_6RqjACzV6Nl_PxsjWj/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person DTYF: 083157542820"
    },

    {
      id: "sma-nasyid",
      name: "Lomba Nasyid",
      level: ["SMA/K"],
      category: "Seni & Kreativitas",
      schedule: "Rabu, 27 Januari 2027",
      desc: "Lomba nasyid beregu 5 orang khusus siswi SMA/SMK/MA. Lagu bernuansa islami dan dapat didukung iringan musik. Khusus grup putri.",
      detail: "Nasyid DTYF 2027 jenjang SMA diikuti oleh grup 5 orang siswi SMA/MA/SMK (khusus putri, tidak boleh campuran). Lagu bernuansa islami. Biaya Rp165.000/grup. Peserta wajib menutup aurat.",
      requirements: [
        "Siswi aktif SMA/MA/SMK sederajat",
        "Grup 5 orang, khusus putri",
        "Biaya pendaftaran Rp165.000/grup",
        "Transfer ke: Bank Muamalat VA 7406402627000033 (a.n. SMA SMK LOMBA NASYID DTYF)"
      ],
      rules: [
        "Grup 5 orang, khusus putri (tidak campuran)",
        "Lagu bernuansa islami",
        "Dapat didukung iringan musik"
      ],
      detailUrl: "https://docs.google.com/document/d/1icDcQ8rp7bK5n-UFbPW6y35j-UpAPZYH/edit",
      registrationUrl: "https://docs.google.com/forms/d/17EB9-thVPwl5Ke0TwExgHxJAv1EUjK17swcCbTbm7y0/edit",
      note: "Gender mengikuti guidebook: khusus putri. Catatan: poster sebelumnya menyebut 'Nasyid Putra Putri'—konfirmasi ke panitia."
    }

  ],

  /* ── KONTAK ───────────────────────────────────────────── */
  contacts: [
    { name: "Ustadzah Dini H.", phone: "08112243019" },
    { name: "M. Satria Gigih", phone: "085147303364" },
    { name: "Husna Athiyah", phone: "087776736350" }
  ],
  email: "dtyouthfestival27@gmail.com",

  /* ── MEDIA SOSIAL ──────────────────────────────────────── */
  socials: [
    { name: "Instagram", url: "https://instagram.com/dtyouthfestival27" },
    { name: "TikTok", url: "https://tiktok.com/@dtyouthfestival27" },
    { name: "YouTube", url: "https://youtube.com/@dtyouthfestival27" },
    { name: "Gmail", url: "mailto:dtyouthfestival27@gmail.com" }
  ],

  /* ── FAQ ──────────────────────────────────────────────── */
  faq: [
    {
      q: "Apa itu DT Youth Festival 2027?",
      a: "Festival tahunan Sekolah Daarut Tauhiid Indonesia yang menjadi panggung kreativitas, prestasi, dan karya bermanfaat bagi siswa jenjang TK sampai SMA/K. Tema 2027: Young Spirit, Big Impact!"
    },
    {
      q: "Siapa saja yang dapat mengikuti festival?",
      a: "Peserta dari jenjang TK (usia 3–6 tahun), SD/sederajat, SMP/sederajat, dan SMA/SMK/MA sederajat dari seluruh Indonesia."
    },
    {
      q: "Kapan dan di mana acara berlangsung?",
      a: "Rangkaian acara berlangsung 23–29 Januari 2027 di berbagai kampus Sekolah Daarut Tauhiid Indonesia, Bandung."
    },
    {
      q: "Bagaimana cara mendaftar?",
      a: "Daftar melalui tautan Google Forms di https://bit.ly/PendaftaranDTYF2027. Pendaftaran dibuka 10 Desember 2026 dan ditutup 15 Januari 2027. Technical Meeting dilaksanakan Sabtu 16 Januari 2027 via Zoom."
    },
    {
      q: "Apakah ada biaya pendaftaran?",
      a: "Ya, biaya pendaftaran bervariasi per lomba (mulai Rp15.000 untuk TK hingga Rp400.000 untuk futsal per tim). Detail biaya dan rekening tujuan tercantum pada halaman detail masing-masing lomba."
    },
    {
      q: "Apakah setiap jenjang memiliki perlombaan berbeda?",
      a: "Ya. Ada lomba khusus TK (Mewarnai, MHQ, Ninja Warrior), SD (Olimpiade MTK/IPA/IPS, Pildacil, Solo Vokal, MHQ, Futsal Putra, Pencak Silat, Panahan), SMP (LCC, MMQ, MHQ, Storytelling, Nasyid, Ilustrasi Digital, Reels, Fotografi, Futsal Putra, Pencak Silat, Robotik, Panahan), dan SMA/K (Infografis Digital, MHQ, Speech, Futsal Putra, Da'i Muda, LCC PAI, Kaligrafi, Nasyid Putra Putri)."
    },
    {
      q: "Apakah satu lomba bisa diikuti beberapa jenjang?",
      a: "Ya. Futsal Putra dapat diikuti SD, SMP, dan SMA/K. Panahan SD + SMP. Pencak Silat SD + SMP. Gunakan filter jenjang di bagian Perlombaan."
    },
    {
      q: "Bagaimana cara mengetahui persyaratan lomba?",
      a: "Klik tombol 'Lihat detail' pada kartu lomba untuk melihat deskripsi lengkap, persyaratan, ketentuan, jadwal, dan tombol pendaftaran resmi."
    }
  ]

};