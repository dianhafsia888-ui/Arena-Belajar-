let state = loadState();
let currentDetailRec = null;

const TAB_TITLES = {
  recap: "Rekap Nilai & Rincian Hasil Belajar",
  analysis: "Analisis Daya Serap & Butir Soal",
  missions: "Kelola Misi (PR) & Tautan Portal Siswa",
  students: "Database ID Siswa Resmi Kelas 4",
  settings: "Pengaturan Sekolah, Akun & Cloud Sync"
};

function initTeacherPortal() {
  document.getElementById("gateSchoolName").textContent = state.settings.school;
  if (sessionStorage.getItem("tch_auth_ok") === "1") {
    unlockTeacherWorkspace();
  }
}

function verifyTeacherAuth() {
  state = loadState();
  const u = document.getElementById("gateUser").value.trim();
  const p = document.getElementById("gatePass").value.trim();
  if (u === state.settings.user && p === state.settings.pass) {
    sessionStorage.setItem("tch_auth_ok", "1");
    unlockTeacherWorkspace();
  } else {
    alert("Akses ditolak! Username atau Password Wali Kelas salah.");
  }
}

function logoutTeacher() {
  sessionStorage.removeItem("tch_auth_ok");
  document.getElementById("teacherWorkspace").classList.add("hidden");
  document.getElementById("teacherAuthGate").classList.remove("hidden");
  document.getElementById("gatePass").value = "";
}

function unlockTeacherWorkspace() {
  document.getElementById("teacherAuthGate").classList.add("hidden");
  document.getElementById("teacherWorkspace").classList.remove("hidden");
  applyTeacherIdentity();
  openTchTab("recap");
  renderTeacherRecap();
  renderTeacherMissions();
  renderTeacherStudents();
  populateSettingsInputs();
  syncCloudManual(true);
}

function applyTeacherIdentity() {
  document.getElementById("sbSchool").textContent = state.settings.school;
  document.getElementById("sbTeacher").textContent = "Wali Kelas: " + state.settings.teacher;
  document.getElementById("prtSchool").textContent = state.settings.school.toUpperCase();
  document.getElementById("prtDistrict").textContent = state.settings.district;
  document.getElementById("prtTeacher").textContent = state.settings.teacher;
  document.getElementById("prtNip").textContent = "NIP. " + state.settings.nip;
}

function openTchTab(name) {
  document.querySelectorAll(".tch-section").forEach(function(el) { el.classList.add("hidden"); });
  document.getElementById("panel-" + name).classList.remove("hidden");

  document.querySelectorAll(".nav-item").forEach(function(btn) {
    btn.classList.remove("nav-item-active");
  });
  document.getElementById("nav-" + name).classList.add("nav-item-active");
  document.getElementById("pageTitleHeader").textContent = TAB_TITLES[name] || "Dashboard Guru";

  if (name === "analysis") renderTeacherAnalysis();
}

async function syncCloudManual(silent) {
  state = loadState();
  const fb = (state.settings.firebaseUrl || "").trim().replace(/\/$/, "");
  if (fb && navigator.onLine) {
    try {
      const res = await fetch(fb + "/recaps.json");
      const data = await res.json();
      if (data && typeof data === "object") {
        Object.values(data).forEach(function(item) {
          if (item && item.uid && !state.recaps.find(function(r) { return r.uid === item.uid; })) {
            state.recaps.push(item);
          }
        });
        saveState(state);
      }
    } catch (e) {}
  }
  renderTeacherRecap();
  if (!silent) alert("Data rekap nilai berhasil diperbarui!");
}

