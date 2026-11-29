---
name: SYNQ Design Spec
version: 2.1.0
scope: dua blok terpisah — desain visual (A) dan informasi/arsitektur (B)
blocks:
  A: desain visual — warna, tipografi, spasial, gerak, layout, komponen, komposisi
  B: informasi — objek, rute, navigasi, inventaris materi, istilah, batas
source-of-truth:
  tokens: synq-study-app/src/styles/tokens.css
  typography: synq-study-app/src/styles/base.css
  shell: synq-study-app/src/styles/shell.css
  components: synq-study-app/src/styles/components.css
  learning: synq-study-app/src/styles/learning.css
  pages: synq-study-app/src/styles/pages.css
  landing: synq-study-app/src/styles/landing.css
  content: synq-study-app/src/data/content.js
  routes: synq-study-app/src/App.jsx
reference-implementation: C:/Downloads/synq-study-app/synq-study-app
status: normative — any new screen must match this document, not a prototype
supersedes: ref/DESIGN.indigo-v1.md
---

# SYNQ Design Spec

Dokumen ini mendeskripsikan sistem yang **sudah terpasang** di `synq-study-app`. Semua nilai diambil langsung dari CSS dan data, bukan dikarang. Kalau dokumen dan kode berbeda, kode menang, lalu dokumen diperbaiki.

## Peta blok

Dokumen ini dipisah menjadi dua blok yang tidak boleh tercampur.

| Blok | Menjawab | Isi | Tidak boleh berisi |
|---|---|---|---|
| **A — Desain visual** | bagaimana sesuatu terlihat | warna, kontras, tipografi, spasial, radius, elevasi, gerak, layout, komponen, komposisi | rute, nama objek, alur, isi materi |
| **B — Informasi** | apa isinya dan bagaimana tersusun | objek, relasi, rute, navigasi, inventaris materi, istilah, batas | nilai hex, ukuran px, radius, durasi |

Aturan pemisahan: keputusan yang mengubah tampilan ditulis di A. Keputusan yang mengubah rute, objek, penamaan, atau urutan konten ditulis di B. Kalau satu keputusan menyentuh keduanya, tulis dampak visualnya di A dan dampak strukturnya di B, jangan digabung dalam satu paragraf.

---

# BAGIAN A — DESAIN VISUAL

## A1. Prinsip visual

Enam aturan yang membuat tampilan ini terasa seperti dirinya sendiri.

1. **Permukaan datar, kedalaman dari tepi.** Kartu tidak memakai drop shadow. Kedalaman datang dari border hairline ditambah tepi bawah tebal 4px yang berwarna lebih gelap. Saat ditekan, elemen turun 2px dan tepinya menyusut jadi 2px. Ini meniru karton, bukan kaca.
2. **Biru adalah struktur, oranye adalah posisi.** Biru `#2563eb` menandai aksi, tautan, dan state aktif. Oranye `#f27d38` hanya menandai "kamu di sini" dan "ini sumbernya": bar 4px di item navigasi aktif, titik 6px di stempel kutipan, wash pada kotak tujuan. Oranye tidak pernah dipakai sebagai warna teks di atas putih.
3. **Angka dan lokasi selalu mono.** Ukuran, halaman, menit, persentase, kunci opsi, dan hitungan memakai JetBrains Mono dengan `tabular-nums`. Prosa tidak pernah mono.
4. **Kutipan adalah objek, bukan tautan.** Sumber ditampilkan sebagai stempel: border putus-putus, titik oranye, lokasi mono. Bentuk ini muncul di semua tempat dan tidak boleh diganti menjadi link biasa atau badge biasa.
5. **Satu radius per peran.** Wadah 22–24, kontrol 12, inset 16, stempel 6, pil 999. Jangan mencampur dua radius dalam satu kelompok elemen.
6. **Gerak pendek dan fungsional.** 100–400ms, easing `cubic-bezier(0.2, 0, 0, 1)`. Tidak ada animasi dekoratif, tidak ada bounce, tidak ada parallax. Semua durasi menjadi 0 saat pengguna meminta gerak dikurangi.

Yang dilarang secara visual: gradien sebagai isi permukaan (hanya swatch tema dan pola titik di landing), bayangan besar pada kartu, border lebih dari 2px, teks putih di atas oranye, dan body copy di bawah 16px.

