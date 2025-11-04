// Seleksi elemen input
const inputNama = document.querySelector('#nama');
const inputJabatan = document.querySelector('#jabatan');
const inputBio = document.querySelector('#bio');
const inputFoto = document.querySelector('#foto');

// Seleksi elemen preview
const previewNama = document.querySelector('#preview-nama');
const previewJabatan = document.querySelector('#preview-jabatan');
const previewBio = document.querySelector('#preview-bio');
const previewFoto = document.querySelector('#preview-foto');

// ========== Toggle Light/Dark Mode ==========
const toggleButton = document.querySelector("#theme-toggle");
toggleButton.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark-mode");
  toggleButton.textContent = document.documentElement.classList.contains("dark-mode")
    ? "☀️ Mode Terang"
    : "🌙 Mode Gelap";
});

// ==========================
// Fitur: Ambil Foto Langsung dari Kamera
// ==========================
const ambilBtn = document.getElementById("ambil-foto");
const pilihBtn = document.getElementById("pilih-media");
const kamera = document.getElementById("kamera");
const kanvas = document.getElementById("kanvas");

let streamAktif = null;

// Tombol "Ambil Foto"
ambilBtn.addEventListener("click", async () => {
  try {
    streamAktif = await navigator.mediaDevices.getUserMedia({ video: true });
    kamera.style.display = "block";
    kamera.srcObject = streamAktif;

    // Ganti tombol jadi "Ambil Gambar"
    ambilBtn.textContent = "📷 Ambil Gambar";
    ambilBtn.onclick = ambilGambar;
  } catch (err) {
    alert("Kamera tidak dapat diakses: " + err.message);
  }
});

// Fungsi untuk ambil frame dari kamera
function ambilGambar() {
  const context = kanvas.getContext("2d");
  kanvas.width = kamera.videoWidth;
  kanvas.height = kamera.videoHeight;
  context.drawImage(kamera, 0, 0, kanvas.width, kanvas.height);

  // Konversi hasil ke file blob & tampilkan di preview
  kanvas.toBlob((blob) => {
    const file = new File([blob], "foto.jpg", { type: "image/jpeg" });
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    inputFoto.files = dataTransfer.files;

    // Stop kamera
    streamAktif.getTracks().forEach((t) => t.stop());
    kamera.style.display = "none";
    ambilBtn.textContent = "📸 Ambil Foto";

    // Trigger preview update
    const event = new Event("change");
    inputFoto.dispatchEvent(event);
  }, "image/jpeg");
}

// Tombol "Pilih dari Galeri"
pilihBtn.addEventListener("click", () => {
  inputFoto.click();
});

// ==========================
// ✅ Tambahan untuk tampilkan foto upload langsung
// ==========================
inputFoto.addEventListener('change', function (event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      previewFoto.src = e.target.result;
      previewFoto.style.display = 'block';
      previewFoto.alt = previewNama.textContent + ' — foto profil';
      previewFoto.style.width = '120px'; // bisa diatur sesuai keinginan
      previewFoto.style.borderRadius = '12px';
      previewFoto.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
      previewFoto.style.objectFit = 'cover';
    };
    reader.readAsDataURL(file);
  }
});

// ==========================
// Fungsi Update Preview (untuk teks)
// ==========================
function updatePreview() {
  // Nama
  previewNama.textContent = inputNama.value.trim() || 'Nama Anda';
  // Jabatan
  previewJabatan.textContent = inputJabatan.value.trim() || 'Jabatan';
  // Bio
  const bioVal = inputBio.value.trim();
  previewBio.textContent =
    bioVal || 'Bio Anda akan muncul di sini. Isi formulir di sebelah kiri untuk memperbarui pratinjau.';
}

// Pasang event listener untuk input teks
[inputNama, inputJabatan, inputBio].forEach(el => {
  el.addEventListener('input', updatePreview);
});

// Jalankan saat pertama kali
updatePreview();
