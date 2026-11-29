---
name: SYNQ Information Architecture
version: 3.0.1-draft
status: draft untuk diskusi tim — belum normatif
supersedes: DESIGN.md Bagian B (v2.1.0)
keeps: DESIGN.md Bagian A (desain visual) tetap berlaku
ui-language: English (en). Semua teks yang tampil di UI, rute, dan nama field ditulis dalam bahasa Inggris. Prosa dokumen ini tetap bahasa Indonesia.
basis:
  - Synq_Product_Document_v3.docx (24 Nov 2026)
  - Synq_Semifinal_Proposal.docx
  - synq-study-app (implementasi referensi, rute dan data)
---

# SYNQ — Information Architecture v3

Dokumen ini menggantikan Bagian B di DESIGN.md. Bagian A (warna, tipografi, komponen) tetap berlaku. Aturan pemisahan blok tetap sama: dokumen ini tidak memuat nilai hex, px, radius, atau durasi. Bila sebuah keputusan di sini butuh komponen baru, kebutuhannya dicatat di §12 dan nilai visualnya ditulis di Bagian A.

**Bahasa UI adalah Inggris.** Semua label, status, tombol, contoh copy, dan rute di dokumen ini ditulis persis seperti yang akan tampil di layar. Teks dalam tanda kutip atau `code` adalah copy final, bukan terjemahan.

---

## 0. Mengapa IA lama diganti

Implementasi referensi dibangun di atas pertanyaan "bagaimana belajar satu topik dengan AI". Product Document v3 menjawab pertanyaan lain: **"is this student actually ready for this exam?"** IA lama tidak bisa menjawab pertanyaan itu karena lima ketidakcocokan berikut.

| # | Product Document v3 | Implementasi referensi | Akibat |
|---|---|---|---|
| 1 | Kalibrasi adalah produknya. Mastery, prediksi, dan celah kalibrasi (MC) per konsep wajib ditampilkan | `Help.jsx` menyatakan tidak ada angka penguasaan; rating kartu hanya keyakinan pribadi | Fitur pembeda utama tidak ada di UI |
| 2 | Titik akhir tetap: tanggal ujian | Tidak ada entitas mata kuliah atau ujian | Tidak ada "ready for what" |
| 3 | Alur Measure → Plan → Teach → Practice → Record | Dua wizard terpisah: belajar dan latihan | Measure dan Record hilang; Plan hanya daftar teks |
| 4 | Setelah jawaban salah, jalur default adalah pemulihan (hint → kutipan → contoh/ringkasan) | Feedback benar/salah lalu lanjut | Mekanisme yang terbukti di Lee et al. (CHI 2025) tidak terjadi |
| 5 | Konsep adalah unit yang dilacak sepanjang semester | Sesi adalah objek utama | Bukti tersebar per sesi, tidak menumpuk per konsep |

Keputusan: **Product Document v3 menang.** IA disusun ulang di sekitar course, concept, dan evidence. Sesi turun menjadi kejadian.

---

## 1. Prinsip IA

1. **Course adalah rumah, concept adalah unit, session adalah kejadian.** Pengguna memiliki course. Yang diukur dan berubah adalah concept. Session hanya cara mengerjakan beberapa concept dalam satu waktu, dan hasilnya selalu mengalir kembali ke concept.
2. **Setiap layar menjawab "how ready am I, and what's next".** Kalau sebuah layar tidak membantu menjawab salah satunya, layar itu kandidat untuk dihapus atau digabung.
3. **Your estimate dulu, SYNQ estimate kemudian.** Sistem tidak pernah menampilkan prediksinya sebelum pengguna memberi perkiraan sendiri untuk hal yang sama. Kalau urutannya terbalik, perkiraan pengguna ter-anchor dan celahnya tidak terukur.
4. **Angka selalu datang dengan alasan.** Setiap prediksi dan mastery ditampilkan bersama bukti pembentuknya (jumlah jawaban, tingkat kesulitan, waktu, kapan terakhir). Tidak ada angka telanjang.
5. **Salah membuka jalan, bukan menutup langkah.** Jawaban salah selalu masuk ke recovery path. "Skip" tetap tersedia, tetapi sebagai aksi sekunder.
6. **Semua yang dihasilkan AI menunjuk ke sumber.** Penjelasan, soal, kartu, dan contoh selalu membawa citation stamp atau label "Not backed by a source".
7. **Taruhan rendah.** Tidak ada skor kumulatif, leaderboard, streak, atau hukuman. Bahasa kesalahan adalah "Gap found", bukan "Wrong" atau "3/10".

