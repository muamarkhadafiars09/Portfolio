---
name: maintain-mk-portfolio
description: Rawat dan uji portfolio Muamar Khadafi Arsyad (MK). Gunakan untuk meneruskan redesign Next.js, memperbaiki GSAP ScrollTrigger, mengubah intro mk., folder stack, Experience, Toolkit, Selected Work, motto, CTA atau Contact, dan menyiapkan pemeriksaan pra-rilis proyek ini.
---

# Portfolio MK

1. Baca `design.md` di akar proyek, terutama keputusan bertanggal paling baru. Dari direktori skill, lokasinya `../../../design.md`. Cocokkan dengan permintaan terbaru dan kode sekarang. Gunakan `workflow.md` dan `design/skill.md` untuk proses revisi; perlakukan `MEMORY.md` lama sebagai riwayat, bukan spesifikasi terbaru.
2. Periksa status kerja dan ruang lingkup. Jika hanya ada HTML atau patch, sebutkan batasnya. Jangan menganggap perubahan prototype sudah terpasang di aplikasi atau sudah live. Jangan terapkan patch lama di atas perubahan baru.
3. Jelaskan perubahan yang diminta dalam bahasa Indonesia santai. Pertahankan copy UI berbahasa Inggris. Kerjakan keputusan yang sudah jelas. Tanyakan dulu perubahan lain, terutama copy, arah gerak, aset, urutan atau layout. Jika referensi tidak bisa diamati, minta klip atau tawarkan opsi konkret. Jangan menebak.
4. Ubah satu bagian per iterasi. Ambil data dari `src/content/`. Edit struktur di `app/folders/page.tsx`, token dan responsivitas di `folders.module.css`, dan interaksi di `folderMotion.ts` dalam direktori yang sama. Pastikan `app/page.tsx` dan `/folders` tetap sesuai. Jangan edit bundle minified sebagai sumber utama.
5. Lakukan pemeriksaan yang relevan di bawah. Catat hasil, asumsi dan hal yang belum diuji. Jika ada keputusan desain baru, perbarui `design.md` dengan tanggal tanpa menghapus catatan lama.

## Pilih titik perubahan

- **Intro:** ikat pan kamera dan rotasi Y pada progres yang sama. Untuk memperberat scroll, ubah jarak lokal, bukan kecepatan roda mouse global. Cek posisi nama, waktu buka homebar, kilap di pointer, dan jarak motto setelahnya.
- **Motto atau CTA:** telusuri `addWave` dan pemanggilnya. Bedakan perilaku baris motto dari frasa CTA. Uji huruf sempit, spasi, frasa terakhir, kelancaran saat berbalik, dan zoom tanpa clipping. Pertahankan satu label aksesibel per kalimat.
- **Folder:** pertahankan artwork asli, rasio, urutan lapisan, area klik, shortcut teks, fokus dan navigasi langsung. Pastikan orang tetap bisa membaca semua section tanpa klik.
- **Experience, Toolkit, Work:** pertahankan urutan data, satu panel atau aplikasi per langkah, dan fallback saat panel tidak muat. Jaga jalur ke detail dan halaman koleksi. Jangan menambahkan foto About atau kategori Toolkit yang sudah dibuang.
- **Lifecycle:** batasi selector ke root portfolio. Lepas listener, observer, timeline dan pin saat unmount atau pergantian media. Segarkan pengukuran setelah font atau ukuran berubah. Jaga reduced motion, deep link dan fokus setelah scroll otomatis.

## Verifikasi dan serah terima

- Jika tersedia ekspor HTML statis, jalankan dari akar proyek: `node .agents/skills/maintain-mk-portfolio/scripts/check-preview.mjs "path/ke/explore-the-folders.html"`. Baca semua perbedaan. Pemeriksa ini hanya membaca markup v13, bukan server Next.js atau visual browser. Ubah ekspektasi hanya setelah perubahan disetujui.
- Jalankan `npm run typecheck` dan, bila memungkinkan, `npm run build`. Uji desktop, HP, layar pendek, keyboard, reduced motion, scroll dua arah dan shortcut mengikuti checklist `design.md`. Pisahkan hasil nyata, simulasi, dan hal yang terblokir.
- Laporkan file yang berubah dan cara mengecek efeknya. Hormati permintaan “sebelum rilis”: jangan push, deploy, atau mengubah konfigurasi produksi tanpa izin eksplisit untuk tindakan tersebut.
