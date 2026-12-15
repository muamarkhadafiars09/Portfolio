# Design Direction

Dokumen ini menetapkan grammar visual dan cara mengambil keputusan desain. Gunakan sebagai kontrak bersama sebelum membuat styling agar hasil punya arah yang konsisten dan tidak terasa seperti template.

## Prinsip desain

- **Struktur dahulu.** Sepakati DOM, hierarki informasi, layout, dan state sebelum memilih detail styling.
- **Token yang jelas.** Tetapkan mood melalui aturan yang bisa dipakai ulang—warna, tipografi, spacing, surface/material, lighting, edge, dan motion.
- **AI sebagai rekan kritik.** Minta saran dan feedback yang beralasan. Jangan minta AI mengarang styling tanpa brief atau token.
- **Iterasi terarah.** Tinjau satu komponen atau satu isu per putaran; lakukan revisi sebanyak yang dibutuhkan sampai terasa tepat.
- **Motion adalah grammar desain.** Gerak mengomunikasikan hierarki, hubungan, perubahan state, dan karakter; ia bukan hiasan tambahan.

## Grammar visual

Sebelum implementasi, tulis token yang relevan dan cara pemakaiannya:

| Area | Tetapkan |
| --- | --- |
| Mood | Kesan yang ingin dibangun dan hal yang harus dihindari |
| Warna | Peran warna, kontras, dan kombinasi yang diizinkan |
| Tipografi | Peran font, ukuran, bobot, dan hierarki |
| Spacing/layout | Skala jarak, grid, alignment, dan batas responsif |
| Surface/material | Karakter bidang, tekstur, transparansi, dan kedalaman |
| Lighting/edge | Arah dan intensitas cahaya, bayangan, outline, serta ketegasan tepi |
| Motion | Tujuan gerak, properti yang bergerak, easing, durasi, stagger, dan batas gerak |

Tidak semua bagian perlu seluruh token. Pilih hanya yang membantu menyampaikan mood dan fungsi.

## Kolaborasi dan A/B testing

Minta AI mengusulkan pilihan beserta alasan dan dampaknya, bukan mengambil alih seluruh keputusan visual. Uji satu pertanyaan pada satu waktu. Contoh: **A** memakai surface matte dan edge lembut; **B** memakai surface glossy dan edge tegas. Bandingkan pada komponen serta state yang sama, lalu pilih berdasarkan keterbacaan, kecocokan mood, dan fungsi.

Variabel yang dapat diuji terpisah meliputi surface/material, lighting/edge, skala atau kepadatan layout, serta micro/macro animation. Jangan mengubah semua variabel sekaligus karena hasilnya sulit dibandingkan.

## Alur penerapan

1. Rapi dan sepakati struktur DOM, layout, konten, serta state.
2. Tetapkan mood dan strict visual token yang relevan.
3. Terapkan grammar visual pada komponen.
4. Minta feedback spesifik, lalu iterasi satu komponen atau satu isu.
5. Setelah bentuknya tepat, poles micro-interaction, motion, dan timing.

Detail pengarahan gerak dan siklus revisi ada di [`design/skill.md`](design/skill.md). Proses tahap demi tahap ada di [`workflow.md`](workflow.md).

## Portfolio MK · keputusan 15 Desember 2026

**Acuan: prototype 13, sebelum rilis.** Buka `explore-the-folders.html` untuk menilai hasil. Gunakan `explore-the-folders.patch` untuk integrasi Next.js. Keduanya merekam revisi yang sama. Jangan menyamakan preview dengan situs produksi.

Catatan ini memperbarui tahap eksplorasi 11 Desember di `MEMORY.md`. Folder sekarang **jalan pintas**. Semua isi utama tetap bisa dicapai dengan scroll, tanpa harus membuka folder. Usulan membalik halaman binder lewat scroll belum disetujui. Pertahankan akses ke koleksi lengkap melalui `/work`.

### Alur baca dan tindakan