function renderTeacherRecap() {
  state = loadState();
  const sub = document.getElementById("fltSubject").value;
  const cls = document.getElementById("fltClass").value;
  const q = document.getElementById("fltSearch").value.toLowerCase();

  const rows = state.recaps.filter(function(r) {
    const okSub = sub === "ALL" || r.subject === sub;
    const okCls = cls === "ALL" || r.cls === cls;
    const okQ = r.studentName.toLowerCase().indexOf(q) !== -1 || r.studentId.toLowerCase().indexOf(q) !== -1;
    return okSub && okCls && okQ;
  });

  document.getElementById("kpiTotal").textContent = rows.length;
  const avg = rows.length ? Math.round(rows.reduce(function(a, b) { return a + b.score; }, 0) / rows.length) : 0;
  const pass = rows.filter(function(r) { return r.score >= 75; }).length;
  document.getElementById("kpiAvg").textContent = avg;
  document.getElementById("kpiPass").textContent = pass;
  document.getElementById("kpiRem").textContent = rows.length - pass;

  const tbody = document.getElementById("recapRows");
  const prtBody = document.getElementById("prtTableBody");

  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="8" class="p-8 text-center text-slate-400 font-semibold">Belum ada nilai siswa yang masuk.</td></tr>';
    prtBody.innerHTML = '<tr><td colspan="7" class="p-3 text-center">Belum ada data penilaian</td></tr>';
    return;
  }

  tbody.innerHTML = rows.map(function(r) {
    const passKkm = r.score >= 75;
    return '<tr class="hover:bg-slate-50">' +
      '<td class="p-3.5 font-extrabold text-blue-900">' + r.studentId + '</td>' +
      '<td class="p-3.5 font-bold text-slate-900">' + r.studentName + '</td>' +
      '<td class="p-3.5 font-semibold">' + r.cls + '</td>' +
      '<td class="p-3.5">' + r.subject + ' <span class="text-slate-400 font-mono">(' + r.missionCode + ')</span></td>' +
      '<td class="p-3.5 font-black text-sm ' + (passKkm ? 'text-emerald-700' : 'text-rose-600') + '">' + r.score + '</td>' +
      '<td class="p-3.5"><span class="px-2.5 py-1 rounded text-[11px] font-extrabold ' + (passKkm ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800') + '">' + (passKkm ? 'Tuntas' : 'Remedial') + '</span></td>' +
      '<td class="p-3.5 text-slate-500">' + r.time + '</td>' +
      '<td class="p-3.5 text-right"><button type="button" onclick="openDetailDialog(\'' + r.uid + '\')" class="px-3 py-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-bold">Lihat Soal</button></td>' +
      '</tr>';
  }).join("");

  prtBody.innerHTML = rows.map(function(r, idx) {
    return '<tr>' +
      '<td class="border border-slate-400 p-1.5 text-center">' + (idx + 1) + '</td>' +
      '<td class="border border-slate-400 p-1.5">' + r.studentId + '</td>' +
      '<td class="border border-slate-400 p-1.5">' + r.studentName + '</td>' +
      '<td class="border border-slate-400 p-1.5 text-center">' + r.cls + '</td>' +
      '<td class="border border-slate-400 p-1.5">' + r.subject + ' (' + r.missionCode + ')</td>' +
      '<td class="border border-slate-400 p-1.5 text-center font-bold">' + r.score + '</td>' +
      '<td class="border border-slate-400 p-1.5 text-center">' + (r.score >= 75 ? 'Tuntas' : 'Remedial') + '</td>' +
      '</tr>';
  }).join("");
}

