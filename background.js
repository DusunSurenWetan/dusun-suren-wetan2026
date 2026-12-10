document.body.insertAdjacentHTML("afterbegin", `
<div class="bg" aria-hidden="true">
  <div class="cahaya cahaya-1"></div>
  <div class="cahaya cahaya-2"></div>
  <div class="cahaya cahaya-3"></div>
</div>
`);


/* ===== ANIMASI MOTION (tempel di PALING BAWAH background.js) ===== */
(function () {
    if (window.__motionAktif) return;          // cegah jalan dua kali
    window.__motionAktif = true;

    var kurangiGerak = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var target = '.welcome-card, .section-title, .judul-badge, .card, .news-card, ' +
                 '.gallery-item, .umkm-card, .btn-berita';

    var io = (!kurangiGerak && 'IntersectionObserver' in window)
        ? new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                var el = e.target;
                io.unobserve(el);
                el.classList.add('in-view');
                // setelah selesai, lepas class agar efek hover asli kembali normal
                setTimeout(function () {
                    el.classList.remove('reveal', 'in-view');
                    el.style.removeProperty('--d');
                }, 1100);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
        : null;

    // Siapkan animasi muncul untuk semua kartu di dalam "root"
    window.siapkanMotion = function (root) {
        if (!io) return;
        var hitung = new Map();
        (root || document).querySelectorAll(target).forEach(function (el) {
            if (el.dataset.motion) return;
            if (el.parentElement && el.parentElement.closest(target)) return; // lewati yang bersarang
            el.dataset.motion = '1';
            var p = el.parentElement;
            var n = hitung.get(p) || 0;
            hitung.set(p, n + 1);
            el.style.setProperty('--d', ((n % 4) * 0.1) + 's');
            el.classList.add('reveal');
            io.observe(el);
        });
    };

    function mulai() { window.siapkanMotion(document); }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mulai);
    } else {
        mulai();
    }

    // Transisi halus saat pindah halaman
    if (!kurangiGerak) {
        document.addEventListener('click', function (e) {
            var a = e.target.closest && e.target.closest('a[href]');
            if (!a || e.defaultPrevented || e.button !== 0 ||
                e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            if (a.target && a.target !== '_self') return;
            var url;
            try { url = new URL(a.href, location.href); } catch (err) { return; }
            if (url.origin !== location.origin || url.pathname === location.pathname) return;
            e.preventDefault();
            document.body.classList.add('halaman-keluar');
            setTimeout(function () { location.href = a.href; }, 280);
        });
        window.addEventListener('pageshow', function (e) {
            if (e.persisted) document.body.classList.remove('halaman-keluar');
        });
    }
})();