| Urutan | Yang dilihat pengunjung | Interaksi yang harus tetap berfungsi |
| --- | --- | --- |
| Intro · `#top` | Logo hitam **mk.** di tengah matahari dan bukit abstrak bertekstur. | Sorotan putih mengikuti pointer pada huruf saat diam. Scroll memutar logo seperti koin, mengecilkannya ke kiri atas, dan menggeser kamera ke kanan. |
| Identitas | **Muamar Khadafi Arsyad** lalu **Graphic Designer & Social Media Specialist** masuk dari kanan. | Bilah kaca membulat sejajar logo, berisi Folders, Work, Contact. Tahan scroll maju selama bilah terbuka, lalu lepaskan. |
| Motto | “I turn ideas into visuals worth a second look.” | Satu baris besar mengalir ke kiri. Huruf muncul satu per satu dalam gelombang sesuai jarak scroll. |
| Explore the folders · `#folders` | Artwork dan warna folder asli, termasuk foto di dalam tumpukan. | Work, About, Experience, Contact melompat ke bagian masing-masing. CV membuka `/cv.pdf`. Tab visual dan tautan teks harus sama-sama berfungsi. |
| About me · `#folder-about` | Bio dan pendidikan. | Jangan ulangi foto. Tahan bagian sebentar hanya di layar yang cukup luas. |
| Experience · `#folder-experience` | PT Feducation → Karang Taruna (RT/RW). | Scroll vertikal menggeser satu panel penuh ke kiri. Panel berikut masuk dari kanan. Pertahankan tautan `/experience`. |
| Toolkit · `#toolkit` | Canva → Figma → CapCut → Microsoft Office. | Empat kartu aplikasi, satu per satu. Kartu lama mengecil dan menghilang saat kartu baru naik. Jangan tampilkan kategori skill lain. |
| Selected work · `#folder-work` | Lima karya terpilih dari data proyek. | Preview gambar saat hover atau fokus. Judul membuka `/karya/{slug}`. All projects menuju `/work`. |
| CTA sebelum Contact | “Let’s give them” → “a reason to” → “look twice.” | Satu frasa besar setiap kali. Huruf terungkap berurutan dari kiri, frasa membesar 8%, berhenti sejenak, keluar ke kanan. Jangan balik urutan baca. |
| Get in touch · `#folder-contact` | Ketersediaan, lokasi, email, WhatsApp, Instagram. | Folders dan Back to top membawa pengunjung kembali. Shortcut Contact dari homebar atau folder langsung menuju footer. |

Motto dan CTA menghubungkan “a second look” dengan “look twice.” Pertahankan ejaan, tanda baca, dan bahasa Inggris di UI. Jika copy perlu diubah, ajukan pilihan dulu. Untuk diskusi dengan pemilik, gunakan bahasa Indonesia santai.

### Sistem visual

- **Warna:** ivory `#f5f0e7` untuk kanvas, espresso `#30241f` untuk teks dan bidang gelap. Aksen sand `#dcc9ae`, olive `#73775a`, clay `#bc6847`, mocha `#795548`. Jangan terapkan filter warna global ke artwork atau karya.
- **Huruf:** Cabinet Grotesk 800 untuk judul, Satoshi untuk isi, Instrument Serif italic untuk aksen dan monogram. Cek fallback Plus Jakarta Sans, Arial, dan Times New Roman. Ukur ulang lebar teks setelah font siap.
- **Ruang:** margin utama `clamp(1.3rem, 6vw, 7rem)`. Gunakan `100svh` untuk panggung sinematik. Judul rapat (line-height 0,98, tracking −0,035 em), teks isi 1,4. Homebar transparan dengan blur 22 px, outline terang dan radius penuh.
- **Material:** matahari hangat, tiga lapisan bukit, grain lembut. Pertahankan bentuk, urutan lapisan, rasio dan area klik aset `public/images/folders/tray-*.webp`. Efek kaca milik homebar, bukan semua panel.

### Koreografi GSAP · nilai acuan revisi 13

Nilai berikut menjelaskan implementasi saat ini. Durasi tween yang diikat ke scroll menentukan **proporsi jarak**, bukan waktu tunggu tetap atau jumlah takik roda mouse. Saat scroll dibalik, posisi harus mengikuti jalur semula.