function openDetailDialog(uid) {
  const rec = state.recaps.find(function(r) { return r.uid === uid; });
  if (!rec) return;
  currentDetailRec = rec;
  document.getElementById("dlgTitle").textContent = rec.studentName + " (" + rec.studentId + ") — Nilai: " + rec.score;
  document.getElementById("dlgSub").textContent = rec.subject + " • Kode Misi: " + rec.missionCode + " • " + rec.time;

  const body = document.getElementById("dlgBody");
  if (!rec.logs || !rec.logs.length) {
    body.innerHTML = '<p class="text-slate-500">Rincian jawaban tidak tersedia.</p>';
  } else {
    body.innerHTML = rec.logs.map(function(l, i) {
      return '<div class="p-3.5 rounded-xl border-2 ' + (l.ok ? 'border-emerald-200 bg-emerald-50/60' : 'border-rose-200 bg-rose-50/60') + '">' +
        '<p class="font-extrabold text-slate-900">' + (i + 1) + '. ' + l.q + '</p>' +
        '<p class="mt-1">Jawaban Siswa: <strong class="' + (l.ok ? 'text-emerald-700' : 'text-rose-700') + '">' + l.chosen + '</strong> ' + (l.ok ? '(Benar)' : '(Salah)') + '</p>' +
        (!l.ok ? '<p>Kunci Benar: <strong class="text-emerald-700">' + l.correct + '</strong></p><p class="text-slate-600 mt-1">Pembahasan: ' + l.exp + '</p>' : '') +
        '</div>';
    }).join("");
  }
  document.getElementById("detailDialog").classList.remove("hidden");
}

function closeDetailDialog() {
  document.getElementById("detailDialog").classList.add("hidden");
}

function copyIndividualReportWA() {
  if (!currentDetailRec) return;
  const r = currentDetailRec;
  const wrong = (r.logs || []).filter(function(l) { return !l.ok; }).map(function(l) { return "- " + l.q + " (Kunci: " + l.correct + ")"; }).join("\n");
  const msg = "*LAPORAN HASIL BELAJAR - " + state.settings.school + "*\n" +
    "Nama Siswa: " + r.studentName + " (" + r.studentId + ")\n" +
    "Mata Pelajaran: " + r.subject + " (" + r.missionCode + ")\n" +
    "Nilai Akhir: *" + r.score + "* (" + (r.score >= 75 ? "Tuntas KKM" : "Perlu Penguatan") + ")\n" +
    (wrong ? "\nMateri yang perlu dipelajari ulang:\n" + wrong : "\nSemua soal berhasil dijawab dengan benar!");
  copyTextSafe(msg);
  alert("Laporan individu siswa berhasil disalin untuk WhatsApp!");
}

function importStudentProofWA() {
  const raw = document.getElementById("waProofPaste").value.trim();
  if (raw.indexOf("B4PROOF:") !== 0) {
    alert("Format kode tidak valid. Pastikan diawali B4PROOF:");
    return;
  }
  try {
    const jsonStr = decodeURIComponent(atob(raw.replace("B4PROOF:", "")));
    const rec = JSON.parse(jsonStr);
    if (!state.recaps.find(function(r) { return r.uid === rec.uid; })) {
      state.recaps.unshift(rec);
      saveState(state);
      renderTeacherRecap();
      document.getElementById("waProofPaste").value = "";
      alert("Nilai " + rec.studentName + " (" + rec.score + ") berhasil diimpor!");
    } else {
      alert("Data nilai ini sudah tercatat di tabel rekap.");
    }
  } catch (e) {
    alert("Kode bukti WA rusak atau tidak lengkap.");
  }
}

