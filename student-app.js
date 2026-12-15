let state = loadState();
let onlineStatus = navigator.onLine;
let activeStudent = null;
let quizSession = null;

function initStudentPortal() {
  document.getElementById("hdrSchool").textContent = state.settings.school;
  document.getElementById("ftrSchool").textContent = state.settings.school;
  refreshNetBadge();
  readMissionInviteFromUrl();
  refreshQueueBox();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function() {});
  }
}

function readMissionInviteFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get("misi");
  if (code) {
    document.getElementById("stdMissionInput").value = code.toUpperCase();
  }
  if (window.location.hash && window.location.hash.indexOf("#pack=") === 0) {
    try {
      const encoded = decodeURIComponent(window.location.hash.replace("#pack=", ""));
      const pack = JSON.parse(atob(encoded));
      if (pack.m) {
        if (!state.missions.find(function(x) { return x.code === pack.m.code; })) {
          state.missions.push(pack.m);
        }
        document.getElementById("stdMissionInput").value = pack.m.code;
        document.getElementById("missionInviteAlert").classList.remove("hidden");
        document.getElementById("missionInviteDesc").textContent = pack.m.code + " — " + pack.m.subject + ": " + pack.m.title;
      }
      if (Array.isArray(pack.s)) {
        pack.s.forEach(function(st) {
          if (!state.students.find(function(x) { return x.id === st.id; })) {
            state.students.push(st);
          }
        });
      }
      saveState(state);
    } catch (e) {}
  }
}

window.addEventListener("online", function() { onlineStatus = true; refreshNetBadge(); flushStudentQueue(); });
window.addEventListener("offline", function() { onlineStatus = false; refreshNetBadge(); });

function toggleStudentNet() {
  onlineStatus = !onlineStatus;
  refreshNetBadge();
  if (onlineStatus) flushStudentQueue();
}

function refreshNetBadge() {
  const b = document.getElementById("netBadge");
  const l = document.getElementById("netLabel");
  if (onlineStatus) {
    b.className = "px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 bg-emerald-600 text-white";
    l.textContent = "Online";
  } else {
    b.className = "px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 bg-amber-500 text-blue-950";
    l.textContent = "Offline";
  }
}

function refreshQueueBox() {
  const bar = document.getElementById("stdOfflineBar");
  if (state.offlineQueue.length > 0) {
    bar.classList.remove("hidden");
    document.getElementById("stdQueueNum").textContent = state.offlineQueue.length;
  } else {
    bar.classList.add("hidden");
  }
}