---

## 2. Model objek

```
User
└── Course { id, name, code?, color?, createdAt }
    ├── Source[]        { id, title, type: pdf|slides|notes|video|link,
    │                     status: processing|ready|failed, sections[]: { loc, heading, text } }
    ├── Concept[]       { id, name, summary, requires[conceptId], citations[source+loc],
    │                     weight, lockedByUser: bool }
    ├── Exam[]          { id, name (Midterm/Final/Quiz), date, scope[conceptId],
    │                     initialEstimate?, finalEstimate?, actualScore? }
    ├── Item[]          { id, conceptId, kind: mcq|short-answer|order|explain-back|card,
    │                     level: remember|understand|apply, citation, createdBy: ai|user }
    ├── Evidence[]      (event log, append-only — lihat §2.2)
    ├── Misconception[] { id, conceptId, description, fromEvidence[], status: open|closed }
    └── Session[]       { id, kind: measure|teach|practice|review|exam-check,
                          concepts[conceptId], startedAt, endedAt?, steps[] }
```

### 2.1 Relasi kunci

| Relasi | Kardinalitas | Arti |
|---|---|---|
| Course → Source | 1 : n | source selalu milik satu course; tidak ada library global |
| Source → Concept | n : n via citation | satu concept boleh dikutip dari beberapa source |
| Concept → Concept | graf berarah (`requires`) | dasar Map |
| Exam → Concept | n : n via scope | Midterm dan Final bisa mencakup himpunan berbeda |
| Item → Concept | n : 1 | setiap soal dan kartu menguji tepat satu concept |
| Session → Evidence | 1 : n | session menghasilkan evidence; evidence hidup terus setelah session selesai |
| Evidence → Concept | n : 1 | semua status concept diturunkan dari sini |

Perubahan dari v2: `DECKS` hilang sebagai objek. Kartu adalah `Item` berjenis `card` yang menempel ke concept. "Deck" hanya tampilan filter: cards dari concept X, atau cards yang due di course Y.

### 2.2 Evidence (event log)

```
Evidence { id, userId, courseId, conceptId, sessionId,
           activity: answer|read|example|summary|hint|card|estimate|skip,
           itemId?, correct?, confidence?, estimate?, durationSec, timestamp }
```

Evidence tidak pernah diubah atau dihapus oleh UI biasa. Semua angka di §3 adalah turunan. Ini sesuai 4.4 di Product Document dan memungkinkan metrik penelitian (MC, learning gain, transisi knowledge-seeking) direproduksi.

---

## 3. Status yang diturunkan

### 3.1 Angka per concept

| Label UI | Definisi | Tampil di |
|---|---|---|
| Mastery | `mastery_c` (§4.3 Product Document), 0–100% | concept detail, Map (sebagai status), Calibration |
| Your estimate | perkiraan terakhir pengguna untuk concept itu | Calibration, concept detail |
| SYNQ estimate | prediksi sistem untuk concept/exam | Calibration, concept detail, setelah Your estimate diisi |
| Gap | `your estimate − SYNQ estimate` (MC), dalam poin | Calibration, Map, Home |
| Confidence gap | rata-rata confidence − rata-rata correct | concept detail, session summary |

### 3.2 Status concept (yang dilihat di Map)

Satu concept berada di tepat satu status. Status dihitung, tidak dipilih pengguna.

| Status (label UI) | Syarat | Aksi utama yang ditawarkan |
|---|---|---|
| Not measured | belum ada evidence `answer` | Measure |
| Locked | ada prasyarat yang belum Ready atau Building | Open prerequisite |
| Gap found | gap > +10 poin (overconfident) | Reteach |
| Building | ada evidence, mastery < 0.8, gap dalam ±10 | Practice |
| Underconfident | gap < −10 poin | Quick check |
| Ready | mastery ≥ 0.8 dan \|gap\| ≤ 10 | Review later |

