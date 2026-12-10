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
        }).catch(function () {
            wadah.textContent = '';
            wadah.appendChild(buat('p', { teks: 'Konten belum dapat dimuat. Silakan muat ulang halaman.' }));
        });
    }

    function kartuBerita(b) {
        return buat('div', { 'class': 'news-card' }, [
            buat('img', {
                src: b.gambar || '', alt: b.judul || '', loading: 'lazy',
                style: 'width: 100%; height: 200px; object-fit: cover; border-radius: 8px 8px 0 0;'
            }),
            buat('div', { 'class': 'news-content' }, [
                buat('h3', { style: 'margin-bottom: 0.5rem; font-size: 1.2rem;', teks: b.judul || '' }),
                buat('p', { style: 'font-size: 0.9rem; color: #666;', teks: b.ringkasan || '' })
            ])
        ]);
    }

    function kartuGaleri(g) {
        return buat('div', { 'class': 'gallery-item' }, [
            buat('img', { src: g.gambar || '', alt: g.keterangan || 'Foto galeri', 'class': 'gallery-img', loading: 'lazy' }),
            buat('div', { style: 'padding: 1rem; text-align: center; font-weight: 600;', teks: g.keterangan || '' })
        ]);
    }

    document.querySelectorAll('[data-berita]').forEach(function (w) {
        tampilkan(w, 'data/berita.json', kartuBerita, 'Belum ada berita.');
    });
    document.querySelectorAll('[data-galeri]').forEach(function (w) {
        tampilkan(w, 'data/galeri.json', kartuGaleri, 'Belum ada foto di galeri.');
    });
})();
