const bgm = document.getElementById("bgm");
const song = document.getElementById("song");
const sparkleContainer = document.getElementById("sparkle-container");

// NAVIGASI PAGE
function goTo(page, playBgm = false, stopBgm = false) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(`page${page}`).classList.add("active");

    // Jika pindah ke page 5 dari page 4 → STOP lagu ulang tahun
    if (page === 5) {
        stopSong(); // <-- KUNCI PERBAIKAN
    }

    if (stopBgm) bgm.pause();

    if (playBgm) {
        bgm.currentTime = 0;
        bgm.play();
    }
}


// HOME BUTTON
function goHome() {
    bgm.pause();
    bgm.currentTime = 0;
    goTo(1);
}

// ======== KONTROL LAGU PAGE 4 ========
function playSong() {
    song.play();
}

function pauseSong() {
    song.pause();
}

function restartSong() {
    song.currentTime = 0;
    song.play();
}

function stopSong() {
    song.pause();
    song.currentTime = 0;
}

// ======== EFEK SPARKLE ========
function createSparkle() {
    const s = document.createElement("div");
    s.classList.add("sparkle");

    // Variasi ukuran sparkle
    const rand = Math.random();
    if (rand < 0.33) s.classList.add("small");
    else if (rand > 0.66) s.classList.add("big");

    // Posisi acak
    s.style.left = Math.random() * 100 + "vw";
    s.style.top = Math.random() * 100 + "vh";

    document.body.appendChild(s);

    setTimeout(() => s.remove(), 2000);
}

// Bikin sparkle lebih sering (lebih rame)
setInterval(createSparkle, 150);

function createStar() {
    const star = document.createElement("div");
    star.classList.add("star");

    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";

    document.body.appendChild(star);

    setTimeout(() => star.remove(), 4000);
}

// Tambah bintang pelan-pelan
setInterval(createStar, 500);