Ambang (0.8, ±10) adalah nilai awal dari Product Document dan disetel setelah trial. Status "Underconfident" ditandai sebagai hipotesis di catatan internal, karena Lee et al. tidak menemukan efek untuk kelompok ini.

### 3.3 Status exam

| Label UI | Definisi |
|---|---|
| Readiness | jumlah concept Ready dalam scope / total concept dalam scope |
| SYNQ estimate | `predicted = Σ weight_c · mastery_c` atas scope |
| Your estimate | perkiraan terakhir pengguna untuk exam itu |
| Days left | hari menuju tanggal exam |

---

## 4. Istilah baku (UI copy)

Masalah empat nama di v2 diselesaikan dengan satu daftar tertutup. Istilah di kolom kiri adalah satu-satunya yang boleh muncul di UI.

| Term | Untuk | Jangan dipakai |
|---|---|---|
| **Course** | wadah utama | class, topic, project, notebook, subject |
| **Source** | file atau tautan yang diunggah | material, study material, document, file (sebagai nama objek) |
| **Citation** | stempel lokasi di dalam source | reference, source link |
| **Concept** | unit yang diukur | module, node (di copy), topic, lesson |
| **Map** | graf concept + status | roadmap, plan, learning path |
| **Exam** | titik akhir bertanggal | goal, target, deadline |
| **Scope** | concept yang diujikan di satu exam | syllabus, coverage |
| **Measure / Teach / Practice / Review** | empat jenis session | learn new, study, drill |
| **Exam check** | session simulasi sebelum exam | mock exam, tryout |
| **Your estimate / SYNQ estimate** | dua sisi kalibrasi | self-assessment, AI prediction |
| **Gap** | selisih kedua estimate | bias, error, miscalibration (di copy) |
| **Recovery path** | urutan bantuan setelah salah | remedial, help |
| **Card** | item ingatan dua sisi | flashcard (boleh di copy landing saja) |
| **History** | daftar session lampau | sessions (sebagai nama halaman) |

"Material" tidak dipakai sebagai kata benda di UI. Kata itu ambigu antara file dan isi pelajaran, dan itulah sumber kekacauan istilah di v2.

Aturan copy tambahan:

- Sentence case untuk semua label dan tombol ("Start practice", bukan "Start Practice").
- Sapa pengguna dengan "you". Hindari "the user" atau "learners" di UI.
- Tanggal: `28 Nov`, `28 Nov, 2:20 PM`. Relatif: `6 days left`, `Due today`.
- Halaman source disingkat `p. 13`, slide `slide 4`, video `12:40`.

---

## 5. Peta situs dan rute

```
/welcome                                       public
/                                              Home (lintas course)
/courses/new                                   New course (wizard)
/courses/:courseId                             → redirect ke /courses/:courseId/map
/courses/:courseId/map                         Map: concept + status
/courses/:courseId/map/:conceptId              Concept detail (panel di atas Map)
/courses/:courseId/calibration                 Calibration
/courses/:courseId/sources                     Sources
/courses/:courseId/sources/:sourceId           Source reader (#loc untuk lompat ke citation)
/courses/:courseId/cards                       Cards: due + per concept
/courses/:courseId/history                     History
/courses/:courseId/exams                       Exams: tanggal dan scope
/courses/:courseId/sessions/:sessionId         Session room (focus mode)
/courses/:courseId/sessions/:sessionId/summary Session summary
/settings                                      Settings
/help                                          Help + shortcuts + "How SYNQ estimates"
*                                              Not found
```

### 5.1 Peran setiap halaman

