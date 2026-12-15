# Workflow

## Prinsip

Kerja bertahap dengan AI. Kunci struktur lebih dulu, lalu arah visual, kemudian interaksi dan motion. Satu iterasi membahas satu komponen atau satu isu agar perubahan mudah dinilai.

## Urutan kerja

1. **Pahami tujuan dan batasan.** Catat pengguna, kebutuhan, konten yang tersedia, platform, dan hal yang tidak boleh diasumsikan.
2. **Rancang struktur.** Minta usulan DOM, hierarki konten, layout, dan state komponen. Rapikan struktur sebelum styling.
3. **Tetapkan grammar visual.** Tentukan mood dan token yang tegas: warna, tipografi, spacing, radius, surface/material, lighting, edge, serta aturan penggunaan.
4. **Bangun satu bagian.** Implementasikan satu komponen atau satu isu dalam satu siklus. Jangan ubah bagian lain tanpa alasan yang terkait.
5. **Tinjau dan bandingkan.** Minta feedback yang punya tujuan. Jika arah visual belum pasti, buat opsi A/B pada variabel yang jelas—misalnya surface/material atau lighting/edge—lalu pilih berdasarkan hasil yang terlihat.
6. **Poles interaksi.** Setelah struktur dan visual stabil, kerjakan micro-interaction, motion, easing, stagger, dan timing.
7. **Ulangi sampai pas.** Beri feedback spesifik pada hasil, ubah satu hal, lalu lihat ulang. Revisi berkali-kali pada satu komponen adalah bagian normal dari proses.
8. **Rangkum keputusan.** Catat pilihan yang disetujui, token yang dipakai, isu tersisa, dan langkah berikutnya agar iterasi selanjutnya konsisten.

## Cara memberi feedback

- Sebutkan komponen, state, dan masalah yang terlihat.
- Jelaskan dampaknya pada hierarki, keterbacaan, rasa, atau penggunaan.
- Minta satu perubahan terarah dan pertahankan hal lain yang sudah disetujui.
- Minta AI memberi saran atau kritik yang spesifik; jangan menyerahkan seluruh styling untuk ditebak.
- Gunakan A/B testing untuk menjawab pertanyaan desain tertentu, bukan membuat variasi acak.

**Format ringkas:** `Komponen/state → yang terlihat → yang diharapkan → satu perubahan → cara membandingkan.`

## Batas kerja

- Jangan mulai dari styling sebelum struktur DOM/layout dan hierarki disepakati.
- Jangan menambah konten, aset, kemampuan, atau klaim yang tidak diberikan.
- Jangan mencampur banyak isu dalam satu iterasi.
- Jaga konsistensi dengan `design.md` dan `design/skill.md`.
- Pastikan aksesibilitas, responsivitas, dan perilaku reduced-motion dipertimbangkan saat interaksi dibuat.
