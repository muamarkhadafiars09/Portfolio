# Design Skill Notes

Gunakan catatan ini saat membantu merancang atau menyempurnakan UI. Tujuannya menghasilkan keputusan visual yang konsisten lewat brief dan feedback bertahap.

## Sebelum styling

- Minta dan rapikan struktur DOM, hierarki informasi, layout, serta state komponen terlebih dahulu.
- Tetapkan mood melalui strict visual token yang relevan: warna, tipografi, spacing, surface/material, lighting, edge, dan aturan motion.
- Jangan menebak styling dari nol. Ajukan saran dan feedback yang punya alasan serta tujuan yang bisa dibandingkan.

## Motion sebagai grammar desain

Tulis pengarahan motion seperti brief kepada animator. Sebutkan elemen, state awal dan akhir, tujuan gerak, arah, properti, kurva, durasi, dan hubungan waktunya. Pilih gerak yang membantu pengguna memahami hierarki atau perubahan.

- **Ease in:** awali gerak dengan halus, akselerasi terasa bertahap.
- **Ease out:** perlambat menjelang akhir agar elemen mendarat dengan tenang.
- **Physics:** gunakan prinsip gerak dunia nyata bila sesuai, seperti inertia, gravity, dan mass. Jangan menambahkan pantulan atau bobot bila tidak mendukung karakter dan fungsi.
- **Stagger:** atur jeda agar elemen masuk satu demi satu atau dalam kelompok, bukan semuanya serentak seperti slideshow. Urutan harus memperjelas hierarki.
- **Micro dan macro motion:** tentukan mana yang mengarahkan perhatian atau menjelaskan state, dan mana yang membentuk ritme keseluruhan halaman. Jangan biarkan keduanya bersaing.

Contoh brief: `Kartu proyek naik dari posisi awal dengan ease in yang lembut, lalu memakai ease out untuk mendarat. Beri stagger pendek mengikuti urutan baca. Gunakan inertia ringan hanya jika terasa sesuai dengan material; hindari pantulan yang mengalihkan perhatian.`

Hormati reduced-motion dan sediakan state akhir yang jelas tanpa mengandalkan animasi.

## Feedback loop

Kerjakan satu komponen atau satu bug/isu per siklus. Lihat hasilnya, jelaskan satu masalah yang paling terasa, minta satu perubahan terarah, lalu ulangi sampai pas. Revisi puluhan kali pada satu komponen tetap wajar bila setiap putaran punya tujuan.

Gunakan AI untuk saran dan kritik yang terarah, bukan untuk memutuskan semua styling secara otomatis. Untuk keputusan yang belum pasti, rancang A/B testing dengan satu variabel utama, misalnya:

- surface/material: matte vs glossy;
- lighting/edge: cahaya lembut dan tepi halus vs kontras dan tepi tegas;
- micro-interaction: respons lokal vs respons yang lebih ekspresif;
- macro animation: gerak halaman yang tenang vs gerak yang lebih kuat.

Bandingkan varian pada ukuran dan state yang sama. Catat tujuan pengujian dan alasan memilih hasilnya.

## Urutan kerja

1. Struktur DOM dan layout.
2. Mood dan visual token.
3. Penerapan visual per komponen.
4. Feedback loop dan A/B testing terarah.
5. Micro-interaction, motion, dan timing.

Lihat [`../design.md`](../design.md) untuk grammar visual dan [`../workflow.md`](../workflow.md) untuk alur kerja.