| Halaman | Pertanyaan yang dijawab | Isi wajib, urut dari atas |
|---|---|---|
| Home | "What should I do today?" | exam terdekat + days left + readiness; satu **Next step**; daftar course dengan readiness dan gap terbesar; session yang belum selesai |
| New course | "How do I start?" | lihat F1 |
| Map | "Where am I in this course?" | pemilih exam (filter scope); graf concept dengan status; legenda status; Next step untuk course ini |
| Concept detail | "Why is this concept here?" | status + alasan; Your estimate vs SYNQ estimate; evidence terakhir; misconception terbuka; citation; prerequisite dan concept sesudahnya; aksi Teach / Practice / Review |
| Calibration | "How accurate is my gut feeling?" | per exam: Your estimate vs SYNQ estimate; daftar concept diurutkan dari gap terbesar; tren gap antar session; prompt reflektif |
| Sources | "What did I upload, and can SYNQ read it?" | daftar source + status proses; concept yang diekstrak dari tiap source; Upload |
| Source reader | "What does the source say exactly?" | teks section aktif; konteks sebelum dan sesudah; concept yang mengutip section ini |
| Cards | "What do I need to recall again?" | jumlah due + tombol Start review; cards dikelompokkan per concept |
| History | "What have I done?" | session per tanggal, jenis, concept yang tersentuh, perubahan status |
| Exams | "What's tested, and when?" | exam bertanggal; scope yang bisa diedit; final estimate; isi actual score setelah exam |
| Session room | "What is this step?" | lihat §7 |
| Session summary | "What changed?" | concept yang statusnya berubah; gap sebelum dan sesudah; misconception baru; Next step |

### 5.2 Next step

Satu rekomendasi, bukan daftar. Aturan prioritas, berhenti di aturan pertama yang cocok:

| # | Kondisi | Label tombol |
|---|---|---|
| 1 | Ada session belum selesai | Resume session |
| 2 | Ada source gagal diproses di course aktif | Fix source |
| 3 | Ada concept Gap found dalam scope exam terdekat | Reteach {concept} |
| 4 | Ada concept Not measured dalam scope | Measure {n} concepts (maks 5, urut topologis) |
| 5 | Ada cards due | Review {n} cards |
| 6 | Ada concept Building | Practice {concept} (yang paling banyak dipakai sebagai prerequisite) |
| 7 | Exam ≤ 3 hari dan belum ada Exam check | Start exam check |
| 8 | Semua Ready | Light review |

Setiap rekomendasi tampil bersama satu kalimat alasan. Contoh copy:

> **Reteach Normalization**
> You estimated 85. Your evidence points to 55. Final exam in 6 days.

---

## 6. Navigasi

### 6.1 Tiga tingkat

| Tingkat | Wadah | Isi |
|---|---|---|
| Global | sidebar | Home; daftar course (nama + titik readiness); New course; kaki: Help, Settings, theme toggle |
| Course | tab di bawah judul course | Map · Calibration · Sources · Cards · History · Exams |
| Session | focus mode | sidebar disembunyikan ke rail; topbar: course › session kind › concept, indikator langkah, Exit |

Perubahan dari v2:

- Sidebar tidak lagi berisi daftar session. Session pindah ke tab History per course; session yang belum selesai muncul di Home.
- "Bahan belajar" dan "Kartu belajar" global dihapus. Sources dan Cards selalu hidup di dalam course.
- Tombol "Belajar baru" dan "Latihan" dihapus. Session dimulai dari concept, Map, atau Next step, sehingga pengguna tidak memilih mode sebelum tahu apa yang perlu.

### 6.2 Titik masuk session

| Dari | Jenis session | Isi session |
|---|---|---|
| Next step | sesuai aturan §5.2 | otomatis |
| Concept detail → Teach / Practice / Review | sesuai tombol | concept itu (+ prerequisite yang belum Ready, dengan konfirmasi) |
| Map → pilih beberapa concept → Start practice | Practice | concept terpilih |
| Cards → Start review | Review | cards due |
| Exams → Start exam check | Exam check | sampel dari seluruh scope |

### 6.3 Shortcuts

Dipertahankan dari v2: `1–5` memilih opsi saat fokus di stage, `↑↓` di grup radio, `Enter`/`Space` membalik card saat tombol card difokuskan, `Ctrl+Enter` mengirim ke tutor, `Esc` menutup panel dan mengembalikan fokus. Ditambah: `S / U / G` untuk confidence (Sure / Unsure / Guess) saat input confidence aktif, `H` membuka tingkat hint berikutnya.

---

## 7. Anatomi session

### 7.1 Urutan langkah per jenis session

