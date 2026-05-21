// Navigasi Mobile (Hamburger Menu)
const mobileMenu = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Menutup menu saat link diklik (untuk mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Penanganan Gambar Gagal Dimuat
document.querySelectorAll('img').forEach(img => {
    img.onerror = function() {
        this.style.display = 'none'; // Sembunyikan gambar yang rusak
        const fallback = document.createElement('div');
        fallback.className = 'img-fallback';
        fallback.innerText = 'Gambar tidak tersedia';
        this.parentNode.insertBefore(fallback, this);
    };
});

// Efek Scroll Halus (Smooth Scroll ditangani oleh CSS 'scroll-behavior')
// Tambahan animasi muncul saat scroll sederhana
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .section-title').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});