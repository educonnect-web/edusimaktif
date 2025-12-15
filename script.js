const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");
const content = document.getElementById("contentArea");

let progress = {
  simulasi: false,
  refleksi: false,
  kolaborasi: false
};

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user && pass) {
    loginSection.style.display = "none";
    dashboardSection.style.display = "block";
    loadHome();
  } else {
    alert("Isi username dan password");
  }
}

function logout() {
  dashboardSection.style.display = "none";
  loginSection.style.display = "flex";
}

function loadHome() {
  content.innerHTML = `
    <h2>Beranda EduSimAktif</h2>
    <p>
      EduSimAktif adalah media pembelajaran digital berbasis simulasi,
      refleksi, dan kolaborasi untuk meningkatkan keterlibatan aktif mahasiswa.
    </p>
  `;
}

function loadSimulasi() {
  content.innerHTML = `
    <div class="card">
      <h3>Simulasi Pembelajaran</h3>
      <p>
        Studi kasus pembelajaran daring untuk melatih pengambilan keputusan.
      </p>
      <p><strong>Kasus:</strong> Anggota kelompok pasif dalam diskusi daring.</p>
      <button class="action-btn" onclick="progress.simulasi=true;alert('Simulasi selesai')">
        Selesaikan Simulasi
      </button>
    </div>
  `;
}

function loadRefleksi() {
  content.innerHTML = `
    <div class="card">
      <h3>Refleksi Pembelajaran</h3>
      <textarea rows="4" style="width:100%"></textarea>
      <button class="action-btn" onclick="progress.refleksi=true;alert('Refleksi dikirim')">
        Kirim Refleksi
      </button>
    </div>
  `;
}

function loadKolaborasi() {
  content.innerHTML = `
    <div class="card">
      <h3>Ruang Kolaborasi</h3>
      <p>Diskusi dan kerja kelompok daring.</p>
      <button class="action-btn" onclick="progress.kolaborasi=true;alert('Partisipasi tercatat')">
        Tandai Partisipasi
      </button>
    </div>
  `;
}

function loadProgress() {
  content.innerHTML = `
    <div class="card">
      <h3>Progress & Badge</h3>
      <ul>
        <li>Simulasi: ${progress.simulasi ? "Selesai" : "Belum"}</li>
        <li>Refleksi: ${progress.refleksi ? "Selesai" : "Belum"}</li>
        <li>Kolaborasi: ${progress.kolaborasi ? "Aktif" : "Belum"}</li>
      </ul>
      <p><strong>Badge:</strong>
        ${progress.simulasi && progress.refleksi && progress.kolaborasi
          ? "Active Learner"
          : "Belum Lengkap"}
      </p>
    </div>
  `;
}
