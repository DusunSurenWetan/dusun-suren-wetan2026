/* Menampilkan berita & galeri dari data/berita.json dan data/galeri.json
   (data ini diubah lewat panel admin di /admin/). Tidak perlu diedit manual. */
(function () {
    function buat(tag, atribut, anak) {
        var e = document.createElement(tag);
        Object.keys(atribut || {}).forEach(function (k) {
            if (k === 'teks') e.textContent = atribut[k];
            else e.setAttribute(k, atribut[k]);
        });
        (anak || []).forEach(function (a) { e.appendChild(a); });
        return e;
    }

    function ambil(url) {
        return fetch(url, { cache: 'no-cache' }).then(function (r) {
            if (!r.ok) throw new Error('Gagal memuat ' + url);
            return r.json();
        });
    }

    function tampilkan(wadah, url, bangunKartu, pesanKosong) {
        ambil(url).then(function (data) {
            var daftar = (data && data.items) || [];
            var batas = parseInt(wadah.getAttribute('data-limit'), 10);
            if (batas > 0) daftar = daftar.slice(0, batas);
            wadah.textContent = '';
            if (!daftar.length) {
                wadah.appendChild(buat('p', { teks: pesanKosong }));
                return;
            }
            daftar.forEach(function (item) { wadah.appendChild(bangunKartu(item)); });
            if (window.siapkanMotion) window.siapkanMotion(wadah);   // animasi muncul
        }).catch(function () {
            wadah.textContent = '';
            wadah.appendChild(buat('p', { teks: 'Konten belum dapat dimuat. Silakan muat ulang halaman.' }));
        });
    }

    function kartuBerita(b) {
        return buat('div', { 'class': 'news-card' }, [
            buat('img', { 'class': 'news-img', src: b.gambar || '', alt: b.judul || '', loading: 'lazy' }),
            buat('div', { 'class': 'news-content' }, [
                buat('h3', { 'class': 'news-title', teks: b.judul || '' }),
                buat('p', { 'class': 'news-text', teks: b.ringkasan || '' })
            ])
        ]);
    }

    function kartuGaleri(g) {
        return buat('div', { 'class': 'gallery-item' }, [
            buat('img', { 'class': 'gallery-img', src: g.gambar || '', alt: g.keterangan || 'Foto galeri', loading: 'lazy' }),
            buat('div', { 'class': 'gallery-caption', teks: g.keterangan || '' })
        ]);
    }

    document.querySelectorAll('[data-berita]').forEach(function (w) {
        tampilkan(w, 'data/berita.json', kartuBerita, 'Belum ada berita.');
    });
    document.querySelectorAll('[data-galeri]').forEach(function (w) {
        tampilkan(w, 'data/galeri.json', kartuGaleri, 'Belum ada foto di galeri.');
    });
})();