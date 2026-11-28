# ROAST OR RUN!

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/mrpseudonym404/makefun-turkey-game-20261128/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/mrpseudonym404/makefun-turkey-game-20261128/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

**Kabur atau jadi makan malam.** Kalkun lari tanpa henti di 3 jalur, dikejar petani yang jaraknya adalah nyawa. Hindari oven, pisau carving, labu menggelinding, saus gravy, dan anjing penjaga — sambil mengumpulkan jagung.

Twist-nya: **pura-pura panggang.** Saat petani menyerbu, tahan `↓` dan berbaring jadi kalkun panggang di atas piring sampai dia lewat. Bergerak sedikit saja: ketahuan.

## Cara main

| Kontrol | Aksi |
|---|---|
| `↑` / `↓` atau `W` / `S` | Pindah jalur |
| `Spasi` / klik / tap | Dash (tembus 1 rintangan, cooldown 1,2 dtk) |
| Tahan `↓` / `S` / tahan layar | Berbaring pura-pura panggang |
| `P` | Jeda |
| `M` | Suara on/off |
| `R` | Mulai lagi |

Skor: jarak +10 per 10 m, jagung +25, near-miss +50, dash menembus +75, sukses pura-pura panggang +150. Kombo beruntun sampai x5. Kabur 1000 m untuk lolos — lalu endless mode.

Power-up: Bulu Emas (dash tanpa cooldown + kebal 2 dtk), Saus Cranberry (slow-mo 3 dtk), Topi Panci (tahan 1 hit), Magnet Jagung (5 dtk).

## Jalankan

Buka `game/index.html` di browser (atau `index.html` di root). Tanpa build, tanpa aset luar — semua digambar di canvas, suara via WebAudio.

Entrypoint: `main.ts` (Node 22) menyalin `game/` + `screenshots/` ke output dan menulis `dossier.json` via `vendor/makefun-game.ts`.