| Jenis | Urutan |
|---|---|
| Measure | estimate per concept → 2–3 item per concept (tanpa feedback benar/salah per item) → summary: Your estimate vs SYNQ estimate per concept |
| Teach | per concept: predict the next step → penjelasan bercitation → check dengan confidence → (bila salah) recovery path → re-estimate |
| Practice | item bervariasi yang tidak menyebut nama concept, tiga level; setiap jawaban dengan confidence; salah → recovery path |
| Review | cards due; flip → rating diri (Got it / Shaky / Forgot); Forgot tiga kali → tawarkan Teach |
| Exam check | estimate nilai exam → sampel scope tanpa bantuan → hasil: Your estimate vs SYNQ estimate vs check result |

Measure sengaja tidak memberi feedback per item. Tujuannya mengukur, dan feedback langsung akan mengubah jawaban berikutnya. Copy di awal Measure: "This is a quick check of where you stand. You'll see results at the end."

### 7.2 Satu langkah jawab

```
[Prompt + citation konteks bila ada]
   ↓
[Answer]
   ↓
[How sure are you?  Sure / Unsure / Guess]   ← wajib, satu ketukan
   ↓
correct ──→ [Short confirmation + citation] ──→ Continue
wrong   ──→ [Gap found] ──→ Recovery path (§7.3)
```

Confidence dikumpulkan setelah jawaban dipilih tetapi sebelum hasil terlihat.

### 7.3 Recovery path

Urutan tetap. Pengguna bisa berhenti di tingkat mana pun ketika sudah paham.

| Tingkat (label UI) | Isi | Evidence yang dicatat |
|---|---|---|
| 1. Hint | petunjuk terkecil yang membuka jalan tanpa memberi jawaban | `hint` |
| 2. See the source | potongan source yang relevan, dengan citation stamp dan tautan ke Source reader | `read` |
| 3. Worked example / Summary | contoh terselesaikan atau ringkasan concept, bercitation | `example` / `summary` |
| 4. Try a similar one | item setara (bukan item yang sama) | `answer` |

Aksi sekunder selalu tersedia: **Skip to next question**. Aksi ini dicatat sebagai `skip`, karena tingkat skip adalah metrik (Product Document §6.1).

Bila jawaban salah mengungkap pola, sistem mencatat Misconception dan menampilkannya di session summary serta concept detail.

### 7.4 Context panel di session

Panel kanan (dari v2) dipertahankan dengan tiga tab: **Source** (citation aktif), **Concept** (status + prerequisite concept yang sedang dikerjakan), **Tutor** (tanya bebas, setiap jawaban berlabel grounding). Tab Rencana v2 diganti tab Concept, karena rencana sekarang hidup di Map.

### 7.5 Akhir session

Session selalu berakhir di Session summary, bukan kembali ke daftar. Summary adalah satu-satunya tempat yang menunjukkan sebab-akibat antara usaha dan perubahan status, jadi tidak boleh dilewati diam-diam.

---

## 8. Alur utama

### F1 — New course

```
1 Course name
2 Upload sources (boleh lanjut sambil diproses)
3 Exam: name + date (boleh dilewati → course "No exam set")
4 Review concepts hasil ekstraksi: merge, rename, delete, set prerequisites
5 Your estimate: "If the exam were tomorrow, what would you score?"
6 Measure (session diagnostik, ±10 menit)
7 Map pertama dengan status + Next step
```

Langkah 4 boleh ditunda, tetapi Map menampilkan label "Concepts not reviewed yet" sampai pengguna membukanya. Langkah 5 tidak boleh dilewati jika Measure dijalankan, karena tanpanya gap awal tidak ada.

### F2 — Loop harian

```
Home → Next step → Session room → Session summary → Map (status terbaru)
```

Target: dari membuka aplikasi sampai langkah pertama session ≤ 2 klik.

### F3 — Loop kalibrasi per concept

```
Your estimate → Answer + confidence → See the gap
      ↑                                   ↓
  Re-estimate ←── Recovery: source / example / summary
(berulang sampai concept Ready atau exam tiba)
```

### F4 — Menjelang exam (H-3)

```
Home menampilkan banner exam → Start exam check → hasil 3 kolom
(Your estimate · SYNQ estimate · Check result) → concept dengan gap terbesar → Reteach
```

### F5 — Setelah exam

```
Exam lewat → prompt "How did you score?" (opsional)
→ simpan MC_actual → arsipkan exam → scope exam berikutnya jadi default Map
```

