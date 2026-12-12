<div align="center">

<img src="public/favicon.svg" alt="ProcessQueue Scheduler" width="96" />

# Nilaiku-KKNI

Kalkulator Nilai Akhir Mahasiswa

<a href="https://vuejs.org/">
  <img src="https://img.shields.io/badge/Vue-3.5-42b883?logo=vue.js&logoColor=white" alt="Vue 3" />
</a>
<a href="https://www.typescriptlang.org/">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
</a>
<a href="https://vite.dev/">
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite" />
</a>
<a href="LICENSE">
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT" />
</a>

</div>

## Tentang

Kalkulator nilai akhir mahasiswa berdasarkan bobot kurikulum KKNI. Menghitung Nilai Akhir (NA), nilai huruf, predikat, dan status kelulusan secara real-time, langsung di browser tanpa backend.

- Persyaratan fungsional: [FRS.md](FRS.md)
- Panduan desain visual dan interaksi: [DESIGN.md](DESIGN.md)
- Panduan untuk agen/kontributor: [AGENTS.md](AGENTS.md)

## Fitur

- Beberapa mata kuliah dalam tab, tersimpan otomatis di `localStorage`.
- Kehadiran, UTS, UAS, Tugas Rutin (kolom dinamis), serta CBR, CJR, PKSEID, MR, dan PR. Komponen yang kosong tidak dihitung dan bobotnya dinormalisasi ulang.
- Rincian perhitungan dan rumus, serta salin ringkasan teks.
- Bagikan hasil sebagai kartu PNG (Web Share API, salin, atau unduh).
- Tema terang dan gelap.

## Teknologi

Vue 3 (Composition API, `<script setup>`), TypeScript strict, Vite, Tailwind CSS, shadcn-vue (reka-ui), Lucide, Vitest, Oxlint, Oxfmt, dan ESLint.

## Struktur

| Path                                           | Isi                                                         |
| ---------------------------------------------- | ----------------------------------------------------------- |
| `src/lib/kkni.ts`, `src/lib/grade.ts`          | Logika perhitungan dan konversi nilai (diuji dengan Vitest) |
| `src/lib/course.ts`                            | Model mata kuliah, data demo, ringkasan teks                |
| `src/lib/shareCard.ts`, `src/lib/brandIcon.ts` | Kartu PNG dan geometri ikon brand                           |
| `src/composables/`                             | State workspace (tab, persistensi) dan tema                 |
| `src/components/`                              | Komponen aplikasi; `ui/` adalah komponen shadcn-vue         |

## Pengembangan

Membutuhkan Node `^22.18.0` atau `>=24.12.0` dan pnpm.

```sh
pnpm install
pnpm dev           # server pengembangan
pnpm test:unit     # unit test (Vitest)
pnpm type-check    # pengecekan tipe (vue-tsc)
pnpm lint          # Oxlint + ESLint (dengan --fix)
pnpm format        # Oxfmt pada src/
pnpm build         # type-check lalu build produksi
```

Proyek ini mengganti paket TypeScript dengan [typescript-native-bridge](https://github.com/johnsoncodehk/typescript-native-bridge). Di VS Code, pilih **TypeScript: Select TypeScript Version** lalu **Use Workspace Version** setelah instalasi, dan pakai ekstensi [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar).
