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

// ================= STATE & STORAGE =================
const DEFAULT_STATE = {
  settings: {
    school: "SD Negeri 2 Bulusari",
    district: "Kecamatan Bumiratu Nuban, Kabupaten Lampung Tengah",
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

function loadInitialState() {
  try {
    const raw = localStorage.getItem("arena_bulusari_v2");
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

let appState = loadInitialState();
let isOnline = navigator.onLine;
let currentStudent = null;
let currentSession = null;
let selectedDetailRecord = null;

function saveState() {
  try {
    localStorage.setItem("arena_bulusari_v2", JSON.stringify(appState));
  } catch (e) {}
}

function copyTextSafe(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(function() {
      fallbackCopyText(text);
    });
  } else {
    fallbackCopyText(text);
  }
}

function fallbackCopyText(text) {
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

// ================= INIT & URL PARAMS =================
function initApp() {
  applyIdentityUI();
  updateNetUI();
  parseUrlMission();
  updateQueueBanner();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function() {});
  }
  if (appState.settings.firebaseUrl && isOnline) {
    fetchFirebaseRecaps();
  }
}

function applyIdentityUI() {
  document.getElementById("hdrSchoolName").textContent = appState.settings.school;
  document.getElementById("tchHeaderInfo").textContent = appState.settings.school + " — " + appState.settings.teacher;
  document.getElementById("printSchool").textContent = appState.settings.school.toUpperCase();
  document.getElementById("printDistrict").textContent = appState.settings.district;
  document.getElementById("printTeacherName").textContent = appState.settings.teacher;
  document.getElementById("printTeacherNip").textContent = "NIP. " + appState.settings.nip;
}

function parseUrlMission() {
  const params = new URLSearchParams(window.location.search);
  const mCode = params.get("misi");
  if (mCode) {
    document.getElementById("inputMissionCode").value = mCode.toUpperCase();
  }
  if (window.location.hash && window.location.hash.indexOf("#pack=") === 0) {
    try {
      const raw = decodeURIComponent(window.location.hash.replace("#pack=", ""));
      const pack = JSON.parse(atob(raw));
      if (pack.m) {
        const exists = appState.missions.find(function(x) { return x.code === pack.m.code; });
        if (!exists) appState.missions.push(pack.m);
        document.getElementById("inputMissionCode").value = pack.m.code;
        document.getElementById("missionBanner").classList.remove("hidden");
        document.getElementById("missionBannerTitle").textContent = pack.m.code + " — " + pack.m.subject + ": " + pack.m.title;
      }
      if (Array.isArray(pack.s)) {
        pack.s.forEach(function(st) {
          if (!appState.students.find(function(x) { return x.id === st.id; })) {
            appState.students.push(st);
          }
        });
      }
      saveState();
    } catch (e) {}
  }
}

// ================= NETWORK & FIREBASE SYNC =================
window.addEventListener("online", function() { isOnline = true; updateNetUI(); syncOfflineQueue(); });
window.addEventListener("offline", function() { isOnline = false; updateNetUI(); });

function toggleNetMode() {
  isOnline = !isOnline;
  updateNetUI();
  if (isOnline) syncOfflineQueue();
}

function updateNetUI() {
  const btn = document.getElementById("netStatusBtn");
  const txt = document.getElementById("netText");
  if (isOnline) {
    btn.className = "px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 bg-emerald-600 text-white shadow-sm";
    txt.textContent = "Online";
  } else {
    btn.className = "px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 bg-amber-500 text-white shadow-sm";
    txt.textContent = "Offline";
  }
}

function updateQueueBanner() {
  const box = document.getElementById("offlineQueueBox");
  const cnt = document.getElementById("queueCount");
  if (appState.offlineQueue.length > 0) {
    box.classList.remove("hidden");
    cnt.textContent = appState.offlineQueue.length;
  } else {
    box.classList.add("hidden");
  }
}

async function pushRecordToCloud(record) {
  const fb = (appState.settings.firebaseUrl || "").trim().replace(/\/$/, "");
  if (!fb || !isOnline) return false;
  try {
    const res = await fetch(fb + "/recaps/" + record.uid + ".json", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record)
    });
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function fetchFirebaseRecaps() {
  const fb = (appState.settings.firebaseUrl || "").trim().replace(/\/$/, "");
  if (!fb || !isOnline) return;
  try {
    const res = await fetch(fb + "/recaps.json");
    const data = await res.json();
    if (data && typeof data === "object") {
      Object.values(data).forEach(function(item) {
        if (item && item.uid && !appState.recaps.find(function(r) { return r.uid === item.uid; })) {
          appState.recaps.push(item);
        }
      });
      saveState();
      renderRecapTable();
    }
  } catch (e) {}
}

async function syncOfflineQueue() {
  if (!isOnline || appState.offlineQueue.length === 0) return;
  const remaining = [];
  for (let i = 0; i < appState.offlineQueue.length; i++) {
    const rec = appState.offlineQueue[i];
    if (!appState.recaps.find(function(r) { return r.uid === rec.uid; })) {
      appState.recaps.push(rec);
    }
    const ok = await pushRecordToCloud(rec);
    if (!ok && appState.settings.firebaseUrl) remaining.push(rec);
  }
  appState.offlineQueue = remaining;
  saveState();
  updateQueueBanner();
  alert("Sinkronisasi nilai selesai!");
}

// ================= STUDENT VERIFICATION & FLOW =================
function normalizeId(val) {
  let clean = val.trim().toUpperCase().replace(/\s+/g, "");
  if (/^B4\d{3}$/.test(clean)) clean = clean.slice(0, 2) + "-" + clean.slice(2);
  return clean;
}

function lookupStudentId() {
  const raw = document.getElementById("inputStudentId").value;
  const norm = normalizeId(raw);
  const found = appState.students.find(function(s) { return s.id === norm; });
  const card = document.getElementById("verifiedStudentCard");
  const fb = document.getElementById("idFeedback");
  if (found) {
    currentStudent = found;
    card.classList.remove("hidden");
    document.getElementById("verifiedName").textContent = found.name;
    document.getElementById("verifiedClass").textContent = "ID: " + found.id + " • Kelas " + found.cls;
    fb.textContent = "ID Siswa cocok dengan data Wali Kelas.";
    fb.className = "text-xs mt-1.5 text-emerald-700 font-semibold";
  } else {
    currentStudent = null;
    card.classList.add("hidden");
    fb.textContent = raw.trim() ? "ID Siswa tidak ditemukan di daftar kelas." : "Contoh ID aktif: B4-001 s.d. B4-010";
    fb.className = raw.trim() ? "text-xs mt-1.5 text-rose-600 font-semibold" : "text-xs mt-1.5 text-slate-500";
  }
}

function startStudentSession(mode) {
  if (!currentStudent) {
    alert("Masukkan ID Siswa yang terdaftar terlebih dahulu (contoh: B4-001)!");
    return;
  }
  if (mode === "mission") {
    const code = document.getElementById("inputMissionCode").value.trim().toUpperCase();
    if (!code) {
      alert("Masukkan Kode Misi dari guru terlebih dahulu (contoh: IPAS-401)!");
      return;
    }
    const mission = appState.missions.find(function(m) { return m.code === code; });
    if (!mission) {
      alert("Kode Misi tidak ditemukan. Periksa kembali kode dari guru.");
      return;
    }
    beginQuiz(mission.subject, "mission", mission.code, mission.title);
  } else {
    document.getElementById("lblActiveStudent").textContent = currentStudent.name + " (" + currentStudent.cls + ")";
    renderSubjectCards();
    showSection("viewSubjectSelect");
  }
}

function renderSubjectCards() {
  const subjects = Object.keys(QUESTION_BANK);
  const grid = document.getElementById("subjectGrid");
  grid.innerHTML = subjects.map(function(sub) {
    return '<div onclick="beginQuiz(\'' + sub + '\', \'practice\', \'LATIHAN\', \'Latihan Mandiri ' + sub + '\')" ' +
      'class="cursor-pointer bg-white hover:border-blue-700 rounded-2xl border border-slate-200 p-5 shadow-sm transition">' +
      '<span class="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 text-xs font-bold">Kelas 4</span>' +
      '<h3 class="font-extrabold text-base text-slate-900 mt-3">' + sub + '</h3>' +
      '<p class="text-xs text-slate-500 mt-1">' + QUESTION_BANK[sub].length + ' Soal Interaktif</p>' +
      '</div>';
  }).join("");
}

// ================= GAMEPLAY ENGINE =================
function beginQuiz(subject, mode, missionCode, title) {
  const qs = QUESTION_BANK[subject].slice();
  currentSession = {
    subject: subject,
    mode: mode,
    missionCode: missionCode,
    title: title,
    questions: qs,
    index: 0,
    score: 0,
    logs: []
  };
  document.getElementById("gameBadgeMode").textContent = mode === "mission" ? "MISI PR: " + missionCode : "LATIHAN MANDIRI";
  document.getElementById("gameTitle").textContent = subject + " — " + title;
  document.getElementById("qTotal").textContent = qs.length;
  showSection("viewGame");
  renderQuestion();
}

function renderQuestion() {
  const s = currentSession;
  const item = s.questions[s.index];
  document.getElementById("qIndex").textContent = s.index + 1;
  document.getElementById("qScore").textContent = s.score;
  document.getElementById("qProgress").style.width = (((s.index + 1) / s.questions.length) * 100) + "%";
  document.getElementById("feedbackBox").classList.add("hidden");
  document.getElementById("btnNextQ").classList.add("hidden");

  const container = document.getElementById("questionContainer");
  let optsHtml = "";
  item.opts.forEach(function(opt, idx) {
    optsHtml += '<button type="button" onclick="selectAnswer(' + idx + ')" id="optBtn-' + idx + '" ' +
      'class="opt-btn w-full text-left p-3.5 rounded-xl border border-slate-300 hover:border-blue-700 hover:bg-blue-50/50 font-semibold text-sm transition flex items-center gap-3">' +
      '<span class="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-xs">' + String.fromCharCode(65 + idx) + '</span>' +
      '<span>' + opt + '</span>' +
      '</button>';
  });

  container.innerHTML = '<p class="text-base sm:text-lg font-bold text-slate-900 mb-4 leading-relaxed">' + item.q + '</p>' +
    '<div class="space-y-2.5">' + optsHtml + '</div>';
}

function selectAnswer(chosenIdx) {
  const s = currentSession;
  const item = s.questions[s.index];
  const buttons = document.querySelectorAll(".opt-btn");
  buttons.forEach(function(b) { b.disabled = true; });

  const isCorrect = chosenIdx === item.ans;
  const pointsPerQ = Math.round(100 / s.questions.length);
  if (isCorrect) s.score += pointsPerQ;

  s.logs.push({
    qid: item.id,
    q: item.q,
    chosen: item.opts[chosenIdx],
    correct: item.opts[item.ans],
    ok: isCorrect,
    exp: item.exp
  });

  document.getElementById("optBtn-" + item.ans).classList.add("bg-emerald-50", "border-emerald-600", "text-emerald-900");
  if (!isCorrect) {
    document.getElementById("optBtn-" + chosenIdx).classList.add("bg-rose-50", "border-rose-600", "text-rose-900");
  }

  const fb = document.getElementById("feedbackBox");
  fb.classList.remove("hidden");
  fb.className = isCorrect
    ? "mt-4 p-4 rounded-xl text-xs bg-emerald-50 border border-emerald-200 text-emerald-900"
    : "mt-4 p-4 rounded-xl text-xs bg-rose-50 border border-rose-200 text-rose-900";
  fb.innerHTML = '<p class="font-extrabold mb-1">' + (isCorrect ? "Jawaban Benar!" : "Kurang Tepat") + '</p><p>' + item.exp + '</p>';

  document.getElementById("qScore").textContent = s.score;
  document.getElementById("btnNextQ").classList.remove("hidden");
}

async function nextQuestion() {
  const s = currentSession;
  s.index++;
  if (s.index < s.questions.length) {
    renderQuestion();
  } else {
    await finishQuiz();
  }
}

async function finishQuiz() {
  const s = currentSession;
  const finalScore = Math.min(100, s.score);
  document.getElementById("resSubtitle").textContent = currentStudent.name + " (" + currentStudent.cls + ") • " + s.subject;
  document.getElementById("resFinalScore").textContent = finalScore;
  document.getElementById("resStatusText").textContent = finalScore >= 75 ? "Tuntas KKM (≥75)" : "Perlu Penguatan Materi (<75)";
  document.getElementById("resStatusText").className = finalScore >= 75 ? "text-xs font-bold text-emerald-700" : "text-xs font-bold text-rose-600";

  const missionBox = document.getElementById("missionSubmitBox");
  if (s.mode === "mission") {
    missionBox.classList.remove("hidden");
    const record = {
      uid: currentStudent.id + "-" + s.missionCode + "-" + Date.now(),
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      cls: currentStudent.cls,
      subject: s.subject,
      missionCode: s.missionCode,
      score: finalScore,
      time: new Date().toLocaleString("id-ID"),
      logs: s.logs
    };

    appState.recaps.unshift(record);
    const cloudOk = await pushRecordToCloud(record);
    if (!isOnline || (appState.settings.firebaseUrl && !cloudOk)) {
      appState.offlineQueue.push(record);
      document.getElementById("syncStatusMsg").textContent = "Mode Offline: Nilai tersimpan di antrean & siap dikirim via kode WA.";
    } else {
      document.getElementById("syncStatusMsg").textContent = "Nilai berhasil direkap ke sistem guru.";
    }
    saveState();
    updateQueueBanner();

    const encoded = "B4PROOF:" + btoa(encodeURIComponent(JSON.stringify(record)));
    document.getElementById("proofCodeInput").value = encoded;
  } else {
    missionBox.classList.add("hidden");
  }

  showSection("viewResult");
}

function copyProofCode() {
  const val = document.getElementById("proofCodeInput").value;
  copyTextSafe(val);
  alert("Kode bukti nilai disalin! Tempel dan kirim ke WhatsApp Wali Kelas.");
}

// ================= TEACHER DASHBOARD =================
function openTeacherModal() {
  document.getElementById("modalTeacherLogin").classList.remove("hidden");
}
function closeTeacherModal() {
  document.getElementById("modalTeacherLogin").classList.add("hidden");
}
function submitTeacherLogin() {
  const u = document.getElementById("loginTchUser").value.trim();
  const p = document.getElementById("loginTchPass").value.trim();
  if (u === appState.settings.user && p === appState.settings.pass) {
    closeTeacherModal();
    loadTeacherDashboard();
  } else {
    alert("Username atau Password salah!");
  }
}

function loadTeacherDashboard() {
  showSection("viewTeacher");
  switchTeacherTab("recap");
  renderRecapTable();
  renderMissionList();
  renderStudentTable();
  loadSettingsForm();
  if (appState.settings.firebaseUrl && isOnline) fetchFirebaseRecaps();
}

function switchTeacherTab(tabName) {
  document.querySelectorAll(".tch-panel").forEach(function(p) { p.classList.add("hidden"); });
  document.getElementById("tchTab-" + tabName).classList.remove("hidden");
  document.querySelectorAll(".tch-tab").forEach(function(b) {
    b.className = "tch-tab px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700";
  });
  document.getElementById("tabBtn-" + tabName).className = "tch-tab px-4 py-2 rounded-xl text-xs font-bold bg-blue-800 text-white";
  if (tabName === "analysis") renderAnalysisTab();
}

function renderRecapTable() {
  const subFilter = document.getElementById("filterSubject").value;
  const clsFilter = document.getElementById("filterClass").value;
  const q = document.getElementById("searchRecap").value.toLowerCase();

  const filtered = appState.recaps.filter(function(r) {
    const matchSub = subFilter === "ALL" || r.subject === subFilter;
    const matchCls = clsFilter === "ALL" || r.cls === clsFilter;
    const matchQ = r.studentName.toLowerCase().indexOf(q) !== -1 || r.studentId.toLowerCase().indexOf(q) !== -1;
    return matchSub && matchCls && matchQ;
  });

  document.getElementById("statTotal").textContent = filtered.length;
  const avg = filtered.length ? Math.round(filtered.reduce(function(a, b) { return a + b.score; }, 0) / filtered.length) : 0;
  const pass = filtered.filter(function(r) { return r.score >= 75; }).length;
  document.getElementById("statAvg").textContent = avg;
  document.getElementById("statPass").textContent = pass;
  document.getElementById("statRemedial").textContent = filtered.length - pass;

  const tbody = document.getElementById("recapTableBody");
  const printBody = document.getElementById("printTableBody");
  if (!filtered.length) {
    tbody.innerHTML = '<tr><td colspan="8" class="p-6 text-center text-slate-400">Belum ada data nilai masuk.</td></tr>';
    printBody.innerHTML = '<tr><td colspan="7" class="p-3 text-center">Belum ada data</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map(function(r) {
    return '<tr class="hover:bg-slate-50">' +
      '<td class="p-3 font-bold">' + r.studentId + '</td>' +
      '<td class="p-3 font-semibold text-slate-900">' + r.studentName + '</td>' +
      '<td class="p-3">' + r.cls + '</td>' +
      '<td class="p-3">' + r.subject + ' <span class="text-slate-400">(' + r.missionCode + ')</span></td>' +
      '<td class="p-3 font-extrabold ' + (r.score >= 75 ? 'text-emerald-700' : 'text-rose-600') + '">' + r.score + '</td>' +
      '<td class="p-3"><span class="px-2 py-0.5 rounded text-[11px] font-bold ' + (r.score >= 75 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800') + '">' + (r.score >= 75 ? 'Tuntas' : 'Remedial') + '</span></td>' +
      '<td class="p-3 text-slate-500">' + r.time + '</td>' +
      '<td class="p-3 text-right"><button type="button" onclick="openDetailModal(\'' + r.uid + '\')" class="px-2.5 py-1 rounded bg-blue-100 hover:bg-blue-200 text-blue-900 font-bold">Detail</button></td>' +
      '</tr>';
  }).join("");

  printBody.innerHTML = filtered.map(function(r, i) {
    return '<tr>' +
      '<td class="border border-slate-400 p-1.5 text-center">' + (i + 1) + '</td>' +
      '<td class="border border-slate-400 p-1.5">' + r.studentId + '</td>' +
      '<td class="border border-slate-400 p-1.5">' + r.studentName + '</td>' +
      '<td class="border border-slate-400 p-1.5 text-center">' + r.cls + '</td>' +
      '<td class="border border-slate-400 p-1.5">' + r.subject + ' (' + r.missionCode + ')</td>' +
      '<td class="border border-slate-400 p-1.5 text-center font-bold">' + r.score + '</td>' +
      '<td class="border border-slate-400 p-1.5 text-center">' + (r.score >= 75 ? 'Tuntas' : 'Remedial') + '</td>' +
      '</tr>';
  }).join("");
}

function openDetailModal(uid) {
  const rec = appState.recaps.find(function(r) { return r.uid === uid; });
  if (!rec) return;
  selectedDetailRecord = rec;
  document.getElementById("detailModalTitle").textContent = rec.studentName + " (" + rec.studentId + ") — Nilai: " + rec.score;
  document.getElementById("detailModalSub").textContent = rec.subject + " • Kode Misi: " + rec.missionCode + " • " + rec.time;
  const body = document.getElementById("detailModalBody");
  if (!rec.logs || !rec.logs.length) {
    body.innerHTML = '<p class="text-slate-500">Rincian per soal tidak tersedia untuk kiriman ini.</p>';
  } else {
    body.innerHTML = rec.logs.map(function(l, i) {
      return '<div class="p-3.5 rounded-xl border ' + (l.ok ? 'border-emerald-200 bg-emerald-50/50' : 'border-rose-200 bg-rose-50/50') + '">' +
        '<p class="font-bold text-slate-900">' + (i + 1) + '. ' + l.q + '</p>' +
        '<p class="mt-1">Jawaban Siswa: <strong class="' + (l.ok ? 'text-emerald-700' : 'text-rose-700') + '">' + l.chosen + '</strong> ' + (l.ok ? '✓' : '✗') + '</p>' +
        (!l.ok ? '<p>Kunci Jawaban: <strong class="text-emerald-700">' + l.correct + '</strong></p><p class="text-slate-600 mt-1">Pembahasan: ' + l.exp + '</p>' : '') +
        '</div>';
    }).join("");
  }
  document.getElementById("modalStudentDetail").classList.remove("hidden");
}

function closeDetailModal() {
  document.getElementById("modalStudentDetail").classList.add("hidden");
}

function copyStudentReportWA() {
  if (!selectedDetailRecord) return;
  const r = selectedDetailRecord;
  const wrong = (r.logs || []).filter(function(l) { return !l.ok; }).map(function(l) { return "- " + l.q + " (Kunci: " + l.correct + ")"; }).join("\n");
  const text = "*LAPORAN HASIL BELAJAR - " + appState.settings.school + "*\n" +
    "Nama: " + r.studentName + " (" + r.studentId + ")\n" +
    "Mapel: " + r.subject + " (" + r.missionCode + ")\n" +
    "Nilai: *" + r.score + "* (" + (r.score >= 75 ? "Tuntas KKM" : "Perlu Penguatan") + ")\n" +
    (wrong ? "\nMateri perlu dipelajari kembali:\n" + wrong : "\nSemua soal dijawab dengan benar!");
  copyTextSafe(text);
  alert("Laporan individu siap dikirim ke WhatsApp!");
}

function importWACode() {
  const raw = document.getElementById("waImportInput").value.trim();
  if (raw.indexOf("B4PROOF:") !== 0) {
    alert("Format kode tidak valid. Pastikan diawali B4PROOF:");
    return;
  }
  try {
    const jsonStr = decodeURIComponent(atob(raw.replace("B4PROOF:", "")));
    const rec = JSON.parse(jsonStr);
    if (!appState.recaps.find(function(r) { return r.uid === rec.uid; })) {
      appState.recaps.unshift(rec);
      saveState();
      renderRecapTable();
      document.getElementById("waImportInput").value = "";
      alert("Berhasil mengimpor nilai " + rec.studentName + " (" + rec.score + ")!");
    } else {
      alert("Data nilai ini sudah ada di rekap.");
    }
  } catch (e) {
    alert("Gagal membaca kode bukti WA.");
  }
}

function renderAnalysisTab() {
  const subjects = Object.keys(QUESTION_BANK);
  const bars = document.getElementById("subjectAnalysisBars");
  bars.innerHTML = subjects.map(function(sub) {
    const list = appState.recaps.filter(function(r) { return r.subject === sub; });
    const avg = list.length ? Math.round(list.reduce(function(a, b) { return a + b.score; }, 0) / list.length) : 0;
    return '<div>' +
      '<div class="flex justify-between text-xs font-bold mb-1"><span>' + sub + ' (' + list.length + ' kiriman)</span><span>' + avg + '%</span></div>' +
      '<div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden"><div class="bg-blue-800 h-full" style="width: ' + avg + '%"></div></div>' +
      '</div>';
  }).join("");

  const itemStats = {};
  appState.recaps.forEach(function(r) {
    (r.logs || []).forEach(function(l) {
      if (!itemStats[l.qid]) itemStats[l.qid] = { q: l.q, total: 0, right: 0 };
      itemStats[l.qid].total++;
      if (l.ok) itemStats[l.qid].right++;
    });
  });

  const listEl = document.getElementById("itemAnalysisList");
  const entries = Object.entries(itemStats);
  if (!entries.length) {
    listEl.innerHTML = '<p class="text-slate-400">Belum ada data jawaban siswa untuk dianalisis.</p>';
    return;
  }
  listEl.innerHTML = entries.map(function(entry) {
    const qid = entry[0];
    const st = entry[1];
    const pct = Math.round((st.right / st.total) * 100);
    const label = pct >= 75 ? "Mudah (Dikuasai)" : pct >= 50 ? "Sedang" : "Perlu Penguatan";
    const badge = pct >= 75 ? "bg-emerald-100 text-emerald-800" : pct >= 50 ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-800";
    return '<div class="p-3 rounded-lg border border-slate-200 flex items-center justify-between gap-3">' +
      '<div><p class="font-bold text-slate-900">[' + qid + '] ' + st.q + '</p>' +
      '<p class="text-slate-500 mt-0.5">Benar: ' + st.right + ' dari ' + st.total + ' siswa (' + pct + '%)</p></div>' +
      '<span class="px-2.5 py-1 rounded font-bold whitespace-nowrap ' + badge + '">' + label + '</span>' +
      '</div>';
  }).join("");
}

// ================= MISSIONS & WA LINK =================
function createMission() {
  const subject = document.getElementById("newMissionSubject").value;
  const title = document.getElementById("newMissionTitle").value.trim();
  if (!title) {
    alert("Isi judul tugas terlebih dahulu!");
    return;
  }
  const prefix = subject.slice(0, 3).toUpperCase();
  const code = prefix + "-" + Math.floor(100 + Math.random() * 900);
  appState.missions.unshift({ code: code, subject: subject, title: title });
  saveState();
  document.getElementById("newMissionTitle").value = "";
  renderMissionList();
}

function getBaseAppUrl() {
  const custom = (appState.settings.appUrl || "").trim();
  if (custom) return custom.split("?")[0].split("#")[0];
  return window.location.href.split("?")[0].split("#")[0];
}

function buildMissionLink(mission) {
  const base = getBaseAppUrl();
  const pack = btoa(encodeURIComponent(JSON.stringify({ m: mission, s: appState.students })));
  return base + "?misi=" + encodeURIComponent(mission.code) + "#pack=" + pack;
}

function copyMissionWA(code) {
  const m = appState.missions.find(function(x) { return x.code === code; });
  if (!m) return;
  const link = buildMissionLink(m);
  const msg = "*TUGAS BELAJAR DIGITAL KELAS 4*\n" +
    appState.settings.school + "\n\n" +
    "Mata Pelajaran: *" + m.subject + "*\n" +
    "Materi: " + m.title + "\n" +
    "Kode Misi: *" + m.code + "*\n\n" +
    "Silakan klik tautan berikut untuk langsung mengerjakan menggunakan ID Siswa masing-masing:\n" +
    link;
  copyTextSafe(msg);
  alert("Pesan & tautan langsung Misi WA berhasil disalin!");
}

function renderMissionList() {
  const box = document.getElementById("missionListContainer");
  box.innerHTML = appState.missions.map(function(m) {
    return '<div class="bg-white p-4 rounded-xl border border-slate-200 flex flex-col justify-between gap-3">' +
      '<div><span class="px-2 py-0.5 rounded bg-blue-100 text-blue-900 text-xs font-extrabold">' + m.code + '</span>' +
      '<h4 class="font-extrabold text-sm text-slate-900 mt-1.5">' + m.subject + ': ' + m.title + '</h4></div>' +
      '<div class="flex gap-2"><button type="button" onclick="copyMissionWA(\'' + m.code + '\')" class="flex-1 py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">Salin Pesan & Tautan WA</button></div>' +
      '</div>';
  }).join("");
}

// ================= STUDENTS MANAGEMENT =================
function addStudent() {
  let id = normalizeId(document.getElementById("addStdId").value);
  const name = document.getElementById("addStdName").value.trim();
  const cls = document.getElementById("addStdClass").value;
  if (!name) {
    alert("Nama siswa wajib diisi!");
    return;
  }
  if (!id) {
    const nextNum = String(appState.students.length + 1).padStart(3, "0");
    id = "B4-" + nextNum;
  }
  if (appState.students.find(function(s) { return s.id === id; })) {
    alert("ID Siswa sudah terdaftar!");
    return;
  }
  appState.students.push({ id: id, name: name, cls: cls });
  saveState();
  document.getElementById("addStdId").value = "";
  document.getElementById("addStdName").value = "";
  renderStudentTable();
}

function removeStudent(id) {
  if (!confirm("Hapus siswa dengan ID " + id + "?")) return;
  appState.students = appState.students.filter(function(s) { return s.id !== id; });
  saveState();
  renderStudentTable();
}

function renderStudentTable() {
  const tbody = document.getElementById("studentTableBody");
  tbody.innerHTML = appState.students.map(function(s) {
    return '<tr>' +
      '<td class="p-2.5 font-extrabold text-blue-900">' + s.id + '</td>' +
      '<td class="p-2.5 font-semibold">' + s.name + '</td>' +
      '<td class="p-2.5">' + s.cls + '</td>' +
      '<td class="p-2.5 text-right"><button type="button" onclick="removeStudent(\'' + s.id + '\')" class="text-rose-600 hover:underline font-bold">Hapus</button></td>' +
      '</tr>';
  }).join("");
}

function copyAllStudentIdsWA() {
  const lines = appState.students.map(function(s) { return "• " + s.id + " : " + s.name + " (" + s.cls + ")"; }).join("\n");
  const msg = "*DAFTAR ID SISWA KELAS 4 - " + appState.settings.school + "*\nGunakan ID berikut untuk masuk ke Arena Belajar:\n\n" + lines;
  copyTextSafe(msg);
  alert("Daftar ID Siswa disalin! Siap ditempel ke grup WhatsApp.");
}

// ================= SETTINGS & CSV EXPORT =================
function loadSettingsForm() {
  const s = appState.settings;
  document.getElementById("setSchool").value = s.school;
  document.getElementById("setDistrict").value = s.district;
  document.getElementById("setTeacher").value = s.teacher;
  document.getElementById("setNip").value = s.nip;
  document.getElementById("setUser").value = s.user;
  document.getElementById("setPass").value = s.pass;
  document.getElementById("setAppUrl").value = s.appUrl || "";
  document.getElementById("setFirebaseUrl").value = s.firebaseUrl || "";
}

function saveSettings() {
  appState.settings = {
    school: document.getElementById("setSchool").value.trim() || "SD Negeri 2 Bulusari",
    district: document.getElementById("setDistrict").value.trim(),
    teacher: document.getElementById("setTeacher").value.trim() || "Hendri",
    nip: document.getElementById("setNip").value.trim(),
    user: document.getElementById("setUser").value.trim() || "hendri",
    pass: document.getElementById("setPass").value.trim() || "4321",
    appUrl: document.getElementById("setAppUrl").value.trim(),
    firebaseUrl: document.getElementById("setFirebaseUrl").value.trim()
  };
  saveState();
  applyIdentityUI();
  alert("Pengaturan sekolah & sinkronisasi berhasil disimpan!");
}

function exportRecapCSV() {
  const rows = [["ID Siswa", "Nama Siswa", "Rombel", "Mata Pelajaran", "Kode Misi", "Nilai", "Status", "Waktu"]];
  appState.recaps.forEach(function(r) {
    rows.push([r.studentId, '"' + r.studentName + '"', r.cls, r.subject, r.missionCode, r.score, r.score >= 75 ? "Tuntas" : "Remedial", '"' + r.time + '"']);
  });
  const csv = rows.map(function(e) { return e.join(","); }).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Rekap_Nilai_Kelas4_" + appState.settings.school.replace(/\s+/g, "_") + ".csv";
  a.click();
}

// ================= NAVIGATION =================
function showSection(id) {
  ["viewLogin", "viewSubjectSelect", "viewGame", "viewResult", "viewTeacher"].forEach(function(sec) {
    document.getElementById(sec).classList.add("hidden");
  });
  document.getElementById(id).classList.remove("hidden");
}

function goHome() {
  showSection("viewLogin");
}

document.addEventListener("DOMContentLoaded", initApp);
