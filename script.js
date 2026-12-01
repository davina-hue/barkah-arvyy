// 0. Container Pembuka Melayang (Ukuran HP)
document.body.classList.add('no-scroll');

const params = new URLSearchParams(window.location.search);
const tamu = params.get('to');
if (tamu) {
    document.getElementById('guestName').innerText = tamu;
}

function masukUndangan() {
    const page = document.getElementById('welcomePage');
    const backdrop = document.getElementById('welcomeBackdrop');

    page.classList.add('swallow-out');
    backdrop.classList.add('hide');
    document.body.classList.remove('no-scroll');

    if (!isPlaying) {
        toggleMusic();
    }

    setTimeout(() => {
        backdrop.style.display = 'none';
    }, 760);
}

// 1. Kontrol Musik Latar
const audio = document.getElementById('bg-music');
const musicIcon = document.getElementById('music-icon');
let isPlaying = false;

function toggleMusic() {
    if (isPlaying) {
        audio.pause();
        musicIcon.className = 'fas fa-play';
    } else {
        audio.play().catch(() => {});
        musicIcon.className = 'fas fa-pause';
    }
    isPlaying = !isPlaying;
}

// 2. Hitung Mundur (Ubah tanggal di bawah ke tanggal acara Anda)
const targetDate = new Date("2026-12-19T08:00:00").getTime(); 

function updateCountdown() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days < 10 ? '0' + days : days;
        document.getElementById("hours").innerText = hours < 10 ? '0' + hours : hours;
        document.getElementById("minutes").innerText = minutes < 10 ? '0' + minutes : minutes;
        document.getElementById("seconds").innerText = seconds < 10 ? '0' + seconds : seconds;
    } else {
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 3. Form RSVP
// Pastikan bagian ini dipanggil saat halaman pertama kali dibuka
document.addEventListener("DOMContentLoaded", function() {
    loadComments(); // Memuat ucapan yang sudah tersimpan sebelumnya
});

// 3. Form RSVP
document.getElementById('wishForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('nameInput').value;
    const status = document.getElementById('attendanceInput').value;
    const msg = document.getElementById('msgInput').value;

    const newComment = {
        name: name,
        status: status,
        msg: msg
    };

    // Simpan ke localStorage agar tidak hilang saat di-refresh/dibuka orang lain di browser yang sama
    let comments = JSON.parse(localStorage.getItem('weddingComments')) || [];
    comments.unshift(newComment); 
    localStorage.setItem('weddingComments', JSON.stringify(comments));

    // Render ulang tampilan komentar di layar
    renderComments();
    
    // Reset form
    this.reset();
});

// Fungsi untuk merender/menampilkan komentar ke dalam HTML
function renderComments() {
    const container = document.getElementById('commentsContainer');
    if (!container) return;
    
    let comments = JSON.parse(localStorage.getItem('weddingComments')) || [];
    container.innerHTML = ''; // Kosongkan kontainer dulu agar tidak duplikat

    comments.forEach(comment => {
        let badgeClass = 'badge-hadir';
        let iconCheck = '✔';
        if (comment.status && comment.status.toLowerCase().includes('tidak')) {
            badgeClass = 'badge-tidak-hadir';
            iconCheck = '✖';
        }

        const commentDiv = document.createElement('div');
        commentDiv.className = 'comment-item';
        commentDiv.innerHTML = `
            <h5>${escapeHtml(comment.name)} <span class="${badgeClass}">${iconCheck} ${escapeHtml(comment.status)}</span></h5>
            <p>${escapeHtml(comment.msg)}</p>
        `;
        container.appendChild(commentDiv);
    });
}

function loadComments() {
    renderComments();
}

function escapeHtml(text) {
    if (!text) return '';
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return text.toString().replace(/[&<>"']/g, function(m) { return map[m]; });
}

// 4. Toggle Dropdown Menu
function toggleMenu() {
    const menu = document.getElementById('dropdownMenu');
    menu.classList.toggle('show');
}

window.addEventListener('click', function(e) {
    const btn = document.getElementById('menuDotsBtn');
    const menu = document.getElementById('dropdownMenu');
    if (btn && menu && !btn.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('show');
    }
});

// 5. Toggle Desktop Mode
function toggleDesktopMode() {
    document.body.classList.toggle('desktop-mode');
    const isDesktop = document.body.classList.contains('desktop-mode');
    
    const desktopText = document.getElementById('desktopText');
    const desktopIcon = document.getElementById('desktopIcon');
    
    if (isDesktop) {
        desktopText.innerText = "Mode Mobile";
        desktopIcon.className = "fas fa-mobile-alt";
    } else {
        desktopText.innerText = "Mode Desktop";
        desktopIcon.className = "fas fa-desktop";
    }
    
    toggleMenu();
}