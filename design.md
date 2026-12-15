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

### 15 Desember 2026 - Revisi 14 (preview saja)

- Dua frasa awal CTA tetap. Setelah gelombang huruf "look twice." selesai, titik terakhir jatuh dengan ease-in (power2.in) selama 0,46 ketukan scroll. Pin dilepas saat titik mencapai batas bawah. Contact naik mengikuti scroll, sementara sisa teks bergeser ke kanan. Scroll balik mengembalikan titik. Mode reduced motion dan layar di bawah 480 px tetap tanpa pin.
- Preview Vercel: https://muamar-khadafi-5k7mlsntv-khadafiars.vercel.app/ (tanpa push ke main atau promosi produksi).
- TypeScript dan build Vercel lolos. Simulasi GSAP dua arah pada tujuh ukuran layar lolos; / dan /folders merespons HTTP 200. Gerak di browser dan sentuhan perangkat fisik belum diverifikasi.

### 15 Desember 2026 - Revisi 15 (preview saja, menggantikan aturan CTA revisi 13 dan 14)

- Pertahankan teks CTA, tetapi tampilkan sebagai satu baris besar berkelanjutan seperti motto, bukan tiga frasa bergantian. Huruf muncul mengikuti scroll, zoom 8%. Gelombang mereda saat pusat titik terakhir mencapai 50% lebar panggung. Setelah jeda singkat, titik jatuh dengan power2.in. Saat pin berakhir, teks ikut naik bersama halaman dan Contact muncul tanpa mengulang kalimat ke arah sebaliknya.
- Scroll balik membalikkan gerak yang sama. Mode reduced motion dan layar di bawah 480 px tetap menampilkan kalimat yang bisa membungkus tanpa pin.
- Preview Vercel: https://muamar-khadafi-ax2eun7y9-khadafiars.vercel.app/ (tanpa push ke main atau promosi produksi).
- TypeScript, build Vercel, dan simulasi GSAP dua arah pada tujuh ukuran layar termasuk pengukuran ulang titik lolos. / dan /folders merespons HTTP 200 dengan satu kalimat CTA. Belum ada pemeriksaan visual animasi di Chrome atau perangkat fisik. Gerak referensi tidak diputar; keputusan mengikuti pilihan pemilik.

### 15 Desember 2026 - Revisi 16 (preview saja, menggantikan gerak CTA dan Contact V15)

- Acuan gerak: rekaman pemilik 141332, sekitar detik 6-20 (huruf menelusuri kurva), 21-25 (titik dan bukaan panel), 26-31 (scroll balik). Pertahankan copy, font dan palet MK, bukan warna ungu rekaman. Gerak disesuaikan dengan panjang kalimat MK.
- ScrollTrigger mengatur satu progres bolak-balik. Huruf bergiliran muncul dekat tengah layar, miring mengikuti jalur naik-turun dan bergeser ke kiri. Titik berhenti di tengah, turun dengan ease-in, lalu bukaan lingkaran memperlihatkan seluruh panel beserta isinya. Sisa teks naik dan tetap terlihat di atas panel. Latar awal warna ivory seperti CTA.
- Panel espresso dengan sudut membulat dan margin luar, tinggi minimum 48svh di desktop, mengikuti isi di HP. Arahkan navigasi ke #folder-contact sampai akhir animasi. Layar pendek dan reduced motion menampilkan konten tanpa animasi CTA atau masking.
- Setelah jeda intro, logo dan homebar bersama-sama keluar ke atas saat scroll turun, kembali saat scroll naik. Ambang perubahan 8 px untuk mengurangi kedipan trackpad; navigasi keyboard tetap terlihat.
- Preview: https://muamar-khadafi-6gmr7yyo3-khadafiars.vercel.app/ (tanpa push atau promosi produksi). TypeScript, build Vercel dan simulasi GSAP dua arah pada delapan ukuran layar lolos. / dan /folders merespons HTTP 200. QA visual Chrome, trackpad, anchor dan perangkat sentuh masih perlu dicoba langsung.

### 15 Desember 2026 - Revisi 17 (kamera CTA, preview saja)

- Pertahankan lengkungan huruf V16. Ikuti huruf yang baru terbaca di sekitar 50% lebar layar dengan ayunan vertikal kecil (sekitar 46-54% tinggi layar selama gerak utama). Di akhir, arahkan pusat titik ke 50% pada kedua sumbu sebelum jatuh. Jangan pusatkan keseluruhan kalimat atau mengunci jalur secara kaku.
- Satu transform untuk kamera, posisi dan sudut huruf dihitung saat pengukuran. Gunakan interpolasi kubik dengan garis singgung yang sama antarruas untuk menghindari sentakan saat melewati huruf. Scrub CTA 0,5 detik. Homebar, motto dan bentuk panel Contact tidak berubah.
- Preview: https://muamar-khadafi-d92s6jwt7-khadafiars.vercel.app/. TypeScript dan simulasi GSAP maju-mundur pada delapan ukuran layar lolos. Metrik posisi memakai model lebar huruf; cek rasa gerak dengan font asli di Chrome dan trackpad secara terpisah.