function renderTeacherAnalysis() {
  const subjects = Object.keys(QUESTION_BANK);
  document.getElementById("subjectChartBars").innerHTML = subjects.map(function(sub) {
    const items = state.recaps.filter(function(r) { return r.subject === sub; });
    const avg = items.length ? Math.round(items.reduce(function(a, b) { return a + b.score; }, 0) / items.length) : 0;
    return '<div>' +
      '<div class="flex justify-between text-xs font-extrabold mb-1"><span>' + sub + ' (' + items.length + ' siswa)</span><span>' + avg + '%</span></div>' +
      '<div class="w-full bg-slate-200 h-3 rounded-full overflow-hidden"><div class="bg-blue-900 h-full" style="width:' + avg + '%"></div></div>' +
      '</div>';
  }).join("");

  const qMap = {};
  state.recaps.forEach(function(r) {
    (r.logs || []).forEach(function(l) {
      if (!qMap[l.qid]) qMap[l.qid] = { q: l.q, total: 0, ok: 0 };
      qMap[l.qid].total++;
      if (l.ok) qMap[l.qid].ok++;
    });
  });

  const box = document.getElementById("questionAnalyticsList");
  const entries = Object.entries(qMap);
  if (!entries.length) {
    box.innerHTML = '<p class="text-slate-400">Belum ada data jawaban siswa untuk dianalisis.</p>';
    return;
  }
  box.innerHTML = entries.map(function(e) {
    const qid = e[0];
    const st = e[1];
    const pct = Math.round((st.ok / st.total) * 100);
    const status = pct >= 75 ? "Dikuasai" : pct >= 50 ? "Sedang" : "Perlu Remedial";
    const cls = pct >= 75 ? "bg-emerald-100 text-emerald-800" : pct >= 50 ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-800";
    return '<div class="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3">' +
      '<div><p class="font-extrabold text-slate-900">[' + qid + '] ' + st.q + '</p>' +
      '<p class="text-slate-500 mt-0.5">Dijawab benar oleh ' + st.ok + ' dari ' + st.total + ' siswa (' + pct + '%)</p></div>' +
      '<span class="px-3 py-1 rounded-lg font-extrabold whitespace-nowrap ' + cls + '">' + status + '</span>' +
      '</div>';
  }).join("");
}

function addNewMission() {
  const subject = document.getElementById("mSubject").value;
  const title = document.getElementById("mTitle").value.trim();
  if (!title) {
    alert("Isi judul materi atau tugas terlebih dahulu.");
    return;
  }
  const code = subject.slice(0, 3).toUpperCase() + "-" + Math.floor(100 + Math.random() * 900);
  state.missions.unshift({ code: code, subject: subject, title: title });
  saveState(state);
  document.getElementById("mTitle").value = "";
  renderTeacherMissions();
}

function getStudentPortalBaseUrl() {
  const custom = (state.settings.appUrl || "").trim();
  if (custom) return custom.split("?")[0].split("#")[0];
  const here = window.location.href.split("?")[0].split("#")[0];
  return here.replace(/guru\.html$/i, "index.html");
}

function copyMissionInviteWA(code) {
  const m = state.missions.find(function(x) { return x.code === code; });
  if (!m) return;
  const base = getStudentPortalBaseUrl();
  const pack = btoa(encodeURIComponent(JSON.stringify({ m: m, s: state.students })));
  const link = base + "?misi=" + encodeURIComponent(m.code) + "#pack=" + pack;

  const text = "*TUGAS BELAJAR DIGITAL KELAS 4*\n" +
    state.settings.school + "\n\n" +
    "Mata Pelajaran: *" + m.subject + "*\n" +
    "Materi: " + m.title + "\n" +
    "Kode Misi: *" + m.code + "*\n\n" +
    "Klik tautan Portal Siswa berikut lalu masukkan ID Siswa masing-masing:\n" +
    link;
  copyTextSafe(text);
  alert("Pesan & tautan Portal Siswa berhasil disalin! Siap ditempel ke WhatsApp.");
}

function renderTeacherMissions() {
  document.getElementById("missionCardsGrid").innerHTML = state.missions.map(function(m) {
    return '<div class="bg-white p-4 rounded-xl border border-slate-200 flex flex-col justify-between gap-3">' +
      '<div><span class="px-2.5 py-0.5 rounded bg-blue-900 text-white text-xs font-extrabold">' + m.code + '</span>' +
      '<h4 class="font-extrabold text-sm text-slate-900 mt-2">' + m.subject + ': ' + m.title + '</h4></div>' +
      '<button type="button" onclick="copyMissionInviteWA(\'' + m.code + '\')" class="w-full py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-extrabold">' +
      'Salin Tautan Portal Siswa (WA)</button></div>';
  }).join("");
}