### F6 — Source gagal

```
Upload → failed (mis. "Scanned PDFs aren't supported yet") → source card berstatus failed
+ alasan + aksi (Upload again / Try another format / Remove) → concept dari source lain tetap jalan
```

---

## 9. Aturan tampilan informasi

1. **Urutan pembacaan kalibrasi selalu: Your estimate → SYNQ estimate → Gap.** Kolom tidak boleh dibalik di layar mana pun.
2. **Gap ditulis bertanda dan berarti.** "+30 · You're more confident than your answers show", bukan "+30" saja, bukan "30 wrong".
3. **Prediksi selalu disertai "Based on":** jumlah jawaban, level, waktu, terakhir dikerjakan. Contoh: "Based on 6 answers (2 apply-level), last practiced 2 days ago." Bila evidence < 3 jawaban, tampilkan "Not enough evidence yet" dan sembunyikan angka.
4. **Mastery tampil sebagai status di Map, sebagai angka di detail.** Map tidak menampilkan persentase per node agar tidak menjadi papan skor.
5. **Tidak ada skor session kumulatif.** Session summary menampilkan perubahan status, bukan "8/10 correct".
6. **Citation muncul di setiap penjelasan, item, card, dan langkah recovery.** Bila tidak ada, label "Not backed by a source" wajib.
7. **Waktu relatif untuk exam, absolut untuk history.** "6 days left" di Home; "28 Nov, 2:20 PM" di History.

---

## 10. State dan kasus tepi

| Kondisi | Perlakuan | Copy utama |
|---|---|---|
| Belum ada course | Home = empty state, satu aksi | "Add your first course" · New course |
| Source masih diproses | Map menampilkan concept yang sudah ada + baris status | "1 source is still processing" |
| Semua source gagal | Map tidak dibuat; arahkan ke Sources dengan alasan dan aksi | "SYNQ couldn't read your sources" |
| Tanpa exam | status concept tetap jalan; Home tanpa hitung mundur; aturan 7 di §5.2 diabaikan | "No exam set" · Add exam |
| Exam lewat tanpa actual score | exam diarsipkan setelah 7 hari; prompt muncul sekali | "How did you score on {exam}?" |
| Concept dihapus pengguna | evidence disimpan tetapi tidak dihitung; bisa dipulihkan dari Exams → scope | "Concept removed" · Undo |
| Evidence < 3 untuk satu concept | status Not measured atau Building, angka disembunyikan | "Not enough evidence yet" |
| Pengguna tidak memberi confidence | tidak bisa dilewati; input satu ketukan. Bila session ditutup di langkah ini berulang, catat sebagai metrik | — |
| Item dianggap salah oleh pengguna | aksi di setiap item; item ditandai dan tidak dihitung ke mastery sampai ditinjau | "Report question" |

---

## 11. Migrasi dari implementasi referensi

| v2 (sekarang) | v3 | Catatan |
|---|---|---|
| `/` daftar sesi + sapaan | `/` Home lintas course | |
| `/learn/new`, `/practice/new` | `/courses/new` + titik masuk session §6.2 | wizard mode dihapus |
| `/sessions/:id` | `/courses/:courseId/sessions/:sessionId` | |
| `/sessions/:id/plan` | `/courses/:courseId/map` | daftar teks jadi graf |
| `/sessions/:id/sources/:sourceId` | `/courses/:courseId/sources/:sourceId#loc` | |
| `/library` | `/courses/:courseId/sources` | tidak ada library global |
| `/flashcards`, `/flashcards/:deckId` | `/courses/:courseId/cards` | deck jadi filter per concept |
| `LESSONS`, `PRACTICE` | `Concept` + `Item` | step `mcq / select-part / order / slider / flashcards` jadi `Item.kind` |
| `DECKS` | `Item` berjenis `card` | |
| `cardRatings` (`nempel` / `ragu`) | `Evidence` activity `card` | rating jadi Got it / Shaky / Forgot |
| `session.progress.steps` | `Evidence` | progres tidak disimpan di session lagi |
| `concepts[].requires / future` | `Concept.requires` | `future` diturunkan dari kebalikan `requires` |
| Help: "rating bukan nilai penguasaan" | Help: "How SYNQ estimates your readiness" | copy dibalik |
| Seluruh copy UI bahasa Indonesia | Seluruh copy UI bahasa Inggris | termasuk label di Bagian A, lihat §12.2 |