## A2. Token warna

### A2.1 Light (default)

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--canvas` | `#f6f7fb` | latar halaman, topbar |
| `--surface` | `#ffffff` | kartu, sidebar, panel, input |
| `--surface-inset` | `#eef0f8` | hover, segmen aktif, blok inset |
| `--text-primary` | `#181c3a` | teks utama |
| `--text-secondary` | `#5a6182` | meta, label, ikon pasif |
| `--border-subtle` | `#e2e6f3` | hairline pemisah, border kartu |
| `--border-control` | `#7c85a5` | border input, opsi, tombol sekunder |
| `--edge-tactile` | `#cfd5e8` | tepi bawah 4px kartu netral |
| `--action` | `#2563eb` | aksi utama, tautan, state aktif |
| `--action-hover` | `#1d4ed8` | hover aksi |
| `--action-edge` | `#1e40af` | tepi bawah tombol primer, border primer |
| `--on-action` | `#ffffff` | teks di atas aksi |
| `--action-wash` | `#eff6ff` | latar state terpilih/aktif |
| `--marker` | `#f27d38` | titik, bar posisi, isi penanda |
| `--marker-wash` | `#fff0e6` | latar blok tujuan, chip penanda |
| `--marker-text` | `#a8480f` | teks oranye yang aman dibaca |
| `--marker-edge` | `#b85116` | tepi elemen penanda |
| `--on-marker` | `#152b50` | teks di atas oranye |
| `--success` | `#17724e` | jawaban benar, status siap |
| `--success-wash` | `#e8f7f1` | latar benar |
| `--error` | `#b2344f` | jawaban salah, gagal proses |
| `--error-wash` | `#fdeef2` | latar salah |
| `--brand-deep` | `#152b50` | footer landing, permukaan gelap |
| `--on-brand-deep` | `#f8fafc` | teks di brand-deep |
| `--marker-on-deep` | `#ff9b61` | penanda di permukaan gelap |
| `--focus-ring` | `#1d4ed8` | ring fokus |
| `--shadow-dialog` | `0 16px 48px rgb(0 0 0 / 0.18)` | dialog, drawer |
| `--shadow-float` | `0 4px 12px rgb(0 0 0 / 0.1)` | menu, popover |
| `--scrim` | `rgb(24 28 58 / 0.4)` | latar overlay |

### A2.2 Dark

| Token | Nilai |
|---|---|
| `--canvas` | `#111428` |
| `--surface` | `#1a1f3d` |
| `--surface-inset` | `#23294f` |
| `--text-primary` | `#f8fafc` |
| `--text-secondary` | `#b4bbd8` |
| `--border-subtle` | `#2e3666` |
| `--border-control` | `#7480af` |
| `--edge-tactile` | `#0b0d1c` |
| `--action` | `#79aeff` |
| `--action-hover` | `#9cc3ff` |
| `--action-edge` | `#365fa8` |
| `--on-action` | `#111428` |
| `--action-wash` | `#192f50` |
| `--marker` | `#ff9b61` |
| `--marker-wash` | `#3d2a24` |
| `--marker-text` | `#ff9b61` |
| `--marker-edge` | `#a85c32` |
| `--on-marker` | `#111428` |
| `--success` | `#72dbaf` |
| `--success-wash` | `#173b31` |
| `--error` | `#ff9ab0` |
| `--error-wash` | `#432333` |
| `--focus-ring` | `#9cc3ff` |
| `--shadow-dialog` | `0 16px 48px rgb(0 0 0 / 0.35)` |
| `--shadow-float` | `0 4px 12px rgb(0 0 0 / 0.3)` |
| `--scrim` | `rgb(0 0 0 / 0.55)` |

Catatan: di tema gelap `--action` adalah biru muda dan `--on-action` gelap. Jangan memakai `#2563eb` di tema gelap; kontras teksnya jatuh.

## A3. Kontras terukur

Diukur dengan rumus WCAG 2.1 pada pasangan yang benar-benar dipakai di UI.

