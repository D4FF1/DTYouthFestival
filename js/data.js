/* ============================================================
   DT YOUTH FESTIVAL 2027 — data.js
   Satu-satunya file yang perlu diedit admin.
   Data perlombaan diambil dari guidebook resmi di folder lomba2/.
   ============================================================ */

window.DTYF = {

  /* ── EVENT / COUNTDOWN ──────────────────────────────────── */
  event: {
    startDate: "2027-01-23T08:00:00+07:00",   // ⬅️ target countdown
    dateLabel: "23 Januari 2027 · 08.00 WIB", // ⬅️ label di #factDate
    year: "2027"
  },

  /* ── LEVEL / JENJANG ──────────────────────────────────── */
  levels: ["TK", "SD", "SMP", "SMA/K"],

  /* ── KLASIFIKASI GENDER PERLOMBAAN ─────────────────────── */
  competitionGender: {
    "tk-mewarnai": { gender: ["umum"], genderMode: "open" },
    "tk-mhq": { gender: ["umum"], genderMode: "open" },
    "tk-ninja-3-4": { gender: ["umum"], genderMode: "open" },
    "tk-ninja-5-6": { gender: ["umum"], genderMode: "open" },

    "sd-pildacil": { gender: ["akhwat"], genderMode: "exclusive" },
    "sd-publik-speaking": { gender: ["akhwat"], genderMode: "exclusive" },
    "sd-solo-vokal": { gender: ["akhwat"], genderMode: "exclusive" },
    "sd-tahfidz": { gender: ["akhwat"], genderMode: "exclusive" },
    "sd-futsal": { gender: ["ikhwan"], genderMode: "exclusive" },
    "sd-olimpiade": { gender: ["umum"], genderMode: "open" },
    "sd-smp-panahan": { gender: ["ikhwan", "akhwat"], genderMode: "separate" },

    "smp-nasyid": { gender: ["akhwat"], genderMode: "exclusive" },
    "smp-fotografi": { gender: ["umum"], genderMode: "open" },
    "smp-ilustrasi-digital": { gender: ["umum"], genderMode: "open" },
    "smp-lcc": { gender: ["umum"], genderMode: "open" },
    "smp-mhq": { gender: ["umum"], genderMode: "open" },
    "smp-mmq": { gender: ["ikhwan", "akhwat"], genderMode: "separate" },
    "smp-reels": { gender: ["umum"], genderMode: "mixed" },
    "smp-robot": { gender: ["umum"], genderMode: "open" },
    "smp-storytelling": { gender: ["umum"], genderMode: "mixed" },
    "smp-ground-archery": { gender: ["ikhwan", "akhwat"], genderMode: "separate" },

    "sma-cci": { gender: ["ikhwan", "akhwat"], genderMode: "separate" },
    "sma-dai-muda": { gender: ["umum"], genderMode: "open" },
    "sma-speech": { gender: ["ikhwan", "akhwat"], genderMode: "separate" },
    "sma-kaligrafi": { gender: ["ikhwan", "akhwat"], genderMode: "separate" },
    "sma-mhq": { gender: ["akhwat"], genderMode: "exclusive" },
    "sma-nasyid": { gender: ["umum"], genderMode: "mixed" },
    
    // TAMBAHKAN BARIS INI:
    "silat-dtyf": { gender: ["ikhwan", "akhwat"], genderMode: "separate" }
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
    note: "Technical Meeting dilaksanakan Sabtu, 16 Januari 2027 via Zoom. Acara berlangsung 25–29 Januari 2027 di Kampus Sekolah Daarut Tauhiid Indonesia, Bandung."
  },

  /* ── PERLOMBAAN ───────────────────────────────────────── */
  competitions: [

    /* ══════════ TK ══════════ */

    {
      id: "tk-mewarnai",
      name: "Mewarnai",
      level: ["TK"],
      category: "Seni & Kreativitas",
      schedule: "Senin, 25 Januari 2027",
      desc: "Lomba mewarnai gambar bersama ayah/bunda, menguji kreativitas, kerapian, dan keserasian warna. Khusus peserta usia 4–5 tahun.",
      detail: "Lomba mewarnai DTYF 2027 merupakan kompetisi kolaborasi antara anak dan orang tua/pendamping. Peserta berusia 4–5 tahun dan dilaksanakan secara tatap muka (onsite). Kertas gambar disediakan panitia; peserta membawa meja lipat dan krayon sendiri. Durasi pengerjaan 50 menit (15 menit anak, 15 menit orang tua, 20 menit bersama). Penilaian meliputi kolaborasi, kreativitas, kerapian, keserasian warna, dan keindahan karya.",
      requirements: [
        "Peserta berusia 4–5 tahun (anak RA/TK)",
        "Didampingi orang tua atau pendamping",
        "Biaya pendaftaran Rp15.000/peserta",
        "Mendaftar secara online melalui tautan panitia",
        "Konfirmasi pendaftaran melalui WhatsApp panitia"
      ],
      rules: [
        "Lomba berupa kolaborasi anak dan ayah/bunda",
        "Peserta wajib membawa meja lipat sendiri",
        "Peserta wajib membawa perlengkapan mewarnai (krayon) sendiri",
        "Kertas gambar disediakan panitia",
        "Durasi pengerjaan 50 menit total",
        "Peserta wajib berpakaian rapi, sopan, dan menutup aurat",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1YGI0_Z3IXfa9FYFPuNHv8LTb5W7s7Cz_/edit#heading=h.9n2h01zi9foh",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person: Husna Athiyah R (087776736350)"
    },

    {
      id: "tk-mhq",
      name: "Hafalan Surah Pendek (MHQ)",
      level: ["TK"],
      category: "Keagamaan",
      schedule: "Rabu, 27 Januari 2027",
      desc: "Lomba hafalan surah pendek Al-Qur'an untuk anak usia 4–6 tahun. Menguji kelancaran, tajwid dasar, dan adab membaca Al-Qur'an.",
      detail: "Musabaqah Hifzhil Qur'an (MHQ) TK DTYF 2027 diperuntukkan bagi peserta usia 4–6 tahun. Hafalan wajib: Surah Al-Fatihah dan Al-Ikhlas. Hafalan pilihan dari: Surah Adh-Dhuha hingga An-Naas. Perlombaan terdiri atas babak penyisihan dan babak final (5 peserta terbaik). Peserta boleh didampingi 1 pendamping di atas panggung (hanya berdiri di belakang, tidak boleh membantu). Penilaian: Tahfidz (50 poin), Tajwid (30 poin), Fashahah & Adab (20 poin).",
      requirements: [
        "Peserta didik aktif TK/RA, usia 4–6 tahun (dibuktikan Akta Kelahiran)",
        "Biaya pendaftaran Rp25.000/peserta",
        "Transfer ke: Bank Muamalat VA 7406402627000004 (a.n. TK LOMBA MHQ DTYF)",
        "Mengunggah bukti pembayaran melalui Google Form",
        "Mengikuti akun Instagram @sekolahdtindonesia dan @dtyfestival"
      ],
      rules: [
        "Hafalan wajib: Surah Al-Fatihah dan Surah Al-Ikhlas",
        "Hafalan pilihan dari daftar Surah An-Naas s.d. At-Takatsur",
        "Peserta dipanggil berdasarkan nomor undian",
        "Didampingi max 1 pendamping (berdiri di belakang, tidak membantu)",
        "3 jenis pengujian: Surah wajib, Surah pilihan, dan babak final",
        "5 peserta terbaik penyisihan masuk babak final",
        "Keputusan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1JMijZckYnryzEUFy-InzcOndCduEeMUq/edit#heading=h.9n2h01zi9foh",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person: Husna Athiyah R (087776736350)"
    },

    {
      id: "tk-ninja-3-4",
      name: "Ninja Warrior (Usia 3–4 Tahun)",
      level: ["TK"],
      category: "Olahraga",
      schedule: "Senin, 25 Januari 2027",
      desc: "Lomba ketangkasan melewati rintangan bersama ayah/pendamping untuk anak usia 3–4 tahun. Menguji keberanian, keseimbangan, dan kecepatan.",
      detail: "Ninja Warrior DTYF 2027 adalah kompetisi fisik anak yang mengasah keseimbangan, kelincahan, koordinasi, dan kemampuan berpikir taktis. Peserta berusia 3–4 tahun didampingi ayah/pendamping. Pemenang ditentukan dari keberanian, menyelesaikan track, dan kecepatan. Lokasi: Dome Central V Gegerkalong.",
      requirements: [
        "Peserta usia 3–4 tahun, didampingi ayah/pendamping",
        "Biaya pendaftaran Rp15.000/peserta",
        "Mendaftar secara online melalui tautan panitia"
      ],
      rules: [
        "Peserta merupakan pasangan antara anak dan ayah/pendamping",
        "Memakai pakaian olahraga nyaman dan menutup aurat",
        "Memakai alas kaki aman atau tanpa alas kaki sesuai jenis arena",
        "Hadir tepat waktu dan mengikuti tata tertib lomba",
        "Pemenang ditentukan dari keberanian, menyelesaikan track, dan kecepatan",
        "Keputusan juri tidak dapat diganggu gugat"
      ],
      detailUrl: "https://docs.google.com/document/d/1lUIpNou_FX6GQhGs5q3LealXHf2ow0Tl/edit#heading=h.9n2h01zi9foh",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person: Husna Athiyah R (087776736350)"
    },

    {
      id: "tk-ninja-5-6",
      name: "Ninja Warrior (Usia 5–6 Tahun)",
      level: ["TK"],
      category: "Olahraga",
      schedule: "Selasa, 26 Januari 2027",
      desc: "Lomba ketangkasan melewati rintangan bersama ayah/pendamping untuk anak usia 5–6 tahun. Menguji keberanian, keseimbangan, dan kecepatan.",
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
        "Hadir tepat waktu dan mengikuti tata tertib lomba",
        "Pemenang ditentukan dari keberanian, menyelesaikan track, dan kecepatan",
        "Keputusan juri tidak dapat diganggu gugat"
      ],
      detailUrl: "https://docs.google.com/document/d/1rpdb2yCcXZdTulPE6miDe2W5d86M0W8L/edit",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person: Husna Athiyah R (087776736350)"
    },

    /* ══════════ SD ══════════ */

    {
      id: "sd-futsal",
      name: "Futsal",
      level: ["SD", "SMP", "SMA/K"],
      category: "Olahraga",
      schedule: "26–29 Januari 2027",
      desc: "Kompetisi futsal antarpelajar tingkat SD, SMP, dan SMA/K. Setiap tim terdiri dari maksimal 14 pemain. Sistem pertandingan sesuai jumlah tim terdaftar.",
      detail: "Lomba Futsal DTYF 2027 diikuti oleh peserta SD (kelas 3–4 dan 5–6), SMP, dan SMA/K. Setiap pertandingan dimainkan 5 pemain inti + max 9 cadangan. Durasi: 2×10 menit (babak penyisihan), 2×15 menit (semifinal & final). Pemain wajib menggunakan jersey bernomor, sepatu futsal, legging, dan pelindung tulang kering (shin guard). Kuota: 16 tim SD kelas 3–4, 16 tim SD kelas 5–6, 32 tim SMP, 32 tim SMA. Kartu kuning: denda Rp25.000; kartu merah: denda Rp50.000 + absen 1 pertandingan.",
      requirements: [
        "Peserta siswa aktif SD/SMP/SMA sederajat",
        "Maks 1 tim per sekolah (kecuali tuan rumah)",
        "Setiap tim: maks 14 pemain + 1–2 official/pelatih",
        "Biaya pendaftaran: SD Rp300.000 | SMP Rp400.000 | SMA Rp400.000",
        "Deposit Rp150.000/tim",
        "Menyerahkan kartu pelajar/raport dan surat rekomendasi sekolah",
        "Pendaftaran ditutup 15 Januari 2027"
      ],
      rules: [
        "5 pemain inti termasuk kiper, maks 9 cadangan",
        "Jersey bernomor, sepatu futsal, legging, dan shin guard wajib",
        "Durasi babak penyisihan 2×10 menit, final 2×15 menit",
        "Imbang di babak gugur → adu penalti maks 3 penendang",
        "Kartu kuning: denda Rp25.000; Kartu merah: denda Rp50.000 + absen 1 pertandingan",
        "Tim yang tidak hadir 10 menit sebelum kick-off: WO (skor 3–0)",
        "Keputusan wasit bersifat mutlak"
      ],
      detailUrl: "https://docs.google.com/document/d/1RYff4jgRWQ_R7Yed04uuX3fNe52LN48m/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Technical Meeting: Sabtu 16 Januari 2027 via Zoom"
    },

    {
      id: "sd-olimpiade",
      name: "Olimpiade Sains, Matematika & IPS (INMATS)",
      level: ["SD"],
      category: "Akademik",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Olimpiade akademik mencakup tiga bidang: IPA, Matematika, dan IPS. Peserta kelas 4–6 SD memilih salah satu bidang. Terdiri dari babak penyisihan dan final.",
      detail: "Lomba Olimpiade INMATS DTYF 2027 terdiri dari dua babak (penyisihan dan final) untuk peserta kelas 4–6 SD/sederajat. Peserta memilih salah satu bidang: IPA (makhluk hidup, tubuh manusia, energi, bumi), Matematika (bilangan, geometri, pola, pengolahan data), atau IPS (geografi, sejarah, sosial-budaya, ekonomi). Lomba dilaksanakan secara tatap muka (onsite).",
      requirements: [
        "Peserta kelas 4, 5, atau 6 SD/sederajat",
        "Hanya boleh mengikuti satu bidang olimpiade",
        "Biaya pendaftaran Rp65.000/peserta",
        "Transfer ke: Bank Muamalat 7406402627000001 (a.n. YAYASAN DAARUT TAUHID)",
        "Mengunggah kartu pelajar atau surat keterangan aktif",
        "Mendaftar melalui https://bit.ly/PendaftaranDTYF2027"
      ],
      rules: [
        "Peserta hanya boleh mengikuti satu bidang: IPA, Matematika, atau IPS",
        "Lomba terdiri atas babak penyisihan dan babak final",
        "Dilaksanakan secara tatap muka (onsite)",
        "Kisi-kisi soal mencakup materi kelas 4–6 SD sesuai bidang pilihan",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1jK19aytjmEy4NMqB3Nz134cPy2fdI8qU/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Kisi-kisi lengkap tersedia dalam guidebook resmi"
    },

    {
      id: "sd-smp-panahan",
      name: "Panahan Horsebow",
      level: ["SD", "SMP"],
      category: "Olahraga",
      schedule: "Ahad, 24 Januari 2027",
      desc: "Lomba memanah kategori Horsebow untuk pelajar SD dan SMP. Menggunakan busur tradisional (kayu/bambu/komposit) tanpa alat bidik modern. Kategori berdasarkan kelas.",
      detail: "Panahan Horsebow DTYF 2027 berlangsung di Lapangan Dome Daarus Sunnah MQ Equestrian. Kategori: SD kelas 1–3 (jarak 5 m), SD kelas 3–5 (jarak 10 m), SMP (jarak 15 m). Setiap rambahan: 6 anak panah. Babak: Kualifikasi → Eliminasi 15 besar → Aduan 8 besar → Final. Busur: kayu/bambu/komposit, tanpa visir/sight. Anak panah: kayu atau bambu. Target: 70×70 cm dengan pola segitiga 4 sasaran. Thumbring, sarung tangan, dan pelindung lengan diperbolehkan. Wajib menggunakan quiver.",
      requirements: [
        "Peserta SD dan SMP, mewakili sekolah atau umum",
        "Membawa perlengkapan panahan sendiri (sesuai ketentuan Horsebow)",
        "Busur terbuat dari kayu, bambu, atau bahan komposit",
        "Anak panah dari kayu atau bambu (vanes bulu alami/kertas)",
        "Dilarang menggunakan busur dengan visir/alat bidik modern"
      ],
      rules: [
        "SD kls 1–3: jarak 5 m; SD kls 3–5: jarak 10 m; SMP: jarak 15 m",
        "Setiap rambahan: 6 anak panah dalam quiver",
        "1 bantalan target diisi 2 peserta",
        "Babak Kualifikasi → Eliminasi 15 besar → Aduan 8 besar → Final",
        "Shoot-off 1 anak panah bila nilai sama, terdekat ke titik tengah menang",
        "Vanes plastik, shaft karbon/aluminium, dan point broadhead dilarang",
        "Peserta memulai dan berhenti sesuai instruksi panitia"
      ],
      detailUrl: "https://docs.google.com/document/d/1AOwxU4ub2kKS5rVu1HEYcJVltUDIosV7/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Jadwal bisa berubah menyesuaikan jumlah peserta"
    },

    {
      id: "sd-pildacil",
      name: "Pildacil (Pidato Da'i Cilik)",
      level: ["SD"],
      category: "Keagamaan",
      schedule: "Selasa, 26 Januari 2027",
      desc: "Lomba ceramah/pidato keislaman untuk siswi kelas 4–6 SD. Peserta menyampaikan pesan dakwah sesuai tema yang ditentukan. Khusus putri. Durasi 5–8 menit.",
      detail: "Pildacil DTYF 2027 adalah lomba pidato da'i cilik khusus putri untuk siswi kelas 4–6 SD/MI. Peserta menyampaikan pidato bertema keislaman (pilihan dari 8 tema yang ditetapkan panitia) dengan durasi minimal 5 menit dan maksimal 8 menit. Teks pidato harus original. Peserta wajib menyerahkan 3 rangkap naskah saat daftar ulang. Lokasi: Kampus SMP DT Putri.",
      requirements: [
        "Siswi aktif kelas 4, 5, atau 6 SD/MI sederajat",
        "Khusus putri (tidak bercampur gender)",
        "Biaya pendaftaran Rp65.000/orang",
        "Transfer ke: Bank Muamalat 7406402627000005 (a.n. SD LOMBA PILDACIL DTYF)",
        "Menyerahkan 3 rangkap naskah pidato saat daftar ulang",
        "Mendaftar melalui https://bit.ly/PendaftaranDTYF2027"
      ],
      rules: [
        "Lomba bersifat individu, khusus putri",
        "Durasi pidato minimal 5 menit, maksimal 8 menit",
        "Tema pilihan: Rajab sebagai Awal Langkah Berprestasi; Bekal Menyambut Ramadhan; Cahaya Al-Qur'an; Menjaga Lisan; Bakti kepada Orang Tua & Guru; Aksi Sedekah; Mengendalikan Amarah",
        "Naskah original, belum pernah dilombakan",
        "Tidak mengandung unsur SARA atau pornografi",
        "Hadir 30 menit sebelum jadwal dan serahkan 3 rangkap naskah",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1c9P2nGSK30FYxjlxpnyGh8uPr8dr8qTi/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Fasilitas: E-Sertifikat, ID Card, akses Grand Opening DTYF, dokumentasi foto & video"
    },

    {
      id: "sd-publik-speaking",
      name: "Publik Speaking",
      level: ["SD"],
      category: "Seni & Kreativitas",
      schedule: "Selasa, 26 Januari 2027",
      desc: "Lomba berbicara di depan umum dalam bahasa Indonesia untuk siswi SD. Melatih kepercayaan diri dan kemampuan berekspresi. Khusus putri. Durasi 3–7 menit.",
      detail: "Lomba Publik Speaking DTYF 2027 untuk siswi SD/MI. Peserta menyampaikan pidato dalam bahasa Indonesia sesuai tema yang ditentukan dengan durasi minimal 3 menit dan maksimal 7 menit (total waktu di panggung maks 10 menit). Naskah harus original dan belum pernah dilombakan. Peserta wajib menyerahkan 3 rangkap naskah saat daftar ulang.",
      requirements: [
        "Siswi aktif SD/MI sederajat",
        "Khusus putri",
        "Melampirkan kartu pelajar dan surat rekomendasi kepala sekolah (disertai NISN)",
        "Mendaftar secara online"
      ],
      rules: [
        "Lomba bersifat individu, khusus putri",
        "Durasi pidato minimal 3 menit, maksimal 7 menit",
        "Total waktu di panggung maksimal 10 menit",
        "Naskah original, belum pernah dilombakan",
        "Tidak mengandung unsur SARA atau pornografi",
        "Hadir 30 menit sebelum jadwal, serahkan 3 rangkap naskah",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1I5HBS4zZ359IjxUcztfol27l4ycYh8yO/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "sd-solo-vokal",
      name: "Solo Vokal",
      level: ["SD"],
      category: "Seni & Kreativitas",
      schedule: "Rabu, 27 Januari 2027",
      desc: "Lomba menyanyi solo khusus siswi kelas 4–6 SD. Membawakan 1 lagu wajib dan 1 lagu pilihan. Penilaian mencakup teknik vokal, penghayatan, dan penampilan panggung.",
      detail: "Solo Vokal DTYF 2027 diperuntukkan bagi siswi kelas 4–6 SD/MI. Peserta membawakan 2 lagu: 1 lagu wajib (pilihan dari 'Kembara Cahaya' atau 'Khalifah Penjaga Bumi') dan 1 lagu pilihan dari daftar panitia. Durasi penampilan maksimal 12 menit. Musik pengiring berupa minus one (MP3/WAV). Dilarang menggunakan playback vokal, auto-tune, atau lip-sync. Lokasi: Aula Arofah (SMP Putri).",
      requirements: [
        "Siswi kelas 4–6 SD/MI sederajat",
        "Biaya pendaftaran Rp65.000/orang",
        "Transfer ke: Bank Muamalat VA 740640262700010 (a.n. SD LOMBA SOLO VOCAL DTYF)",
        "Mengumpulkan file minus one lagu pilihan (MP3) paling lambat 24 Januari 2027",
        "Mendaftar melalui https://bit.ly/PendaftaranDTYF2027"
      ],
      rules: [
        "Membawakan 2 lagu: 1 wajib + 1 pilihan",
        "Lagu wajib: Kembara Cahaya (OST DTS Festival 2026) atau Khalifah Penjaga Bumi (OST DTS 2025)",
        "Lagu pilihan: Perahu Laju, Anganku Serta (Maissy), Lihatlah Lebih Dekat (Yura Yunita), atau Berani Bermimpi (Naura)",
        "Durasi penampilan maksimal 12 menit",
        "Musik pengiring minus one MP3/WAV, dilarang menyanyi bersama vokal asli",
        "Dilarang playback vokal, auto-tune, atau lip-sync",
        "Tidak boleh memperkenalkan diri sebelum/sesudah tampil",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1L3APBB3Ky1qgeeq5xoQzqbFlYGJ3-3oa/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Link minus one lagu wajib: https://bit.ly/LaguWajibDTYF2627"
    },

    {
      id: "sd-tahfidz",
      name: "Tahfidz / MHQ",
      level: ["SD"],
      category: "Keagamaan",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Musabaqah Hifzhil Qur'an (MHQ) khusus siswi kelas 4–6 SD. Hafalan Juz 30. Empat bentuk soal: membaca surah, sambung ayat, melanjutkan hafalan, dan menebak nama surah.",
      detail: "Lomba Tahfidz/MHQ DTYF 2027 menggunakan sistem Musabaqah Hifzhil Qur'an, dilaksanakan secara individu. Materi hafalan Juz 30. Empat bentuk soal: (1) Membacakan surah yang ditentukan panitia, (2) Sambung ayat berdasarkan potongan dari penguji, (3) Melanjutkan hafalan sesuai instruksi, (4) Menebak nama surah dari potongan ayat lalu melanjutkannya. Penilaian: kelancaran hafalan, ketepatan ayat, tajwid, dan makharijul huruf. Lokasi: Kampus SMP DTBS Putri.",
      requirements: [
        "Siswi aktif kelas 4–6 SD/MI sederajat",
        "Khusus putri",
        "Biaya pendaftaran Rp65.000/siswi",
        "Menyerahkan kartu pelajar atau surat keterangan aktif sekolah",
        "Mengikuti Technical Meeting",
        "Mendaftar melalui https://bit.ly/PendaftaranDTYF2027"
      ],
      rules: [
        "Lomba individu, khusus putri",
        "Materi hafalan: Juz 30",
        "Empat bentuk soal: membaca surah, sambung ayat, lanjut hafalan, tebak nama surah",
        "Penilaian: kelancaran hafalan, ketepatan ayat, tajwid, makharijul huruf",
        "Nilai sama → ditentukan berdasarkan pertimbangan dewan juri",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1RyZTx3eoZT2ejSjjVipqQkyf6AfsBJsO/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Fasilitas: E-Sertifikat, ID Card, akses Grand Opening, dokumentasi"
    },


    {
      id: "silat-dtyf",
      name: "Pencak Silat",
      level: ["SD", "SMP"],
      category: "Olahraga",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Kompetisi pencak silat tingkat SD dan SMP sederajat se-Jawa Barat untuk mengembangkan potensi atlet muda, sportivitas, dan prestasi melalui kategori tanding dan seni.",
      detail: "DT Youth Festival Cabor Pencak Silat 2027 merupakan kompetisi pencak silat yang diselenggarakan pada Kamis, 28 Januari 2027 (08:00 - Selesai) di ECO Pesantren Daarut Tauhiid, Bandung. Perlombaan terbagi menjadi kelompok usia pemula dan usia prestasi, meliputi Usia Dini I (5–8 tahun), Usia Dini II (8–11 tahun), dan Pra Remaja (11–14 tahun). Kategori pertandingan meliputi tanding berdasarkan kelas berat badan serta kategori tunggal putra, tunggal putri, tangan kosong, dan bersenjata. Pendaftaran dilakukan secara kolektif melalui sistem IndoSilat.",
      requirements: [
        "Peserta merupakan atlet pencak silat tingkat SD/SMP sederajat se-Jawa Barat sesuai kelompok usia pertandingan",
        "Melakukan pendaftaran kontingen melalui https://indosilat.com",
        "Mengunggah pas foto atlet",
        "Mengunggah Kartu Keluarga",
        "Mengikuti akun Instagram @dt.youthfest dan akun sponsor",
        "Melakukan pembayaran pendaftaran secara kolektif per tim/kontingen",
        "Mengirimkan bukti pembayaran dan melakukan konfirmasi kepada admin",
        "Official kontingen wajib mengikuti Technical Meeting",
        "Membawa surat izin dan pernyataan orang tua/wali yang ditandatangani di atas materai Rp10.000",
        "Membawa surat keterangan sehat dari puskesmas, dokter, atau klinik yang mencantumkan tinggi badan, berat badan, dan kondisi kesehatan peserta"
      ],
      rules: [
        "Pertandingan dibagi menjadi kelompok usia pemula dan usia prestasi",
        "Kelompok usia meliputi Usia Dini I (5–8 tahun), Usia Dini II (8–11 tahun), dan Pra Remaja (11–14 tahun)",
        "Kategori tanding menggunakan pembagian kelas berdasarkan berat badan",
        "Kategori tanding meliputi kelas Under A, A hingga kelas berikutnya, dan kelas Bebas sesuai kelompok usia",
        "Kategori seni meliputi Tunggal Putra, Tunggal Putri, Tunggal Tangan Kosong, dan Tunggal Bersenjata sesuai kelompok usia",
        "Kategori Usia Dini I menggunakan mekanisme final dan pool maksimal 10 peserta untuk kategori tunggal",
        "Kategori Usia Dini II dan Pra Remaja memiliki mekanisme pertandingan sesuai kelompok pemula dan prestasi",
        "Atlet dianggap resmi terdaftar dalam kuota setelah menyelesaikan pembayaran",
        "Pendaftaran pada nomor pertandingan ditutup apabila kuota telah terpenuhi",
        "Pesilat, official, dan suporter wajib menjaga ketertiban serta kebersihan area pertandingan",
        "Dilarang melakukan tindakan kasar secara verbal maupun nonverbal terhadap wasit, juri, panitia, pesilat, dan official",
        "Dilarang membawa senjata api dan senjata tajam",
        "Dilarang merokok di area venue",
        "Dilarang membuat keributan atau melakukan protes berlebihan yang mengganggu pertandingan",
        "Segala keputusan pertandingan merupakan keputusan mutlak ketua pertandingan dan bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/10WNih98ijzvzO_6RqjACzV6Nl_PxsjWj/edit?usp=drive_link",
      registrationUrl: "https://indosilat.com",
      note: "Contact Person Pendaftaran: Arif Hidayatullah (0822-3062-3272). Informasi Pertandingan: 0878-3711-3107. Penginapan & Tenant: 0838-2777-7005. Biaya pendaftaran: Tanding Rp300.000/atlet, Tunggal Rp300.000/atlet, Ganda Rp600.000/tim, Regu Rp900.000/tim. Pembayaran melalui VA Bank Muamalat 7406402627000023 a.n. SMP LOMBA SILAT DTYF. Pembayaran wajib kolektif per tim/kontingen."
    },


    /* ══════════ SMP ══════════ */

    {
      id: "smp-fotografi",
      name: "Fotografi",
      level: ["SMP"],
      category: "Seni & Kreativitas",
      schedule: "Penilaian online; Closing ceremony offline",
      desc: "Lomba foto individu bertema 'Menumbuhkan Semangat Generasi Muda dalam Berkarya, Berinovasi, dan Menginspirasi Perubahan'. Setiap peserta mengirimkan 3 karya terbaik.",
      detail: "Lomba Fotografi DTYF 2027 untuk siswa SMP/sederajat. Tema: 'Inovasi dan Eksplorasi Potensi'. Peserta boleh menggunakan kamera DSLR/Mirrorless atau kamera HP. Editing diperbolehkan sebatas penyesuaian warna, kontras, dan pencahayaan (tanpa manipulasi objek utama). Setiap peserta mengirimkan 3 karya. Karya orisinal, tidak menggunakan AI, belum pernah dipublikasikan atau menang di lomba sejenis. Minimal 20 peserta mendaftar.",
      requirements: [
        "Siswa/i SMP/sederajat yang masih aktif",
        "Mendaftar melalui formulir online panitia",
        "Mengunggah kartu pelajar atau surat keterangan aktif",
        "Mengunggah surat pernyataan orisinalitas karya",
        "Karya orisinal, tidak menggunakan AI",
        "Kuota minimal 20 peserta"
      ],
      rules: [
        "Lomba individu",
        "Setiap peserta mengirimkan 3 karya foto terbaik",
        "Kamera DSLR/Mirrorless atau HP diperbolehkan",
        "Editing: hanya penyesuaian warna, kontras, pencahayaan",
        "Karya tidak mengandung unsur SARA, kekerasan, atau pornografi",
        "Karya belum pernah dipublikasikan atau menang di lomba sejenis",
        "Panitia berhak mempublikasikan karya dengan kredit pembuat",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1UngmmtomALdM_QPceWrB6tZMjSR0UKxG/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Closing ceremony dihadiri para pemenang secara offline"
    },

    {
      id: "smp-ground-archery",
      name: "Ground Archery (Panahan)",
      level: ["SMP"],
      category: "Olahraga",
      schedule: "Ahad, 24 Januari 2027",
      desc: "Lomba memanah tradisional untuk siswa SMP putra dan putri. Busur tradisional kayu/bambu, tanpa visir. Jarak tembak 15–20 m. Kuota 50 putra + 50 putri.",
      detail: "Ground Archery DTYF 2027 menggunakan busur tradisional (kayu/bambu/komposit) tanpa alat bidik modern. Anak panah dari bambu atau kayu. Face target 70×70 cm dengan pola segitiga 4 sasaran (zona kuning, merah, biru). Skema: Kualifikasi (5 rambahan, 7 anak panah/rambahan, 80 detik) → 8 Besar → 4 Besar Aduan → Final. Sistem aduan: nilai rambahan lebih tinggi = 2 set point; lebih rendah = 0 set point; sama = 1 set point masing-masing. Pemenang: 3 set point pertama.",
      requirements: [
        "Siswa aktif SMP/MTs sederajat (putra dan putri)",
        "Kartu pelajar atau surat keterangan aktif sekolah",
        "Surat rekomendasi kepala sekolah",
        "Memakai pakaian olahraga lengan panjang, celana panjang/legging, jilbab (putri), sepatu tertutup",
        "Peralatan panahan sesuai ketentuan Horsebow/tradisional",
        "WAJIB mengikuti Grand Opening dan Grand Closing"
      ],
      rules: [
        "Busur tradisional kayu/bambu/komposit, tanpa visir/alat bidik modern",
        "Anak panah dari bambu atau kayu",
        "Jarak tembak SMP: 15–20 m (ditentukan saat TM)",
        "Kualifikasi: 5 rambahan × 7 anak panah, 80 detik/rambahan",
        "Babak aduan: 4 rambahan × 4 anak panah, 60 detik/rambahan, 3 set point pertama menang",
        "Kuota 50 putra + 50 putri",
        "Keputusan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1pIPkTt-2uWekxNgYdkEvX6VJmlXZeZNz/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Panduan lengkap tersedia di guidebook resmi"
    },

    {
      id: "smp-ilustrasi-digital",
      name: "Ilustrasi Digital",
      level: ["SMP"],
      category: "Teknologi & Digital",
      schedule: "Penilaian online; Closing ceremony offline",
      desc: "Lomba desain grafis digital individu untuk siswa SMP. Karya berupa ilustrasi digital orisinal tanpa AI, sesuai tema yang diumumkan setelah Technical Meeting.",
      detail: "Lomba Ilustrasi Digital DTYF 2027 untuk siswa SMP/MTs. Peserta membuat ilustrasi digital menggunakan aplikasi desain (Procreate, Adobe Illustrator, dsb). Karya orisinal, tidak menggunakan AI, belum pernah dilombakan. Kuota: maksimal 50 peserta. Biaya pendaftaran Rp75.000. Hak cipta tetap milik peserta; panitia berhak mempublikasikan karya pemenang.",
      requirements: [
        "Siswa/i SMP/MTs/sederajat yang masih aktif",
        "Biaya pendaftaran Rp75.000/peserta",
        "Transfer ke: Bank Muamalat 7406402627000019 (a.n. SMP Lomba Ilustrasi Digital DTYF)",
        "Mengunggah kartu pelajar atau surat keterangan aktif",
        "Mengunggah surat pernyataan orisinalitas karya",
        "Kuota maksimal 50 peserta"
      ],
      rules: [
        "Lomba individu, 1 karya per peserta",
        "Karya orisinal, tidak menggunakan AI",
        "Karya tidak mengandung pornografi atau SARA",
        "Tema diumumkan setelah Technical Meeting",
        "Hak cipta tetap milik peserta",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1-uVw92cIjGwm3M5RiwhoLf6T5Es_Iqsv9sXXY3XG0Ig/edit?usp=drive_link",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Kuota terbatas 50 peserta"
    },

    {
      id: "smp-lcc",
      name: "Lomba Cerdas Cermat (LCC)",
      level: ["SMP"],
      category: "Akademik",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Kompetisi cerdas cermat beregu (3 orang) untuk siswa SMP. Tiga babak: penyisihan (cerdas cermat digital), semifinal (memory match game), dan final (sistem lelang poin).",
      detail: "LCC DTYF 2027 diikuti oleh kelompok 3 orang dari sekolah yang sama. Tiga babak: (1) Penyisihan – cerdas cermat digital, 50% tim lolos; (2) Semifinal – Memory Match Game, 50% tim lolos; (3) Final – sistem lelang poin. Materi: pengetahuan umum, pengetahuan Agama Islam, sains & teknologi, sejarah & budaya Indonesia, kepemimpinan & kreativitas. Biaya Rp165.000/tim.",
      requirements: [
        "Siswa/i aktif SMP/MTs sederajat",
        "Kelompok 3 orang dari sekolah yang sama",
        "1 kelompok per sekolah, setiap peserta hanya 1 kelompok",
        "Biaya pendaftaran Rp165.000/tim",
        "Kartu pelajar dan surat rekomendasi sekolah"
      ],
      rules: [
        "Kelompok terdiri dari 3 orang dari sekolah yang sama",
        "Babak penyisihan: cerdas cermat digital",
        "Babak semifinal: Memory Match Game",
        "Babak final: sistem lelang poin",
        "Poin tidak diakumulasi antar babak (kecuali modal awal final)",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1gZLCpcIteAi6sQvzKlREAGw0Cbz1XZMt/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "smp-mhq",
      name: "Musabaqah Hifzhil Qur'an (MHQ)",
      level: ["SMP"],
      category: "Keagamaan",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Lomba hafalan Al-Qur'an individu untuk siswa SMP. Materi hafalan Juz 30 dan Juz 29. Empat bentuk soal dari dewan juri.",
      detail: "MHQ DTYF 2027 jenjang SMP dilaksanakan secara individu. Materi hafalan Juz 30 dan Juz 29. Empat bentuk soal: (1) Membacakan surah yang ditentukan dari Juz 30/29, (2) Sambung ayat dari potongan yang diberikan penguji, (3) Melanjutkan hafalan surah, (4) Menebak nama surah dari potongan ayat. Penilaian: kelancaran hafalan, ketepatan ayat, tajwid, dan makharijul huruf. Biaya Rp65.000.",
      requirements: [
        "Siswa/i aktif SMP/sederajat",
        "Biaya pendaftaran Rp65.000/orang",
        "Kartu pelajar atau surat keterangan aktif",
        "Surat rekomendasi kepala sekolah",
        "Mendaftar melalui formulir online panitia"
      ],
      rules: [
        "Lomba individu",
        "Materi: Juz 30 dan Juz 29",
        "Empat bentuk soal: membaca surah, sambung ayat, lanjut hafalan, tebak nama surah",
        "Penilaian: kelancaran, ketepatan ayat, tajwid, makharijul huruf",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/175pSih5mJKLt9pbvP_II0Z5uqGX8nB8wGp_QYBahNMY/edit?usp=drive_link",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "smp-mmq",
      name: "Musabaqoh Murottalil Qur'an (MMQ)",
      level: ["SMP"],
      category: "Keagamaan",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Lomba membaca Al-Qur'an dengan tartil (tilawah) secara individu untuk siswa SMP putra dan putri. Penilaian tajwid, makharijul huruf, fashahah, dan irama tilawah.",
      detail: "MMQ DTYF 2027 jenjang SMP adalah perlombaan murottal Al-Qur'an secara individu. Peserta boleh putra/putri. Peserta membawakan bacaan Al-Qur'an dengan memperhatikan tajwid, makharijul huruf, fashahah, dan irama tilawah. Al-Qur'an disediakan panitia. Biaya Rp80.000. Dilaksanakan secara offline di Kampus Sekolah DT.",
      requirements: [
        "Siswa/i aktif SMP/sederajat (putra/putri)",
        "Biaya pendaftaran Rp80.000/orang",
        "Transfer ke: Bank Danamon 007700202067 (a.n. YAYASAN DAARUT TAUHIID)",
        "Kartu pelajar atau surat keterangan aktif",
        "Hadir 30 menit sebelum jadwal"
      ],
      rules: [
        "Lomba individu, putra/putri",
        "Al-Qur'an disediakan panitia",
        "Penilaian: tajwid, makharijul huruf, fashahah, irama tilawah",
        "Dilarang berbuat curang atau mengganggu jalannya lomba",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1mOLk_4hbIaxcbON3K39CL3Y-_oLNYFde1Qr---U7dxs/edit?tab=t.0",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "smp-reels",
      name: "Lomba Reels",
      level: ["SMP"],
      category: "Teknologi & Digital",
      schedule: "Online; Closing ceremony offline (pemenang)",
      desc: "Lomba pembuatan konten video Reels secara beregu (3 orang) untuk siswa SMP. Karya orisinal tanpa AI atau template jadi. Tema diumumkan setelah Technical Meeting.",
      detail: "Lomba Reels DTYF 2027 untuk siswa SMP. Kelompok 3 orang (putra, putri, atau campuran). Lomba dilaksanakan secara online; closing ceremony offline hanya untuk pemenang. Konten orisinal tanpa AI atau template jadi. Boleh menggunakan kamera DSLR/Mirrorless atau HP. Biaya Rp35.000/grup. Karya tidak mengandung pornografi atau SARA.",
      requirements: [
        "Siswa SMP/sederajat yang aktif",
        "Kelompok 3 orang (putra/putri/campuran)",
        "Biaya pendaftaran Rp35.000/grup",
        "Transfer ke: Bank Danamon 007700202067 (a.n. YAYASAN DAARUT TAUHIID)",
        "Mengunggah surat orisinalitas karya",
        "Mendaftar melalui bio Instagram @dtyfestival"
      ],
      rules: [
        "Kelompok 3 orang",
        "1 karya per kelompok",
        "Tanpa AI atau template jadi",
        "Karya tidak mengandung pornografi atau SARA",
        "Tema diumumkan setelah Technical Meeting",
        "Closing ceremony offline hanya untuk pemenang"
      ],
      detailUrl: "https://docs.google.com/document/d/1QsZWkbpRTKVpYDX6R1zsyUw2IHfGjWFw0yUmsDhaYHg/edit?usp=drive_link",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Pendaftaran dibuka 30 November – 15 Januari"
    },

    {
      id: "smp-robot",
      name: "Lomba Robot Line Follower",
      level: ["SMP"],
      category: "Teknologi & Digital",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Kompetisi robotik beregu 2 orang untuk siswa SMP. Robot Line Follower mengikuti garis pada lintasan secara otomatis. Menguji kemampuan merancang, merakit, dan mengoperasikan robot.",
      detail: "Lomba Robotik DTYF 2027 untuk siswa SMP. Setiap tim 2 orang, 1 tim per sekolah dengan 1 pendamping. Robot adalah Line Follower yang mengikuti garis secara otomatis. Peserta membawa robot dan perlengkapan sendiri. Biaya Rp125.000/tim.",
      requirements: [
        "Siswa aktif SMP/MTs sederajat",
        "Tim terdiri dari 2 orang, 1 tim per sekolah",
        "Memiliki 1 pendamping dari sekolah",
        "Biaya pendaftaran Rp125.000/tim",
        "Transfer ke: Bank Danamon 007700202067 (a.n. YAYASAN DAARUT TAUHIID)",
        "Kartu pelajar atau surat keterangan aktif + surat rekomendasi"
      ],
      rules: [
        "Tim terdiri dari 2 orang",
        "Robot harus Line Follower otomatis",
        "Robot tidak boleh membahayakan peserta atau lingkungan",
        "Setiap sekolah hanya mengirimkan 1 tim",
        "Peserta wajib mengikuti Technical Meeting",
        "Keputusan dewan juri bersifat mutlak"
      ],
      detailUrl: "https://docs.google.com/document/d/1aCfmeKPkcNcvS-Bm8C2RWcpSK63RlVRY/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "smp-storytelling",
      name: "Storytelling",
      level: ["SMP"],
      category: "Seni & Kreativitas",
      schedule: "Selasa, 26 Januari 2027",
      desc: "Lomba bercerita (storytelling) secara beregu 3 orang untuk siswa SMP. Durasi 5–10 menit. Naskah orisinal. Terbuka untuk grup putra, putri, maupun campuran.",
      detail: "Storytelling Competition DTYF 2027 untuk siswa SMP. Lomba beregu (3 orang, putra/putri/campuran). Peserta menyampaikan cerita dengan durasi minimal 5 menit dan maksimal 10 menit (total waktu di panggung maks 15 menit). Naskah sesuai tema yang ditentukan panitia. Peserta boleh menggunakan kostum dan properti pendukung. Biaya Rp165.000/grup.",
      requirements: [
        "Siswa SMP/sederajat yang aktif",
        "Grup 3 orang (putra/putri/campuran)",
        "Biaya pendaftaran Rp165.000/grup",
        "Transfer ke: Bank Danamon 007700202067 (a.n. YAYASAN DAARUT TAUHIID)",
        "Kartu pelajar ketiga anggota",
        "Menyerahkan 3 rangkap naskah saat daftar ulang"
      ],
      rules: [
        "Lomba beregu (3 orang)",
        "Durasi 5–10 menit (total di panggung maks 15 menit)",
        "Naskah sesuai tema yang ditentukan panitia",
        "Naskah orisinal, belum pernah dilombakan",
        "Boleh menggunakan kostum dan properti (ramah lingkungan)",
        "Tidak mengandung unsur SARA atau pornografi",
        "Hadir 30 menit sebelum jadwal"
      ],
      detailUrl: "https://docs.google.com/document/d/1V-hE0Tp_0HiDG-l721PJ9L1-AKGRj4gFsFR7Dz1QI5g/edit?usp=drive_link",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "smp-nasyid",
      name: "Nasyid / Grup Vokal",
      level: ["SMP"],
      category: "Seni & Kreativitas",
      schedule: "Rabu, 27 Januari 2027",
      desc: "Lomba nasyid/grup vokal 5 orang khusus siswi SMP. Membawakan lagu islami/bertema positif. Acapella atau instrumen tanpa alat musik. Khusus grup putri.",
      detail: "Nasyid/Grup Vokal DTYF 2027 jenjang SMP diikuti oleh grup 5 orang siswi (tidak boleh campuran gender). Membawakan lagu islami atau bertema positif secara acapella atau dengan instrumen saja (tanpa alat musik). Biaya Rp165.000/grup. Peserta wajib menutup aurat.",
      requirements: [
        "Siswi aktif SMP/MTs sederajat",
        "Grup 5 orang, hanya perempuan",
        "Biaya pendaftaran Rp165.000/grup",
        "Transfer ke: Bank Muamalat 7406402627000018 (a.n. SMP LOMBA NASYID DTYF)",
        "Kartu pelajar atau surat rekomendasi kepala sekolah (disertai NISN)",
        "Konfirmasi via WhatsApp: 087776736350 (Husna Athiya)"
      ],
      rules: [
        "Grup 5 orang, khusus putri (tidak boleh campuran gender)",
        "Lagu bernuansa islami yang mengandung pesan kebaikan",
        "Tidak diperbolehkan menggunakan alat musik (acapella atau instrumen saja)",
        "Peserta wajib menutup aurat",
        "Peserta dipanggil 3 kali tidak hadir → didiskualifikasi",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1HrHmyO4llG7AETKG43_jaZ_TRjfl7Z0n/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://docs.google.com/forms/d/17EB9-thVPwl5Ke0TwExgHxJAv1EUjK17swcCbTbm7y0/edit",
      note: "Format konfirmasi WA: NasyidSMP_NamaSekolah_JumlahTim_NamaPengirim"
    },

    /* ══════════ SMA/K ══════════ */

    {
      id: "sma-cci",
      name: "Cerdas Cermat Islam (CCI)",
      level: ["SMA/K"],
      category: "Keagamaan",
      schedule: "Sabtu, 25 Januari 2027",
      desc: "Kompetisi cerdas cermat beregu 3 orang khusus SMA/SMK/MA. Menguji pengetahuan keislaman: Al-Qur'an, Hadis, Akidah, Fikih, dan Sejarah Islam. 3 babak kompetisi.",
      detail: "CCI DTYF 2027 diikuti oleh tim 3 orang SMA/SMK/MA (tim putra atau tim putri, tidak dicampur). Maks 1 tim putra + 1 tim putri per sekolah. Kuota 26 tim. Tiga babak: (1) Penyisihan – 6 kloter, 4 tim/kloter, 2 tim lolos per kloter; (2) Perebutan Tiket Final – 3 kloter, 1 tim lolos/kloter; (3) Final – 3 tim berebut juara 1–3. Kisi-kisi: Al-Qur'an & Hadis, Akidah & Akhlak, Fikih, Sejarah Kebudayaan Islam, pengetahuan keislaman umum. Biaya Rp165.000/tim.",
      requirements: [
        "Siswa aktif SMA/MA/SMK sederajat",
        "Tim 3 orang (putra saja atau putri saja, tidak dicampur)",
        "Maks 1 tim putra + 1 tim putri per sekolah",
        "Biaya pendaftaran Rp165.000/tim",
        "Kartu pelajar atau surat keterangan aktif + surat rekomendasi sekolah",
        "Kuota 26 tim",
        "WAJIB mengikuti Grand Opening dan Grand Closing"
      ],
      rules: [
        "Tim 3 orang, tidak boleh digantikan (pergantian = gugur)",
        "3 babak: Penyisihan → Perebutan Tiket Final → Final",
        "Waktu tunggu 3 menit setelah pemanggilan",
        "Pakaian sopan dan menutup aurat",
        "Keputusan juri bersifat mutlak"
      ],
      detailUrl: "https://docs.google.com/document/d/1PDx4Vtw4YF6XfduRwwS6nKZ6sPAC9nCeR/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "sma-dai-muda",
      name: "Da'i Muda",
      level: ["SMA/K"],
      category: "Keagamaan",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Kompetisi ceramah/dakwah individu untuk siswa SMA/SMK/MA. Peserta menyampaikan pesan dakwah Islam dengan tema pilihan. Durasi 5–7 menit. Putra dan putri.",
      detail: "Da'i Muda DTYF 2027 adalah kompetisi individu menyampaikan dakwah Islam di hadapan dewan juri. Peserta memilih 1 dari 7 tema yang disediakan panitia. Durasi 5–7 menit. Peserta harus menggunakan Al-Qur'an atau hadis sebagai landasan materi. Penilaian: ketepatan materi, kelancaran berbicara, retorika, artikulasi, dan adab.",
      requirements: [
        "Siswa aktif SMA/MA/SMK sederajat (putra/putri)",
        "Lomba individu",
        "Mendaftar melalui formulir online panitia",
        "Kartu pelajar atau surat keterangan aktif",
        "Surat rekomendasi kepala sekolah",
        "Hadir sesuai jadwal dan mengambil nomor urut saat registrasi"
      ],
      rules: [
        "Lomba individu",
        "Durasi 5–7 menit",
        "Tema: Rajab sebagai Awal Langkah Berprestasi; Bekal Menyambut Ramadhan; Cahaya Al-Qur'an; Menjaga Lisan; Bakti kepada Orang Tua & Guru; Aksi Sedekah; Mengendalikan Amarah",
        "Harus menggunakan Al-Qur'an atau hadis sebagai landasan",
        "Tidak boleh dibantu atau diberi teks selama tampil",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1EAvkOLNLS_l0urONHOgAU38bJ5pZrkYj/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "sma-mhq",
      name: "Musabaqah Hifzhil Qur'an (MHQ)",
      level: ["SMA/K"],
      category: "Keagamaan",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Lomba hafalan Al-Qur'an khusus siswi SMA/SMK/MA. Materi Juz 26–30 (5 Juz). Sistem sambung ayat. Durasi penampilan maksimal 10 menit per peserta. Khusus putri.",
      detail: "MHQ DTYF 2027 jenjang SMA untuk siswi (khusus putri). Materi hafalan Juz 26 sampai Juz 30 (5 juz). Setiap peserta mendapat 5 soal sambung ayat (1 soal per juz). Waktu penampilan maksimal 10 menit. Penilaian: kekuatan hafalan, tajwid, fashahah & makharijul huruf, adab, dan kualitas suara. Biaya Rp80.000.",
      requirements: [
        "Pelajar putri aktif SMA/MA/SMK sederajat",
        "Khusus putri",
        "Menguasai hafalan Juz 26–30",
        "Biaya pendaftaran Rp80.000/siswi",
        "Transfer ke: Bank Danamon 007700202067 (a.n. YAYASAN DAARUT TAUHIID)",
        "Kartu pelajar + surat rekomendasi kepala sekolah"
      ],
      rules: [
        "Lomba individu, khusus putri",
        "Materi: Juz 26 s.d. Juz 30 (5 juz)",
        "5 soal sambung ayat (1 dari masing-masing juz)",
        "Durasi penampilan maksimal 10 menit",
        "Penilaian: hafalan, tajwid, fashahah, makharijul huruf, adab, suara",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/19K6jYIet1w1SfxM_uOGwPuy4jMceclhJg9nn4T80I5c/edit?usp=drive_link",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: ""
    },

    {
      id: "sma-nasyid",
      name: "Nasyid",
      level: ["SMA/K"],
      category: "Seni & Kreativitas",
      schedule: "Rabu, 27 Januari 2027",
      desc: "Lomba nasyid beregu 5 orang untuk siswa SMA/SMK/MA. Lagu bernuansa islami secara acapella atau instrumen. Anggota boleh campuran putra-putri (menjaga syariat).",
      detail: "Nasyid DTYF 2027 jenjang SMA diikuti oleh grup 5 orang SMA/MA/SMK. Anggota boleh campuran putra-putri (menjaga tata aturan syariat). Setiap sekolah boleh mengirim lebih dari 1 kelompok. Lagu bernuansa islami yang mengandung pesan kebaikan, dakwah, motivasi, atau nilai-nilai keislaman. Tidak boleh menggunakan alat musik (acapella atau instrumen saja). Aransemen kreatif diperbolehkan. Biaya Rp165.000/grup.",
      requirements: [
        "Siswa/i aktif SMA/MA/SMK sederajat",
        "Grup 5 orang (boleh campuran putra-putri, menjaga syariat)",
        "Semua anggota dari jenjang SMA/MA/SMK",
        "Biaya pendaftaran Rp165.000/grup",
        "Transfer ke: Bank Muamalat VA 7406402627000033 (a.n. SMA SMK LOMBA NASYID DTYF)",
        "Kartu pelajar atau surat keterangan aktif"
      ],
      rules: [
        "Grup 5 orang, boleh campuran (menjaga syariat)",
        "Lagu bernuansa islami",
        "Tanpa alat musik (acapella atau instrumen saja)",
        "Aransemen kreatif diperbolehkan",
        "Urutan tampil ditentukan panitia",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1icDcQ8rp7bK5n-UFbPW6y35j-UpAPZYH/edit?usp=drive_link&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://docs.google.com/forms/d/17EB9-thVPwl5Ke0TwExgHxJAv1EUjK17swcCbTbm7y0/edit",
      note: ""
    },

    {
      id: "sma-speech",
      name: "English Speech",
      level: ["SMA/K"],
      category: "Seni & Kreativitas",
      schedule: "Kamis, 28 Januari 2027",
      desc: "Kompetisi pidato bahasa Inggris individu untuk siswa SMA/SMK/MA putra dan putri. Tema: 'Youth Voices, Real Changes'. Durasi 3–5 menit. Naskah karya sendiri.",
      detail: "English Speech Competition DTYF 2027 untuk siswa SMA/SMK/MA (putra/putri). Lomba individu, dilaksanakan secara offline di Aula RKB SMA Daarut Tauhiid Pi, Geger Kalong. Durasi pidato 3–5 menit. Waktu dihitung mulai kata pertama (salam, perkenalan, penutup termasuk durasi). Naskah karya asli peserta (pendampingan guru diperbolehkan sebatas arahan). Biaya Rp65.000/peserta. Subtema: Youth Leadership & Social Responsibility; Digital Citizenship; Small Actions for a Greener Future; Embracing Diversity, Building Unity.",
      requirements: [
        "Pelajar aktif SMA/MA/SMK sederajat (putra/putri)",
        "Lomba individu",
        "Biaya pendaftaran Rp65.000/peserta",
        "Transfer ke: Bank Muamalat VA 7406402627000026 (a.n. YAYASAN DAARUT TAUHIID)",
        "Kartu pelajar + surat rekomendasi kepala sekolah",
        "Mendaftar melalui formulir online panitia",
        "Mengikuti Technical Meeting Sabtu 16 Januari 2027 via Zoom"
      ],
      rules: [
        "Lomba individu",
        "Durasi pidato 3–5 menit (salam, perkenalan, penutup termasuk dalam durasi)",
        "Melebihi waktu 30 detik dari batas → dihentikan",
        "Naskah karya asli peserta, berbahasa Inggris",
        "Tema utama: Youth Voices, Real Changes",
        "Subtema pilihan dari 4 subtema yang ditetapkan panitia",
        "Pakaian sopan, rapi, sesuai syariat Islam",
        "Keputusan dewan juri bersifat final"
      ],
      detailUrl: "https://docs.google.com/document/d/1ax0TIz4zEj3cyYXudBz4oO7P4uqk81avCXnUzFxyffQ/edit?usp=drive_link",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Lokasi: Aula RKB SMA Daarut Tauhiid Pi, Geger Kalong"
    },

    {
      id: "sma-kaligrafi",
      name: "Kaligrafi",
      level: ["SMA/K"],
      category: "Seni & Kreativitas",
      schedule: "Rabu, 27 Januari 2027",
      desc: "Lomba menulis kaligrafi Islam (Khat Naskhi) untuk siswa SMA/SMK/MA. Ayat Al-Qur'an dipilih dari 2 pilihan. Kertas karton plano 61×86 cm disediakan panitia. Durasi maks 3 jam.",
      detail: "Lomba Kaligrafi DTYF 2027 untuk siswa SMA/SMK/MA (putra dan putri, maks 1 peserta putra & 1 putri per sekolah). Peserta menulis ayat Al-Qur'an pilihan (QS Fushilat:30 atau QS An-Nahl:97) dalam Khat Naskhi pada kertas karton plano 61×86 cm (disediakan panitia). Peserta wajib membawa Al-Qur'an masing-masing. Pewarnaan dengan cat air, krayon, atau spidol. Boleh menghiasi dengan bingkai. Durasi maksimal 3 jam. Penilaian dilakukan serentak oleh juri.",
      requirements: [
        "Siswa aktif SMA/MA/SMK sederajat",
        "Maks 1 peserta putra + 1 peserta putri per sekolah",
        "Biaya pendaftaran Rp65.000/peserta",
        "Transfer ke: Bank Muamalat 7406402627000032 (a.n. SMA SMK LOMBA KALIGRAFI DTYF)",
        "Kartu pelajar/biodata raport + surat rekomendasi sekolah",
        "Kuota 20 peserta",
        "WAJIB mengikuti Grand Opening dan Grand Closing"
      ],
      rules: [
        "Lomba individu (putra/putri terpisah)",
        "Jenis khat: Khat Naskhi",
        "Kertas karton plano 61×86 cm disediakan panitia",
        "Pilihan ayat: QS Fushilat:30 atau QS An-Nahl:97",
        "Peserta wajib membawa Al-Qur'an dan peralatan sendiri (selain karton)",
        "Pewarnaan: cat air, krayon, atau spidol. Boleh dihiasi bingkai",
        "Durasi maksimal 3 jam (pengurangan 3 poin jika melebihi)",
        "5 peserta pertama yang selesai di bawah durasi maksimal mendapat tambahan poin 3,3,2,2,1",
        "Dilarang dibantu orang lain atau menggunakan alat cetak/stempel",
        "Keputusan juri bersifat mutlak"
      ],
      detailUrl: "https://docs.google.com/document/d/1iBVuK0cTpl8ZMzC4Pe-nuYSpZjY3jn7r/edit?usp=sharing&ouid=114538050403537288406&rtpof=true&sd=true",
      registrationUrl: "https://bit.ly/PendaftaranDTYF2027",
      note: "Contact Person DTYF: 083157542820"
    }

  ],

  /* ── KONTAK ───────────────────────────────────────────── */
  contacts: [
    { name: "Humas DTYF (Ustadzah Dini H.)", phone: "08112243019" },
    { name: "Humas DTYF (M. Satria Gigih)", phone: "085147303364" },
    { name: "Humas DTYF (Husna Athiyah)", phone: "087776736350" }
  ],
  email: "dtyouthfestival27@gmail.com",

  /* ── MEDIA SOSIAL ──────────────────────────────────────── */
  socials: [
    { name: "Instagram", url: "https://instagram.com/dtyouthfestival" },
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
      a: "Peserta dari jenjang TK (usia 3–6 tahun), SD (kelas 4–6), SMP, dan SMA/SMK/MA dari seluruh Indonesia. Ketentuan detail tiap lomba dapat dilihat di bagian Perlombaan."
    },
    {
      q: "Kapan dan di mana acara berlangsung?",
      a: "Acara berlangsung 25–29 Januari 2027 di berbagai kampus Sekolah Daarut Tauhiid Indonesia, Bandung (Dome Central V Gegerkalong, SD DT, SMP DTBS Putri, Aula Arofah, dan Dome Daarus Sunnah MQ Equestrian)."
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
      a: "Ya. Ada lomba khusus TK (Mewarnai, MHQ, Ninja Warrior), SD (Olimpiade INMATS, Pildacil, Solo Vokal, Tahfidz, Futsal, Panahan), SMP (LCC, MHQ, MMQ, Fotografi, Ilustrasi Digital, Robot, Reels, Storytelling, Nasyid, Ground Archery, Futsal), dan SMA/K (CCI, Da'i Muda, MHQ, MMQ Inovatif, Nasyid, English Speech, Kaligrafi, Futsal). Futsal dan Panahan bisa diikuti lintas jenjang."
    },
    {
      q: "Apakah satu lomba bisa diikuti beberapa jenjang?",
      a: "Ya. Futsal dapat diikuti SD, SMP, dan SMA/K. Panahan Horsebow SD + SMP. Gunakan filter jenjang di bagian Perlombaan untuk melihat daftar lomba yang sesuai dengan jenjang Anda."
    },
    {
      q: "Bagaimana cara mengetahui persyaratan lomba?",
      a: "Klik tombol 'Lihat detail' pada kartu lomba untuk melihat deskripsi lengkap, persyaratan, ketentuan, jadwal, dan tombol pendaftaran resmi."
    }
  ]

};