// ================= BANK SOAL 7 MAPEL KELAS 4 =================
const QUESTION_BANK = {
  "IPAS": [
    { id: "IP1", q: "Bagian tumbuhan yang berfungsi menyerap air dan zat hara dari dalam tanah adalah...", opts: ["Akar", "Batang", "Daun", "Bunga"], ans: 0, exp: "Akar menyerap air dan mineral dari tanah serta memperkokoh berdirinya tumbuhan." },
    { id: "IP2", q: "Proses pembuatan makanan pada tumbuhan hijau dengan bantuan cahaya matahari disebut...", opts: ["Respirasi", "Fotosintesis", "Adaptasi", "Evaporasi"], ans: 1, exp: "Fotosintesis terjadi pada daun berklorofil dengan bantuan cahaya matahari, air, dan karbon dioksida." },
    { id: "IP3", q: "Perubahan wujud benda dari cair menjadi gas saat air dipanaskan hingga mendidih disebut...", opts: ["Membeku", "Mencair", "Menguap", "Mengembun"], ans: 2, exp: "Menguap adalah perubahan wujud dari cair menjadi gas akibat menerima kalor/panas." },
    { id: "IP4", q: "Gaya yang menyebabkan buah mangga jatuh ke bawah menuju permukaan bumi adalah gaya...", opts: ["Magnet", "Gravitasi", "Gesek", "Pegas"], ans: 1, exp: "Gaya gravitasi bumi menarik semua benda menuju pusat bumi." },
    { id: "IP5", q: "Perubahan energi yang terjadi pada setrika listrik saat digunakan adalah energi listrik menjadi energi...", opts: ["Gerak", "Bunyi", "Panas", "Cahaya"], ans: 2, exp: "Setrika mengubah energi listrik menjadi energi panas (kalor) untuk merapikan pakaian." }
  ],
  "Bahasa Indonesia": [
    { id: "BI1", q: "Kalimat yang di dalamnya tidak memerlukan objek disebut kalimat...", opts: ["Transitif", "Intransitif", "Tanya", "Perintah"], ans: 1, exp: "Kalimat intransitif hanya berpola S-P atau S-P-K tanpa memerlukan objek (contoh: Adik tertawa)." },
    { id: "BI2", q: "Kata 'lihat' jika diberi awalan me- akan berubah menjadi...", opts: ["Melihat", "Menlihat", "Menglihat", "Memlihat"], ans: 0, exp: "Awalan me- bertemu kata dasar berawalan huruf l menjadi melihat." },
    { id: "BI3", q: "Gagasan utama yang menjadi inti pembahasan dalam sebuah paragraf disebut...", opts: ["Kalimat penjelas", "Ide pokok", "Judul bacaan", "Amanat"], ans: 1, exp: "Ide pokok merupakan gagasan utama yang mendasari terbentuknya sebuah paragraf." },
    { id: "BI4", q: "Tanda baca yang digunakan di akhir kalimat tanya adalah...", opts: ["Titik (.)", "Koma (,)", "Tanda seru (!)", "Tanda tanya (?)"], ans: 3, exp: "Kalimat tanya selalu diakhiri dengan tanda tanya (?)." },
    { id: "BI5", q: "Paragraf yang kalimat utamanya terletak di awal paragraf disebut paragraf...", opts: ["Deduktif", "Induktif", "Campuran", "Naratif"], ans: 0, exp: "Paragraf deduktif diawali pernyataan umum (kalimat utama) lalu diikuti kalimat penjelas." }
  ],
  "Matematika": [
    { id: "MT1", q: "Hasil dari 1.450 + 2.325 adalah...", opts: ["3.775", "3.675", "3.875", "3.785"], ans: 0, exp: "1.450 + 2.325 = 3.775." },
    { id: "MT2", q: "Pecahan yang senilai dengan 1/2 adalah...", opts: ["2/3", "2/4", "3/5", "1/4"], ans: 1, exp: "Pembilang dan penyebut 1/2 dikalikan 2 menghasilkan 2/4." },
    { id: "MT3", q: "Sebuah persegi memiliki panjang sisi 9 cm. Keliling persegi tersebut adalah...", opts: ["18 cm", "27 cm", "36 cm", "81 cm"], ans: 2, exp: "Keliling persegi = 4 × sisi = 4 × 9 cm = 36 cm." },
    { id: "MT4", q: "Bilangan kelipatan 6 yang kurang dari 20 adalah...", opts: ["6, 12, 18", "6, 10, 16", "3, 6, 9", "6, 14, 18"], ans: 0, exp: "Kelipatan 6: 6×1=6, 6×2=12, 6×3=18." },
    { id: "MT5", q: "Bentuk desimal dari pecahan 3/10 adalah...", opts: ["0,03", "0,3", "3,0", "0,13"], ans: 1, exp: "3 dibagi 10 sama dengan 0,3." }
  ],
  "Pendidikan Pancasila": [
    { id: "PP1", q: "Simbol sila keempat Pancasila adalah...", opts: ["Bintang", "Rantai", "Pohon Beringin", "Kepala Banteng"], ans: 3, exp: "Kepala banteng melambangkan sila keempat: Kerakyatan yang dipimpin oleh hikmat kebijaksanaan..." },
    { id: "PP2", q: "Menghargai teman yang berbeda agama saat beribadah merupakan pengamalan Pancasila sila ke-...", opts: ["Satu", "Dua", "Tiga", "Lima"], ans: 0, exp: "Toleransi antarumat beragama sesuai nilai Ketuhanan Yang Maha Esa (Sila ke-1)." },
    { id: "PP3", q: "Segala sesuatu yang harus kita laksanakan dengan penuh tanggung jawab disebut...", opts: ["Hak", "Kewajiban", "Hadiah", "Aturan"], ans: 1, exp: "Kewajiban adalah sesuatu yang wajib dilakukan sebelum menuntut hak." },
    { id: "PP4", q: "Semboyan bangsa Indonesia yang bermakna berbeda-beda tetapi tetap satu jua adalah...", opts: ["Tut Wuri Handayani", "Bhinneka Tunggal Ika", "Ing Ngarsa Sung Tuladha", "Pancasila"], ans: 1, exp: "Bhinneka Tunggal Ika tertulis pada pita yang dicengkeram burung Garuda." },
    { id: "PP5", q: "Pemilihan ketua kelas melalui musyawarah mufakat mencerminkan nilai sila ke-...", opts: ["2", "3", "4", "5"], ans: 2, exp: "Musyawarah untuk mufakat merupakan ciri utama sila keempat Pancasila." }
  ],
  "Seni Tari": [
    { id: "ST1", q: "Unsur utama dalam seni tari adalah...", opts: ["Warna", "Gerak", "Suara", "Garis"], ans: 1, exp: "Gerak tubuh yang ritmis dan ekspresif merupakan unsur utama seni tari." },
    { id: "ST2", q: "Tari Sigeh Penguten merupakan tari tradisional penyambutan tamu yang berasal dari daerah...", opts: ["Lampung", "Bali", "Aceh", "Jawa Barat"], ans: 0, exp: "Tari Sigeh Penguten adalah tarian khas Lampung untuk menyambut tamu kehormatan." },
    { id: "ST3", q: "Garis yang dilalui penari saat melakukan gerak perpindahan tempat di panggung disebut...", opts: ["Properti", "Pola lantai", "Tata rias", "Iringan"], ans: 1, exp: "Pola lantai mengatur formasi dan arah perpindahan penari di atas panggung." },
    { id: "ST4", q: "Benda yang digunakan penari untuk mendukung tarian seperti kipas, selendang, atau piring disebut...", opts: ["Properti tari", "Kostum utama", "Panggung", "Tata lampu"], ans: 0, exp: "Properti tari adalah perlengkapan yang dimainkan penari saat menari." },
    { id: "ST5", q: "Gerakan tari yang dilakukan dengan posisi duduk bersimpuh termasuk level gerak...", opts: ["Tinggi", "Sedang", "Rendah", "Melayang"], ans: 2, exp: "Level rendah dilakukan penari dengan posisi duduk, bersimpuh, atau berbaring di lantai." }
  ],
  "Seni Rupa": [
    { id: "SR1", q: "Warna merah, kuning, dan biru termasuk kelompok warna...", opts: ["Sekunder", "Primer", "Tersier", "Netral"], ans: 1, exp: "Merah, kuning, dan biru adalah warna pokok (primer) yang tidak dihasilkan dari campuran warna lain." },
    { id: "SR2", q: "Campuran antara warna primer merah dan kuning akan menghasilkan warna...", opts: ["Hijau", "Ungu", "Oranye (Jingga)", "Cokelat"], ans: 2, exp: "Merah + kuning menghasilkan warna sekunder oranye/jingga." },
    { id: "SR3", q: "Karya seni rupa yang memiliki ukuran panjang, lebar, dan tinggi (volume) disebut karya...", opts: ["Dua dimensi", "Tiga dimensi", "Satu dimensi", "Sketsa"], ans: 1, exp: "Karya 3 dimensi memiliki ruang/volume dan dapat dilihat dari berbagai arah, seperti patung atau vas." },
    { id: "SR4", q: "Rancangan gambar awal yang dibuat tipis sebelum diwarnai disebut...", opts: ["Mozaik", "Sketsa", "Kolase", "Relief"], ans: 1, exp: "Sketsa adalah gambaran rancangan awal yang masih berupa garis-garis tipis." },
    { id: "SR5", q: "Tekstur permukaan benda yang dapat dirasakan dengan cara diraba disebut tekstur...", opts: ["Semu", "Nyata", "Gelap", "Terang"], ans: 1, exp: "Tekstur nyata memiliki permukaan yang benar-benar terasa kasar atau halus saat disentuh." }
  ],
  "Bahasa Inggris": [
    { id: "EN1", q: "What is the English word for 'Perpustakaan'?", opts: ["Canteen", "Library", "Classroom", "Schoolyard"], ans: 1, exp: "Library artinya perpustakaan, tempat membaca dan meminjam buku." },
    { id: "EN2", q: "Ten plus fifteen equals...", opts: ["Twenty", "Twenty-five", "Thirty", "Fifteen"], ans: 1, exp: "10 (ten) + 15 (fifteen) = 25 (twenty-five)." },
    { id: "EN3", q: "'I am hungry. I want to eat...' — 'Hungry' means...", opts: ["Haus", "Lapar", "Mengantuk", "Senang"], ans: 1, exp: "Hungry berarti lapar, sedangkan thirsty berarti haus." },
    { id: "EN4", q: "We write on the whiteboard using a...", opts: ["Eraser", "Boardmarker", "Ruler", "Bag"], ans: 1, exp: "Boardmarker adalah spidol papan tulis." },
    { id: "EN5", q: "The day after Monday is...", opts: ["Sunday", "Tuesday", "Wednesday", "Friday"], ans: 1, exp: "Setelah hari Senin (Monday) adalah hari Selasa (Tuesday)." }
  ]
};