| Pasangan | Rasio | Ambang |
|---|---|---|
| text-primary / surface | 16.59:1 | AA teks |
| text-primary / canvas | 15.49:1 | AA teks |
| text-secondary / surface | 6.06:1 | AA teks |
| text-secondary / canvas | 5.66:1 | AA teks |
| text-secondary / inset | 5.32:1 | AA teks |
| action sebagai teks / surface | 5.17:1 | AA teks |
| action sebagai teks / action-wash | 4.75:1 | AA teks |
| on-action / action | 5.17:1 | AA teks |
| on-action / action-hover | 6.70:1 | AA teks |
| marker-text / marker-wash | 5.24:1 | AA teks |
| marker-text / surface | 5.84:1 | AA teks |
| success / success-wash | 5.35:1 | AA teks |
| error / error-wash | 5.34:1 | AA teks |
| on-marker / marker | 5.20:1 | AA teks |
| border-control / surface | 3.65:1 | AA non-teks |
| focus-ring / canvas | 6.26:1 | AA non-teks |
| **marker sebagai teks / surface** | **2.70:1** | **gagal** |
| **putih / marker** | **2.70:1** | **gagal** |
| dark: text-primary / surface | 15.35:1 | AA teks |
| dark: text-secondary / surface | 8.45:1 | AA teks |
| dark: text-secondary / canvas | 9.56:1 | AA teks |
| dark: action sebagai teks / surface | 7.12:1 | AA teks |
| dark: on-action / action | 8.07:1 | AA teks |
| dark: marker-text / marker-wash | 6.50:1 | AA teks |
| dark: success / success-wash | 7.31:1 | AA teks |
| dark: error / error-wash | 6.88:1 | AA teks |
| dark: border-control / surface | 4.17:1 | AA non-teks |

Dua pasangan gagal dan memang tidak boleh dipakai. Oranye `#f27d38` adalah warna isi, bukan warna teks. Untuk teks oranye pakai `--marker-text` di atas `--marker-wash`, atau `--on-marker` di atas `--marker`.

## A4. Tipografi

Font: **Plus Jakarta Sans** (`--font-sans: 'Plus Jakarta Sans', system-ui, sans-serif`) dan **JetBrains Mono** (`--font-mono: 'JetBrains Mono', ui-monospace, monospace`), keduanya di-host lokal lewat `@fontsource`.

Base body: 14px, weight 500, line-height 1.5. Judul `h1–h3` memakai letter-spacing `-0.02em`.

| Peran | Kelas | Ukuran | Weight | Line-height | Letter-spacing | Pakai untuk |
|---|---|---|---|---|---|---|
| Display | `.t-display` | `clamp(36px, 5vw, 64px)` | 700 | 1.08 | -0.03em | hero landing saja |
| Page | `.t-page` | 28px (24px < 768) | 800 | 1.2 | — | judul halaman |
| Prompt | `.t-prompt` | 24px (20px < 768) | 700 | 1.35 | — | pertanyaan aktif |
| Section | `.t-section` | 18px | 700 | 1.35 | — | judul kartu/bagian |
| Body | `.t-body` | 16px | 400 | 1.65 | — | prosa, penjelasan |
| Meta | `.t-meta` | 12px | 500 | 1.5 | — | label sekunder, waktu, status |
| Eyebrow | `.t-eyebrow` | 11px | 700 | 1.4 | 0.08em, uppercase | label grup |

Aturan ukuran:

- Prosa tidak pernah di bawah 16px. 12px hanya untuk meta sekunder dan tidak untuk kalimat penjelas.
- Prompt aktivitas dibatasi `34ch`; orientasi dan prosa dibatasi `68ch` (`.reading`, `.orient`).
- Angka, lokasi, dan kunci opsi memakai `.mono` (`tabular-nums`).
- Di bawah 768px input naik ke 16px untuk mencegah zoom iOS.

## A5. Spasial, radius, elevasi

Spasi: `4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px` (`--s-1` … `--s-16`). Tidak ada nilai di luar tangga ini kecuali tinggi komponen.

| Radius | Nilai | Dipakai |
|---|---|---|
| `--radius-stamp` | 6px | stempel kutipan |
| `--radius-small` | 8px | badge, menu item, kunci opsi |
| `--radius-control` | 12px | tombol, input, nav item, segmen |
| `--radius-inset` | 16px | blok inset, opsi jawaban, tombol lg |
| `--radius-card` | 22px | kartu daftar, kartu pilihan |
| `--radius-stage` | 24px | stage pelajaran, kartu resume |
| `--radius-pill` | 999px | chip |

