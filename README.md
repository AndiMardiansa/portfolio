# Portfolio Anca

Personal portfolio website of **Andi Mardiansa (Anca)** — Informatics student at Universitas Ahmad Dahlan (UAD), Yogyakarta, Indonesia.

**Live demo:** https://muse.ai/s/portfolio-anca-xdxe6rngsxx2gxr/sTIEKD1JPjQM7IVSSmeuVzXlHbsS2QtxgK82uqqOj-0
**Short link:** https://is.gd/portfolioanca

> Developer. Maker. Always curious. — I turn everyday problems (practicum reports, camping-gear rental, small-business cashiers) into apps people actually use.

## Selected Work

| Project | What it is | Link |
|---|---|---|
| **LabCraft** | Auto-generates practicum reports (.docx) with Google Gemini AI — Flask + SQLite | [Live](https://andimardiansa.pythonanywhere.com) |
| **POS-Offline** | Offline point-of-sale app for small businesses — Expo / React Native + TypeScript | [GitHub](https://github.com/AndiMardiansa/POS-Offline) |
| **SiKeu Mahasiswa** | Student finance manager — income, expenses, savings targets, monthly reports — PHP native + PDO + MySQL | [GitHub](https://github.com/AndiMardiansa/sikeu-mahasiswa) |
| **Aplikasi PPDB** | New-student admission app for SMK Negeri 3 Palu — Laravel 12 + MySQL | [Live](https://ppdb-smkn3palu.wuaze.com) |
| **laprak-checker** | AI report evaluation system for practicum assistants — Laravel | [Live](https://laprak-checker.wuaze.com) |
| **TrekKit** | Camping-gear rental system — PHP + MySQL | [Live](https://trekkit-rental.wuaze.com) |
| **Twibbon Generator** | Twibbon pixel generator "MENARIK" Season 5 — chroma key green screen in the browser | [GitHub](https://github.com/AndiMardiansa/twibbon-menarik) |

## Robot DARWIS 🏆

Humanoid robot soccer with **R-SCUAD** (Robo Soccer UAD):

- 🥇 **1st Place — Humanoid Penalty Kick**, Lomba Robotika KSTI 26 (Konvensi Sains, Teknologi, dan Industri Indonesia), Rp 4,000,000
- 🥇 **1st Place — Humanoid Robot Soccer**, UNLIMITED 2026 at Universitas Semarang (USM)

## Highlights

- Playful editorial design — blue-sky hero with drifting clouds, day/night mode, custom cursor, per-letter hover animation on the hero title, scroll-reveal sheet animation
- Music player in the hero streaming **"Sekian, Terima Kasih" — Lealona & The Jeblogs** via the YouTube IFrame API (lofi WebAudio fallback)
- Auto-playing Robot DARWIS photo carousel with per-competition captions
- Interactive Playground (color palette, mini piano, and more)
- Fully responsive — desktop pill navbar, two-line burger menu on tablet/mobile

## Tech

- Pure HTML, CSS, and JavaScript — no framework, no build step
- Google Fonts: Playfair Display, Plus Jakarta Sans, IBM Plex Mono
- YouTube IFrame API for the music player

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server
```

then open http://localhost:8000

## Structure

```
.
├── index.html            # page markup
├── assets/
│   ├── css/
│   │   └── style.css     # all styling
│   ├── js/
│   │   ├── theme.js      # boot script: default theme by local time (loads in <head>)
│   │   └── script.js     # interactions, carousel, music player
│   └── img/              # photos & project screenshots
│       ├── avatar.jpg
│       ├── anca-portrait.jpg
│       ├── cloud.png
│       ├── darwis-*.jpg
│       ├── project-*.jpg
│       └── pos-*.png       # POS-Offline Snapsale gallery (14 shots)
└── README.md
```

## Credits

Design inspired by [Xaviera's portfolio](https://xaviera.dtechkit.my.id/).

## Contact

- Email: andimardiansa29@gmail.com
- GitHub: [@AndiMardiansa](https://github.com/AndiMardiansa)
- Instagram: [@andimardiansa](https://www.instagram.com/andimardiansa)
- LinkedIn: [andi-mardiansa-90661532b](https://www.linkedin.com/in/andi-mardiansa-90661532b)