- **Kamera dan koin** berbagi satu timeline. `panDuration = 4.24`, dua kali nilai sebelumnya. Matahari bergerak ke kiri sejauh 0,68 lebar layar; bukit belakang, tengah, depan masing-masing 0,88 / 1,16 / 1,52. Lebarkan gambar sampai akhir lintasan agar tepi kanvas tidak terlihat. Putar sumbu Y dari −24° ke −366°, bukan satu putaran datar di sumbu Z.
- **Masuk ke nama:** mulai pudarkan lanskap pada 77% perjalanan dan munculkan nama pada 90%. `arrival = panDuration + 0.6`. Homebar memakai jeda 0,22 detik dan reveal 0,58 detik. Jangan kunci scroll balik atau memblokir navigasi hash. Saat logo mulai bergerak, matikan kilap pointer.
- **Motto:** `mottoAt = arrival + 0.34`, `waveDuration = 4.23`, scrub 0,33. Hitung urutan dari posisi huruf sebenarnya. Spasi memisahkan kata tanpa animasi tersendiri. Jangan memperlambat semua section untuk mengubah berat intro.
- **Folder:** tilt selang-seling, `back.inOut(1.35)`, stagger 0,06, scrub 0,32. Beri fase diam agar area klik tepat. Arah urutan keluar dibalik. Hover/fokus mengangkat lembar 8%; aktivasi shortcut internal mengangkatnya lebih jauh sebelum pindah fokus.
- **Experience dan Toolkit:** gunakan jarak relatif tinggi viewport, masing-masing 1,22 per perpindahan panel dan 0,86 per pergantian kartu. Scrub 0,4 dan 0,32. Hitung kembali saat ukuran layar berubah.
- **CTA:** per frasa, pakai maksimum 87% lebar panggung. Masuk dari kiri sampai progres 0,18, munculkan huruf pada 0,09–0,63, zoom dari `fit / 1.08` ke `fit` sampai 0,80 lalu keluar ke kanan. Scrub 0,28. Beri waktu membaca sebelum transisi berikutnya.

### Peta implementasi dan sumber

| Lokasi | Tanggung jawab |
| --- | --- |
| `app/page.tsx` dan `app/folders/page.tsx` | Beranda dan `/folders` berbagi komposisi. Periksa `motto`, `closingPhrases`, `folders` dan `featured`. |
| `app/folders/FolderSequence.tsx` | Integrasi React, `useGSAP` dan pembersihan saat unmount. |
| `app/folders/folderMotion.ts` | `paintLandscape`, `bindPortfolio`, `addWave`, ScrollTrigger, ScrollToPlugin, hash, pointer dan fokus. |
| `app/folders/folders.module.css` | Token, tipografi, state, breakpoint dan tampilan statis. |
| `src/content/` | Ambil identitas dan link dari `site.ts`, bio dari `about.ts`, pengalaman dari `experience.ts`, aplikasi dari grup Tools di `skills.ts`, karya dari `projects.ts`. |

Stack acuan: Next.js 14 App Router, React 18, TypeScript, CSS Modules dan GSAP. Preview HTML memuat aset tertanam dan bisa mengarah ke situs live untuk halaman detail. Uji juga routing di aplikasi Next.js.

**Referensi:** [portfolio live](https://muamar-khadafi.vercel.app/) untuk identitas dan konten; [Guillaume Zhu](https://guillaumezhu.com/) untuk ritme scroll; [Pinterest](https://id.pinterest.com/pin/957085358282167118/) dan klip yang dikirim pemilik untuk gerak folder. Ikuti pilihan pemilik di atas. Jika gerakan referensi tidak bisa dilihat, minta rekaman atau pilihan arah; jangan mengklaim hasil identik.

### Pemeriksaan sebelum rilis

**Bukti saat revisi 13:** pemeriksaan TypeScript, `git apply --check` patch aplikasi, dan simulasi GSAP untuk timing, urutan huruf, zoom serta scroll balik berhasil. Simulasi ukuran 320, 390, 1265, dan 1920 px bukan pemeriksaan visual di browser. Build produksi terbaru dan QA visual masih perlu dijalankan.

- [ ] Cek perubahan lokal. Jalankan `git apply --check explore-the-folders.patch` hanya jika perubahan belum terpasang. Jangan timpa pekerjaan yang lebih baru.
- [ ] Jalankan `npm run typecheck` dan `npm run build` di lingkungan yang bisa memuat dependensi dan font. Buka `/` serta `/folders`.
- [ ] Uji mouse, trackpad, sentuhan dan keyboard di desktop dan HP. Cek scroll pelan, cepat, balik di tengah gerak, resize dan perubahan orientasi. Periksa tumpang tindih, bingkai kosong, potongan huruf dan pin yang tertinggal.
- [ ] Pastikan homebar tidak menahan scroll terus-menerus. Uji tautan langsung `#folder-experience` dan `#folder-contact`, semua folder, CV, detail karya, kontak, tombol kembali dan fokus keyboard.
- [ ] Uji lebar 720/721 px, tinggi 479/480 dan 639/640 px. Jika panel tidak muat, biarkan Experience dan Toolkit vertikal. Dengan `prefers-reduced-motion: reduce`, semua konten harus terbaca tanpa pin. Pertahankan label lengkap untuk pembaca layar dan sembunyikan huruf dekoratif dari aksesibilitas.
- [ ] Minta persetujuan terpisah sebelum menerbitkan perubahan. Catat versi, keputusan yang berubah, bukti pengujian, dan sisa risiko di sini setelah tiap revisi.