Elevasi: hanya tiga. Kartu dan tombol memakai **tepi**, bukan shadow. Dialog dan drawer memakai `--shadow-dialog`. Menu dan popover memakai `--shadow-float`. Tidak ada shadow lain.

Pola tepi (signature):

```
tombol primer   : border 2px action-edge + shadow 0 4px 0 action-edge + margin-bottom 4px
tombol sekunder : border 2px border-control + shadow 0 4px 0 edge-tactile
kartu pilihan   : border 2px border-subtle + shadow 0 4px 0 edge-tactile
saat ditekan    : translateY(2px) + shadow 0 2px 0 <edge>
```

`margin-bottom: 4px` pada tombol adalah bagian dari pola: ruang untuk tepi agar tidak menabrak elemen berikutnya.

## A6. Gerak

| Token | Nilai | Dipakai |
|---|---|---|
| `--ease` | `cubic-bezier(0.2, 0, 0, 1)` | semua transisi |
| `--ease-flip` | `cubic-bezier(0.22, 1, 0.36, 1)` | balik kartu |
| `--t-hover` | 140ms | hover, warna |
| `--t-press` | 100ms | tekan |
| `--t-drawer` | 220ms | sidebar/panel overlay |
| `--t-reveal` | 200ms | munculnya feedback |
| `--t-flip` | 400ms | kartu |
| `--t-progress` | 300ms | progres |

Semua token di atas menjadi `0ms` bila `[data-motion="reduce"]` atau `prefers-reduced-motion: reduce`. Tidak ada animasi yang tidak punya jalur nol.

## A7. Layout dan shell

| Dimensi | Nilai |
|---|---|
| `--sidebar-w` | 256px |
| `--rail-w` | 72px |
| `--topbar-h` | 64px |
| `--panel-w` | 360px |
| konten maks | 1200px (`.page`), 760px (`.page-narrow`) |
| padding halaman | 32/32/64 → 24/20/48 (<1024) → 20/16/40 (<768) |

Shell: `grid-template-columns: var(--sidebar-w) minmax(0, 1fr)` dengan `min-height: 100dvh`. Sidebar sticky penuh tinggi, border kanan 1px. Empat mode: `expanded` (256), `rail` (72, ikon + tooltip), `drawer` (overlay `min(256px, 86vw)` + scrim, animasi `slide-in` 220ms), `hidden`.

Topbar: sticky, tinggi 64, padding 0 24, border bawah 1px, latar canvas. Judul 16/700, satu baris dengan ellipsis. Aksi kanan memakai tombol 40px; label disembunyikan di bawah 768.

Workspace sesi: `grid-template-columns: minmax(0, 1fr)`; saat panel di-dock menjadi `minmax(0, 1fr) var(--panel-w)`. Panel konteks sticky di bawah topbar, tinggi `calc(100dvh - 64px)`, border kiri 1px, kepala 60px, body scroll, kaki aksi. Di bawah 768 panel menjadi overlay penuh (`100vw`).

Breakpoint: 1100 (lebar prompt), 1023 (padding topbar/halaman), 767 (mobile: label topbar hilang, panel penuh, tipografi turun), 600 (landing).

## A8. Komponen

### A8.1 Tombol

`.btn` — inline-flex, gap 8, min-height 44, padding 10 18, radius 12, border 2px transparan, font 14/700, line-height 1.25, `white-space: nowrap`.

Varian: `primary` (action + edge), `secondary` (surface + border control + edge tactile), `quiet` (transparan, hover inset), `destructive` (error-wash + border error). Ukuran: `btn-lg` 48/12 22/16/radius 16, `btn-sm` 36/6 12/13. `btn-block` lebar penuh. Disabled: inset + text-secondary + tanpa edge.

`.icon-btn` — 44×44, radius 12, transparan; `aria-pressed="true"` menjadi action-wash + action.

### A8.2 Input

`.input`, `.textarea`, `.select` — min-height 44, padding 10 14, radius 12, border 1.5px `border-control`, font 15 (16 di mobile), fokus mengubah border ke action. `.field` gap 6; `.field-label` 14/700; `.field-hint` 12/secondary. `.search` menaruh ikon 16px di kiri dengan padding kiri 38.