function createStudentEntry() {
  let id = document.getElementById("newStId").value.trim().toUpperCase();
  const name = document.getElementById("newStName").value.trim();
  const cls = document.getElementById("newStClass").value;
  if (!name) {
    alert("Nama lengkap siswa wajib diisi!");
    return;
  }
  if (!id) {
    id = "B4-" + String(state.students.length + 1).padStart(3, "0");
  }
  if (state.students.find(function(s) { return s.id === id; })) {
    alert("ID Siswa tersebut sudah digunakan.");
    return;
  }
  state.students.push({ id: id, name: name, cls: cls });
  saveState(state);
  document.getElementById("newStId").value = "";
  document.getElementById("newStName").value = "";
  renderTeacherStudents();
}

function deleteStudentEntry(id) {
  if (!confirm("Hapus siswa dengan ID " + id + "?")) return;
  state.students = state.students.filter(function(s) { return s.id !== id; });
  saveState(state);
  renderTeacherStudents();
}

function renderTeacherStudents() {
  document.getElementById("studentsRows").innerHTML = state.students.map(function(s) {
    return '<tr>' +
      '<td class="p-3 font-extrabold text-blue-900">' + s.id + '</td>' +
      '<td class="p-3 font-bold text-slate-900">' + s.name + '</td>' +
      '<td class="p-3 font-semibold">' + s.cls + '</td>' +
      '<td class="p-3 text-right"><button type="button" onclick="deleteStudentEntry(\'' + s.id + '\')" class="text-rose-600 hover:underline font-extrabold">Hapus</button></td>' +
      '</tr>';
  }).join("");
}

function copyRosterWA() {
  const list = state.students.map(function(s) { return "• " + s.id + " — " + s.name + " (" + s.cls + ")"; }).join("\n");
  const msg = "*DAFTAR ID SISWA KELAS 4 - " + state.settings.school + "*\nGunakan ID resmi berikut untuk masuk ke Portal Belajar Siswa:\n\n" + list;
  copyTextSafe(msg);
  alert("Daftar ID Siswa berhasil disalin untuk grup WhatsApp!");
}

function populateSettingsInputs() {
  const s = state.settings;
  document.getElementById("cfgSchool").value = s.school;
  document.getElementById("cfgDistrict").value = s.district;
  document.getElementById("cfgTeacher").value = s.teacher;
  document.getElementById("cfgNip").value = s.nip;
  document.getElementById("cfgUser").value = s.user;
  document.getElementById("cfgPass").value = s.pass;
  document.getElementById("cfgStudentUrl").value = s.appUrl || "";
  document.getElementById("cfgFirebase").value = s.firebaseUrl || "";
}

function saveTeacherConfig() {
  state.settings = {
    school: document.getElementById("cfgSchool").value.trim() || "SD Negeri 2 Bulusari",
    district: document.getElementById("cfgDistrict").value.trim(),
    teacher: document.getElementById("cfgTeacher").value.trim() || "Hendri",
    nip: document.getElementById("cfgNip").value.trim(),
    user: document.getElementById("cfgUser").value.trim() || "hendri",
    pass: document.getElementById("cfgPass").value.trim() || "4321",
    appUrl: document.getElementById("cfgStudentUrl").value.trim(),
    firebaseUrl: document.getElementById("cfgFirebase").value.trim()
  };
  saveState(state);
  applyTeacherIdentity();
  alert("Pengaturan berhasil disimpan!");
}

function exportExcelCSV() {
  const rows = [["ID Siswa", "Nama Siswa", "Rombel", "Mata Pelajaran", "Kode Misi", "Nilai", "Status", "Waktu"]];
  state.recaps.forEach(function(r) {
    rows.push([r.studentId, '"' + r.studentName + '"', r.cls, r.subject, r.missionCode, r.score, r.score >= 75 ? "Tuntas" : "Remedial", '"' + r.time + '"']);
  });
  const csv = rows.map(function(e) { return e.join(","); }).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Rekap_Nilai_Kelas4_" + state.settings.school.replace(/\s+/g, "_") + ".csv";
  a.click();
}

document.addEventListener("DOMContentLoaded", initTeacherPortal);