async function sendToFirebase(record) {
  const fb = (state.settings.firebaseUrl || "").trim().replace(/\/$/, "");
  if (!fb || !onlineStatus) return false;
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

async function flushStudentQueue() {
  if (!onlineStatus || state.offlineQueue.length === 0) return;
  const pending = [];
  for (let i = 0; i < state.offlineQueue.length; i++) {
    const rec = state.offlineQueue[i];
    if (!state.recaps.find(function(r) { return r.uid === rec.uid; })) {
      state.recaps.push(rec);
    }
    const sent = await sendToFirebase(rec);
    if (!sent && state.settings.firebaseUrl) pending.push(rec);
  }
  state.offlineQueue = pending;
  saveState(state);
  refreshQueueBox();
}

function normalizeStudentId(val) {
  let clean = val.trim().toUpperCase().replace(/\s+/g, "");
  if (/^B4\d{3}$/.test(clean)) clean = clean.slice(0, 2) + "-" + clean.slice(2);
  return clean;
}

function verifyStudentId() {
  state = loadState();
  const raw = document.getElementById("stdIdInput").value;
  const norm = normalizeStudentId(raw);
  const found = state.students.find(function(s) { return s.id === norm; });
  const box = document.getElementById("stdVerifiedBox");
  const hint = document.getElementById("stdIdHint");

  if (found) {
    activeStudent = found;
    box.classList.remove("hidden");
    document.getElementById("stdVerifiedName").textContent = found.name;
    document.getElementById("stdVerifiedMeta").textContent = "ID Siswa: " + found.id + " • Rombel Kelas " + found.cls;
    hint.textContent = "ID Siswa valid. Silakan pilih tombol di bawah untuk mulai belajar.";
    hint.className = "text-xs mt-1.5 text-emerald-700 font-bold";
  } else {
    activeStudent = null;
    box.classList.add("hidden");
    hint.textContent = raw.trim() ? "ID tidak terdaftar. Periksa kembali kartu ID dari Wali Kelas." : "Contoh ID uji coba: B4-001 sampai B4-010";
    hint.className = raw.trim() ? "text-xs mt-1.5 text-rose-600 font-bold" : "text-xs mt-1.5 text-slate-500";
  }
}

function launchStudentMode(mode) {
  if (!activeStudent) {
    alert("Masukkan ID Siswa resmi yang terdaftar terlebih dahulu (contoh: B4-001).");
    return;
  }
  if (mode === "mission") {
    const code = document.getElementById("stdMissionInput").value.trim().toUpperCase();
    if (!code) {
      alert("Masukkan Kode Misi / PR dari Wali Kelas terlebih dahulu (contoh: IPAS-401).");
      return;
    }
    const mission = state.missions.find(function(m) { return m.code === code; });
    if (!mission) {
      alert("Kode Misi tidak ditemukan. Pastikan kode yang diketik benar.");
      return;
    }
    startQuiz(mission.subject, "mission", mission.code, mission.title);
  } else {
    document.getElementById("hubStudentLabel").textContent = activeStudent.name + " (" + activeStudent.id + " - Kelas " + activeStudent.cls + ")";
    buildSubjectCards();
    switchStudentView("secSubjectHub");
  }
}

function buildSubjectCards() {
  const grid = document.getElementById("hubSubjectGrid");
  const subjects = Object.keys(QUESTION_BANK);
  grid.innerHTML = subjects.map(function(sub) {
    const meta = SUBJECT_META[sub];
    return '<div onclick="startQuiz(\'' + sub + '\', \'practice\', \'LATIHAN\', \'Latihan Mandiri ' + sub + '\')" ' +
      'class="cursor-pointer card-solid hover:border-blue-800 rounded-2xl p-5 shadow-sm transition">' +
      '<div class="flex items-center justify-between mb-3">' +
      '<span class="px-2.5 py-1 rounded-md text-xs font-black" style="background:' + meta.bg + ';color:' + meta.accent + '">' + meta.badge + '</span>' +
      '<span class="text-xs font-bold text-slate-400">' + QUESTION_BANK[sub].length + ' Soal</span>' +
      '</div>' +
      '<h3 class="font-extrabold text-base text-slate-900">' + sub + '</h3>' +
      '<p class="text-xs text-slate-500 mt-1">' + meta.tag + '</p>' +
      '</div>';
  }).join("");
}

function startQuiz(subject, mode, code, title) {
  const list = QUESTION_BANK[subject].slice();
  quizSession = {
    subject: subject,
    mode: mode,
    code: code,
    title: title,
    questions: list,
    idx: 0,
    score: 0,
    logs: []
  };
  document.getElementById("arenaModeTag").textContent = mode === "mission" ? "MISI PR: " + code : "LATIHAN MANDIRI";
  document.getElementById("arenaSubjectTitle").textContent = subject + " — " + title;
  document.getElementById("arenaStudentInfo").textContent = activeStudent.name + " (" + activeStudent.id + " • Kelas " + activeStudent.cls + ")";
  document.getElementById("arenaQMax").textContent = list.length;
  switchStudentView("secQuizArena");
  renderArenaQuestion();
}

function renderArenaQuestion() {
  const s = quizSession;
  const item = s.questions[s.idx];
  document.getElementById("arenaQNum").textContent = s.idx + 1;
  document.getElementById("arenaScoreVal").textContent = s.score;
  document.getElementById("arenaProgressBar").style.width = (((s.idx + 1) / s.questions.length) * 100) + "%";
  document.getElementById("arenaFeedback").classList.add("hidden");
  document.getElementById("arenaNextBtn").classList.add("hidden");

  let optsHtml = "";
  item.opts.forEach(function(opt, i) {
    optsHtml += '<button type="button" id="ansOption-' + i + '" onclick="pickOption(' + i + ')" ' +
      'class="ans-opt-btn w-full text-left p-4 rounded-xl border-2 border-slate-200 hover:border-blue-800 hover:bg-blue-50 font-bold text-sm transition flex items-center gap-3">' +
      '<span class="w-8 h-8 rounded-lg bg-slate-200 text-slate-800 font-black flex items-center justify-center text-xs">' + String.fromCharCode(65 + i) + '</span>' +
      '<span>' + opt + '</span>' +
      '</button>';
  });

  document.getElementById("arenaQuestionBox").innerHTML =
    '<p class="text-base sm:text-lg font-extrabold text-slate-900 mb-4 leading-relaxed">' + item.q + '</p>' +
    '<div class="space-y-2.5">' + optsHtml + '</div>';
}

function pickOption(chosenIdx) {
  const s = quizSession;
  const item = s.questions[s.idx];
  document.querySelectorAll(".ans-opt-btn").forEach(function(btn) { btn.disabled = true; });

  const correct = chosenIdx === item.ans;
  const stepScore = Math.round(100 / s.questions.length);
  if (correct) s.score += stepScore;

  s.logs.push({
    qid: item.id,
    q: item.q,
    chosen: item.opts[chosenIdx],
    correct: item.opts[item.ans],
    ok: correct,
    exp: item.exp
  });

  document.getElementById("ansOption-" + item.ans).classList.add("bg-emerald-50", "border-emerald-600", "text-emerald-950");
  if (!correct) {
    document.getElementById("ansOption-" + chosenIdx).classList.add("bg-rose-50", "border-rose-600", "text-rose-950");
  }

  const fb = document.getElementById("arenaFeedback");
  fb.classList.remove("hidden");
  fb.className = correct
    ? "mt-4 p-4 rounded-xl text-xs bg-emerald-50 border-2 border-emerald-500 text-emerald-950"
    : "mt-4 p-4 rounded-xl text-xs bg-rose-50 border-2 border-rose-500 text-rose-950";
  fb.innerHTML = '<p class="font-extrabold text-sm mb-1">' + (correct ? "Benar! Hebat!" : "Belum Tepat") + '</p><p>' + item.exp + '</p>';

  document.getElementById("arenaScoreVal").textContent = s.score;
  document.getElementById("arenaNextBtn").classList.remove("hidden");
}

async function advanceQuestion() {
  quizSession.idx++;
  if (quizSession.idx < quizSession.questions.length) {
    renderArenaQuestion();
  } else {
    await completeStudentQuiz();
  }
}

async function completeStudentQuiz() {
  const s = quizSession;
  const finalScore = Math.min(100, s.score);
  document.getElementById("resStudentMeta").textContent = activeStudent.name + " (" + activeStudent.id + " • Kelas " + activeStudent.cls + ") — " + s.subject;
  document.getElementById("resScoreBig").textContent = finalScore;
  document.getElementById("resKkmBadge").textContent = finalScore >= 75 ? "Tuntas KKM (≥75)" : "Perlu Penguatan Materi (<75)";
  document.getElementById("resKkmBadge").className = finalScore >= 75 ? "text-xs font-extrabold text-emerald-700" : "text-xs font-extrabold text-rose-600";

  const mCard = document.getElementById("resMissionCard");
  if (s.mode === "mission") {
    mCard.classList.remove("hidden");
    const rec = {
      uid: activeStudent.id + "-" + s.code + "-" + Date.now(),
      studentId: activeStudent.id,
      studentName: activeStudent.name,
      cls: activeStudent.cls,
      subject: s.subject,
      missionCode: s.code,
      score: finalScore,
      time: new Date().toLocaleString("id-ID"),
      logs: s.logs
    };
    state.recaps.unshift(rec);
    const cloudSent = await sendToFirebase(rec);
    if (!onlineStatus || (state.settings.firebaseUrl && !cloudSent)) {
      state.offlineQueue.push(rec);
      document.getElementById("resSyncInfo").textContent = "Mode Offline: Nilai disimpan di HP & siap dikirim via Kode Bukti WA.";
    } else {
      document.getElementById("resSyncInfo").textContent = "Nilai berhasil direkap otomatis ke sistem Wali Kelas.";
    }
    saveState(state);
    refreshQueueBox();

    const proof = "B4PROOF:" + btoa(encodeURIComponent(JSON.stringify(rec)));
    document.getElementById("resProofField").value = proof;
  } else {
    mCard.classList.add("hidden");
  }

  switchStudentView("secStudentResult");
}

function copyStudentProof() {
  const val = document.getElementById("resProofField").value;
  copyTextSafe(val);
  alert("Kode bukti nilai berhasil disalin! Silakan kirim ke WhatsApp Wali Kelas.");
}

function switchStudentView(secId) {
  ["secStudentLogin", "secSubjectHub", "secQuizArena", "secStudentResult"].forEach(function(id) {
    document.getElementById(id).classList.add("hidden");
  });
  document.getElementById(secId).classList.remove("hidden");
}

function studentGoHome() {
  switchStudentView("secStudentLogin");
}

document.addEventListener("DOMContentLoaded", initStudentPortal);