### 15 Desember 2026 - Prototipe 03: Living Landscape (V18, preview saja)

- Basis produksi V17. Eksperimen ini hanya mengubah latar bagian nama; tidak menambahkan artwork, foto, teks atau durasi scroll. Nama, profesi, logo, homebar dan bagian berikutnya tetap.
- Matahari intro bergeser ke kiri lalu mengambil posisi di sekitar 69% lebar layar di belakang baris pertama nama. Skala akhir 64% dari awal, opasitas 48%. Tiga bukit tetap di bagian bawah dengan opasitas 11,5-13,5% di atas latar ivory.
- Pointer halus menggerakkan tiga lapisan dengan kedalaman berbeda dan matahari bergerak berlawanan. Tidak memerlukan hover di layar sentuh. Latar memudar ketika nama beralih ke motto, dan kembali ketika scroll dibalik. Mode reduced motion tetap menampilkan konten statis.
- Preview: https://muamar-khadafi-7b7xbfif9-khadafiars.vercel.app/. TypeScript dan simulasi GSAP dua arah pada tujuh ukuran layar lolos. Perlu tinjauan visual di perangkat nyata untuk menilai kontras, posisi matahari dan kekuatan parallax. Jangan promosikan prototipe tanpa persetujuan pemilik.

### 15 Desember 2026 - Prototipe 02: Interactive Typography (V19, preview saja)

- Alternatif berbasis V17. V18 tidak dipilih; jangan gabungkan lanskap V18 dengan bagian nama ini. Pertahankan pan intro V17, rotasi logo, ritme scroll, jeda homebar dan transisi motto.
- Nama depan masuk dari samping. Huruf miring Arsyad tersingkap berurutan dengan sapuan tinta terakota di atas kertas bertekstur tipis. Gunakan teks asli, bukan gambar tanda tangan.
- Pada perangkat dengan hover, huruf di dekat pointer terangkat dan sedikit berputar. Gerakan horizontal di kedua baris nama memilih satu dari lima thumbnail Selected Work. Posisikan karya di atas nama, atau di sisi Arsyad bila ruang vertikal terbatas. Hilangkan preview saat pointer keluar atau scroll berlanjut. Tidak perlu hover untuk membaca nama atau menjelajahi karya.
- Preview: https://muamar-khadafi-fzkqpb772-khadafiars.vercel.app/. TypeScript dan simulasi GSAP di tujuh ukuran layar lolos, termasuk scroll balik, pergantian karya dan kondisi tanpa hover. Belum diverifikasi secara visual di Chrome. Tidak mengubah produksi tanpa persetujuan pemilik.

### 15 Desember 2026 - V20: huruf menjadi karya (preview saja)

- Menggantikan kartu mengambang V19. Pada hover, ganti satu huruf di tempatnya dengan thumbnail 4:5 dari lima karya Selected Work secara bergiliran. Huruf lain bergeser untuk memberi ruang, sementara area deteksi tetap pada posisi asli. Geser dan miringkan thumbnail sesuai posisi pointer pada kedua sumbu.
- Spasi tidak memunculkan gambar. Ketika pointer meninggalkan nama, jendela kehilangan fokus, atau scroll berlanjut, kembalikan teks dan jarak awal. Pertahankan sapuan tinta Arsyad, latar kertas, satu label aksesibel untuk nama lengkap dan fallback tanpa hover.
- Preview: https://muamar-khadafi-5peswzczl-khadafiars.vercel.app/. TypeScript dan simulasi tujuh ukuran layar lolos, termasuk 19 posisi huruf, gerak pointer, scroll balik dan kondisi layar sentuh. Pemeriksaan visual Chrome masih diperlukan. Produksi tetap V17.

### 15 Desember 2026 - V21: kembalikan gaya Arsyad (preview saja)

- Kembalikan Arsyad ke serif miring espresso dan gerakan masuk dari kanan seperti V17. Ikuti baris pertama dengan stagger 0,10; hilangkan warna terakota dan sapuan tinta. Pertahankan thumbnail interaktif V20 pada kedua baris dan tekstur kertas.
- Preview: https://muamar-khadafi-lb5g9zdvq-khadafiars.vercel.app/. TypeScript dan simulasi GSAP tujuh ukuran layar lolos untuk urutan masuk, scroll balik, pergantian thumbnail dan fallback sentuh. Belum ditinjau secara visual di Chrome.