Data seed v2 dipetakan ke tiga course demo: Software Testing, Calculus, Database Systems. Python Loops digabung sebagai course keempat atau dihapus (keputusan §13).

---

## 12. Dampak ke Bagian A

### 12.1 Kebutuhan komponen baru

Nilai visual ditulis di DESIGN.md Bagian A, bukan di sini. Daftar ini hanya menyatakan kebutuhan.

| Komponen | Kebutuhan informasi |
|---|---|
| Map node | nama concept, status (6 nilai §3.2), tanda dipilih, tanda concept dalam scope exam aktif |
| Map edge | arah prerequisite; edge ke concept Locked dibedakan |
| Calibration pair | dua nilai berlabel (Your estimate, SYNQ estimate) + gap bertanda + kalimat makna; varian "Not enough evidence yet" |
| Confidence input | tiga pilihan (Sure / Unsure / Guess), satu ketukan, bisa dari keyboard |
| Estimate input | angka 0–100 dengan label konteks ("exam score", "this concept") |
| Recovery ladder | 4 tingkat, menunjukkan tingkat saat ini dan yang sudah dibuka |
| Exam card | nama, tanggal, days left, readiness |
| Next step | satu aksi, satu kalimat alasan, satu tombol |
| Status change row | concept, status lama → status baru, untuk session summary |

Arah awal untuk Bagian A (perlu persetujuan): status concept memakai keluarga warna yang sudah ada (action, success, error, marker, netral), dan oranye marker tetap berarti "you are here" sehingga dipakai untuk node yang sedang dikerjakan, bukan untuk status.

### 12.2 Copy di Bagian A yang harus diganti ke bahasa Inggris

Bagian A memuat beberapa string UI dalam bahasa Indonesia. Nilainya diganti di DESIGN.md, bukan di sini; daftar ini hanya penanda.

| Komponen | Sekarang | Ganti ke |
|---|---|---|
| `.cite-loc` | `hlm. 13` | `p. 13` |
| `.cite` unavailable | `· tidak tersedia` | `· unavailable` |
| `.grounding` source | Berdasarkan materi kamu | From your sources |
| `.grounding` extra | Penjelasan tambahan | Extra explanation |
| `.grounding` unsupported | Belum didukung sumber | Not backed by a source |
| Toast action | Urungkan | Undo |
| Font | Plus Jakarta Sans | tetap; mendukung Latin penuh |

---

## 13. Keputusan terbuka

| # | Pertanyaan | Opsi | Rekomendasi sementara |
|---|---|---|---|
| 1 | Skala confidence | 3 tingkat (Sure / Unsure / Guess) atau slider 0–100 | 3 tingkat, dipetakan ke 0.9 / 0.6 / 0.3; lebih cepat dan cocok untuk mobile |
| 2 | Estimate per concept atau hanya per exam | per concept tiap session / per exam di awal dan akhir | per exam wajib, per concept hanya di awal Teach |
| 3 | Bentuk Map di mobile | graf / daftar berlapis menurut kedalaman prerequisite | daftar berlapis di < 768, graf di desktop |
| 4 | Siapa yang menyetel bobot concept | sama rata / dari silabus / pengguna | sama rata, bisa diubah di Exams |
| 5 | Tutor bebas di luar session | ada di concept detail / hanya di session | hanya di session untuk v1, agar setiap tanya menghasilkan evidence |
| 6 | Python Loops di seed | jadi course sendiri / hapus | hapus; tiga course cukup untuk demo |
| 7 | Kolaborasi atau berbagi course | ada / tidak | tidak untuk v1 |
| 8 | Label untuk prediksi sistem | "SYNQ estimate" / "Your evidence says" | uji dengan 5 pengguna; "Your evidence says" menaruh bukti, bukan sistem, sebagai pihak yang menilai |
| 9 | Dukungan bahasa Indonesia nanti | UI en saja / en + id via i18n | en saja untuk v1, tetapi semua string lewat satu file copy agar id bisa ditambah tanpa mengubah IA |