`.segmented` — wadah inset radius 12 padding 3 gap 2; tombol min-height 32, radius 9, font 12/700, aktif = surface.

### A8.3 Kartu

`.card` — surface, border 1px subtle, radius 22, padding 24 (`card-compact` 20).
`.card-press` — versi interaktif: border 2px subtle + edge tactile, hover border control, aktif turun 2px, state terpilih = action-wash + border action + edge action.
`.list-card` — surface, radius 22, `overflow: hidden`; kepala padding 18 20 12; baris memakai `list-row` dengan ikon 18, judul, meta.
`.inset` — surface-inset, radius 16, padding 16.

### A8.4 Opsi jawaban

`.option` — min-height 56, padding 12 16, radius 16, border 2px `border-control`, gap 14. Kunci jawaban `.option-key` 28×28, radius 8, border 1.5, mono. State: `selected` (border action + wash + edge action), `correct` (success + wash + edge `color-mix(success 55%, black)`), `incorrect` (error + wash + edge setara). `data-locked="true"` mematikan hover dan press. Fokus memakai `:has(input:focus-visible)` dengan ring 2px.

### A8.5 Stempel kutipan

`.cite` — inline-flex, gap 6, min-height 32, padding 4 10 4 8, radius 6, **border 1px dashed action**, hover border solid. Isi: `.cite-dot` 6px oranye, `.cite-name` (judul pendek, ellipsis), `.cite-loc` (mono 700, mis. `hlm. 13`). State `unavailable`/`stale`: inset, text-secondary, border control, ikon peringatan, teks "· tidak tersedia".

`.grounding` — label sumber dengan ikon 14px: "Berdasarkan materi kamu" (source), "Penjelasan tambahan" (extra), "Belum didukung sumber" (unsupported). Selalu mendampingi stempel, tidak berdiri sendiri.

### A8.6 Chip dan label

`.chip` — pil, min-height 26, padding 2 10, gap 6, font kecil. Varian: `chip-action` (action-wash/action), `chip-marker` (marker-wash/marker-text), `chip-success`, `chip-error`.

### A8.7 Navigasi

`.nav-item` — min-height 44, padding 0 12, radius 12, font 14/600, gap 12, ikon 20. Aktif: action-wash + warna action + bar oranye 4px di `left: -12px` (radius kanan 4px). `.nav-count` memakai mono 12.

`.session-row` — baris sesi dengan ikon mode, judul 14/600 satu baris, sub 12/secondary; baris aktif memakai wash + bar oranye; tombol menu 36px muncul saat hover/focus-within dan selalu muncul di `@media (hover: none)`.

### A8.8 Stage pelajaran

`.stage` — surface, border 1.5px subtle, radius 24, padding 32 40 28, gap 28. Kepala stage: tujuan + konsep + `StepDots` + indikator `n/total`. `.stage-prompt` 24/700, maks 34ch. `.orient` maks 68ch, 16/1.65.

### A8.9 Dialog, menu, toast

Dialog: scrim, panel surface radius 22, shadow-dialog, fokus masuk ke elemen pertama, `Esc` menutup dan fokus kembali ke pemicu. Menu: surface, radius 12, border 1px, shadow-float, item 40px radius 8, item `danger` memakai error. Toast: muncul di bawah, `aria-live="polite"`, boleh punya satu aksi (mis. "Urungkan").

### A8.10 Landing

Latar pola titik radial `22px` dari `border-control` 35%. Header 76px, maks 1200, padding 0 32. Hero padding 72 24 56, maks 920, teks tengah, memakai `.t-display`. Footer `brand-deep` dengan teks `rgb(248 250 252 / .7)`.

## A9. Komposisi visual per pola

Bagian ini hanya mengatur bentuk. Isi dan urutan datanya ada di B2.