const SUBJECT_META = {
  "IPAS": { badge: "IPAS", tag: "Sains & Sosial", accent: "#15803d", bg: "#dcfce7" },
  "Bahasa Indonesia": { badge: "B. INDO", tag: "Literasi & Teks", accent: "#b91c1c", bg: "#fee2e2" },
  "Matematika": { badge: "MTK", tag: "Numerasi & Geometri", accent: "#1d4ed8", bg: "#dbeafe" },
  "Pendidikan Pancasila": { badge: "PPKN", tag: "Karakter & Warga Negara", accent: "#b45309", bg: "#fef3c7" },
  "Seni Tari": { badge: "TARI", tag: "Gerak & Budaya Lampung", accent: "#6d28d9", bg: "#ede9fe" },
  "Seni Rupa": { badge: "RUPA", tag: "Warna & Bentuk", accent: "#0f766e", bg: "#ccfbf1" },
  "Bahasa Inggris": { badge: "ENGLISH", tag: "Vocabulary & Daily", accent: "#0369a1", bg: "#e0f2fe" }
};

const DEFAULT_STATE = {
  settings: {
    school: "SD Negeri 2 Bulusari",
    district: "Kec. Bumiratu Nuban, Kab. Lampung Tengah",
    teacher: "Hendri",
    nip: "1234567890",
    user: "hendri",
    pass: "4321",
    appUrl: "",
    firebaseUrl: ""
  },
  students: [
    { id: "B4-001", name: "Ahmad Fauzan", cls: "4A" },
    { id: "B4-002", name: "Aisyah Putri", cls: "4A" },
    { id: "B4-003", name: "Bima Sakti", cls: "4A" },
    { id: "B4-004", name: "Citra Kirana", cls: "4A" },
    { id: "B4-005", name: "Dimas Pratama", cls: "4A" },
    { id: "B4-006", name: "Eka Lestari", cls: "4B" },
    { id: "B4-007", name: "Fajar Nugroho", cls: "4B" },
    { id: "B4-008", name: "Gita Savitri", cls: "4B" },
    { id: "B4-009", name: "Hafiz Ramadhan", cls: "4B" },
    { id: "B4-010", name: "Intan Permata", cls: "4B" }
  ],
  missions: [
    { code: "IPAS-401", subject: "IPAS", title: "PR Bab 1: Tumbuhan & Energi" },
    { code: "MTK-401", subject: "Matematika", title: "PR Bilangan & Bangun Datar" }
  ],
  recaps: [],
  offlineQueue: []
};

function loadState() {
  try {
    const raw = localStorage.getItem("arena_bulusari_pro_v3");
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const parsed = JSON.parse(raw);
    return {
      settings: Object.assign({}, DEFAULT_STATE.settings, parsed.settings || {}),
      students: Array.isArray(parsed.students) ? parsed.students : DEFAULT_STATE.students,
      missions: Array.isArray(parsed.missions) ? parsed.missions : DEFAULT_STATE.missions,
      recaps: Array.isArray(parsed.recaps) ? parsed.recaps : [],
      offlineQueue: Array.isArray(parsed.offlineQueue) ? parsed.offlineQueue : []
    };
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}

function saveState(state) {
  try {
    localStorage.setItem("arena_bulusari_pro_v3", JSON.stringify(state));
  } catch (e) {}
}

function copyTextSafe(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(function() { fallbackCopy(text); });
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
}