| Pola | Komposisi |
|---|---|
| **Landing** | header 76px + nav kanan, hero teks tengah dengan `.t-display`, satu demo aktivitas hidup di kartu, contoh stempel kutipan, footer gelap penuh |
| **Halaman daftar** | `.page` maks 1200, kepala halaman (judul + deskripsi + aksi), bilah filter (pencarian + segmented), daftar `.list-card` atau grid kartu, empty state di tengah |
| **Halaman sempit** | `.page-narrow` 760, satu kolom, grup pengaturan atau langkah wizard bertumpuk dengan jarak 24 |
| **Wizard** | indikator langkah bernomor di atas, satu kartu besar, aksi di kaki kartu (kembali di kiri, lanjut di kanan) |
| **Workspace** | dua kolom saat panel di-dock: stage tengah + panel 360; topbar berisi judul sesi dan tombol panel |
| **Panel konteks** | kepala 60px dengan judul dan tombol tutup, body scroll, kaki aksi; versi overlay memakai scrim dan lebar `min(400px, 100vw)` |
| **Empty state** | ikon, judul, satu paragraf penjelas, satu tombol primer; tidak ada ilustrasi besar |

## A10. Aturan visual wajib

**Lakukan**

- Pakai `--marker-text` untuk teks oranye; pakai `--marker` hanya untuk isi, titik, dan bar.
- Pertahankan tepi 4px pada tombol dan kartu interaktif; tekan = turun 2px, bukan scale.
- Satu aksen per permukaan: biru untuk struktur dan aksi, oranye untuk posisi dan sumber.
- Jaga target sentuh minimum 44px.
- Pakai mono untuk angka, halaman, menit, kunci opsi.
- Batasi prosa ke 68ch dan prompt ke 34ch.
- Pertahankan `:focus-visible` 2px dengan offset 2px.
- Sediakan jalur `0ms` untuk setiap transisi.

**Jangan**

- Teks putih di atas `#f27d38` (2.70:1) atau oranye sebagai warna teks di atas putih.
- Drop shadow pada kartu; kedalaman berasal dari border dan tepi.
- Body copy di bawah 16px, atau 12px untuk kalimat penjelas.
- `outline: none` tanpa pengganti.
- Gradien sebagai isi permukaan.
- Mencampur radius berbeda dalam satu kelompok elemen.
- Menambah animasi dekoratif atau durasi di atas 400ms.
- Mengganti stempel kutipan dengan tautan biasa atau badge biasa.

---

# BAGIAN B — INFORMASI & ARSITEKTUR

## B1. Objek dan relasi

Objek utama adalah **sesi**, bukan materi.

```
sesi { id, title, mode: learn|practice, template, goal,
       sources: [sourceId], policy, updatedAt,
       progress { stepIndex, completed,
                  steps: { i: { status, draft, attempts, firstTry, help, hintLevel } } },
       tutor { messages, draft } }
```

Sesi menunjuk `template` di `LESSONS` atau `PRACTICE`, dan `sources` di `SOURCES`. Tidak ada entitas topik yang menyatukan sumber, konsep, kartu, dan latihan.

| Objek | Isi | Dirujuk oleh |
|---|---|---|
| `SOURCES` | 8 bahan; tiap bahan punya `sections` dengan `loc`, `heading`, `before`, `excerpt`, `after` | sesi, stempel kutipan, deck |
| `LESSONS` | 3 lesson; `concepts[]` dengan `requires` dan `future`, `steps[]` bertipe `mcq` / `select-part` / `order` / `slider` / `flashcards` | sesi mode `learn` |
| `PRACTICE` | 2 set; bentuk sama dengan lesson, satu step bertipe `flashcards` | sesi mode `practice` |
| `DECKS` | 3 deck, total 11 kartu; tiap kartu punya `front`, `back`, `example`, `cite` | halaman kartu, step flashcards |
| `cardRatings` | penilaian kartu (`nempel`, `ragu`) | halaman kartu |

## B2. Rute dan peran halaman

| Rute | Objek yang dibaca | Isi |
|---|---|---|
| `/welcome` | `LESSONS.testcase` (contoh) | halaman publik: penjelasan produk, demo aktivitas, contoh stempel kutipan |
| `/` | `sessions`, `cardRatings` | sapaan, sesi terakhir yang bisa dilanjutkan, daftar sesi lain, dua jalan masuk |
| `/learn/new` | `SOURCES`, `LESSONS` | wizard 4 langkah: pilih materi, tulis tujuan, tentukan titik awal, lihat rencana |
| `/practice/new` | `PRACTICE` | wizard latihan: pilih konsep, tulis tujuan, atau bawa soal sendiri |
| `/sessions/:id` | satu sesi + template | workspace: langkah aktif, feedback, progres langkah |
| `/sessions/:id/plan` | template + `progress.steps` | urutan konsep dan status latihan per konsep |
| `/sessions/:id/sources` | `session.sources` | daftar materi sesi |
| `/sessions/:id/sources/:sourceId` | satu `SOURCES` | kutipan aktif dan bagian lain dari sumber yang sama |
| `/library` | `state.library` + `extraSources` | koleksi bahan: cari, filter tipe, unggah, hapus |
| `/flashcards` | `DECKS`, `cardRatings` | deck per topik dan rating kartu |
| `/settings` | `prefs` | tema, gerak, pintasan, sidebar, bahasa, reset |
| `/help` | statis | FAQ dan tabel pintasan |
| `*` | — | halaman tidak ditemukan |

## B3. Navigasi

Sidebar tiga grup, urut dari atas:

1. **Aksi** — `Belajar baru` sebagai tombol primer penuh lebar, `Latihan` sebagai item biasa.
2. **Koleksi** — `Bahan belajar` dengan jumlah, `Kartu belajar` dengan jumlah.
3. **Sesi** — pencarian, filter Semua/Belajar/Latihan, bucket Terbaru dan Lebih lama, baris sesi dengan menu rename/hapus.

Kaki sidebar: Bantuan, Pengaturan, toggle tema. Empat mode tampilan: expanded, rail, drawer, hidden.

Pintasan: `1–5` memilih jawaban hanya saat fokus di dalam stage, `↑↓` di grup radio, `Enter`/`Spasi` membuka kartu hanya saat tombol kartu difokuskan, `Ctrl+Enter` mengirim ke tutor, `Esc` menutup panel dan mengembalikan fokus.

## B4. Inventaris materi

| Topik | Muncul di |
|---|---|
| Pengujian perangkat lunak | lesson `testcase`, lesson `blackbox`, deck `deck-testing`, sumber `src-st-slides`, `src-st-notes` |
| Kalkulus turunan | lesson `derivative`, deck `deck-calc`, sumber `src-calc-yt`, `src-calc-pdf` |
| Normalisasi basis data | practice `db`, deck `deck-db`, sumber `src-db-pdf` |
| Python perulangan | practice `python`, sumber `src-py-notes` |

Lima sesi ter-seed: test case (langkah 1/4), turunan (belum mulai), normalisasi (langkah 1/4 dengan bantuan), blackbox (selesai), Python (belum mulai). Dua sumber sengaja berstatus rusak untuk demo: `src-rec-proc` (diproses) dan `src-scan-fail` (gagal, OCR tidak didukung).

## B5. Istilah baku

Satu hal di aplikasi ini punya empat nama di copy saat ini:

| Tempat | Istilah yang dipakai |
|---|---|
| Sidebar | Bahan belajar |
| Panel konteks | Materi sesi |
| Stempel kutipan | Sumber |
| Langkah pertama wizard | Materi |

Belum ada istilah yang ditetapkan. Setiap pekerjaan IA harus memilih satu istilah dan memakainya di semua tempat; jangan menambah nama kelima.

## B6. Batas dan keputusan terbuka

Tiga fakta implementasi yang perlu diputuskan sebelum pekerjaan berikutnya. Ini bukan cacat visual, dan tidak boleh diselesaikan dengan perubahan di Bagian A.

1. **Tidak ada angka penguasaan.** `Help.jsx` dan halaman kartu menyatakan bahwa rating kartu adalah keyakinan pribadi, bukan nilai penguasaan, dan tidak ada satu angka gabungan.
2. **Tidak ada peta.** Graf prasyarat sudah ada di data (`concepts[].requires`, `future`) tetapi hanya tampil sebagai daftar teks di panel Rencana.
3. **Materi dan sesi adalah dua dunia terpisah.** `Bahan belajar` punya halaman sendiri, `Sesi` punya daftar sendiri, dan tidak ada entitas yang mengikat keduanya selain id di dalam sesi.

---

Batas blok, sekali lagi: kalau sebuah perubahan menyentuh warna, ukuran, radius, gerak, atau bentuk komponen, tulis di Bagian A. Kalau menyentuh rute, objek, istilah, atau urutan isi, tulis di Bagian B. Jangan menaruh keputusan IA di dalam tabel komponen, dan jangan menaruh nilai visual di dalam tabel rute.
