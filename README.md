# 🎮 Pseudo Generator

> **Generate unique usernames, gamertags, and RPG character names — free, instant, no sign-up required.**

[![Live Site](https://img.shields.io/badge/🌐-pseudo--generator.com-7c3aed?style=flat-square)](https://pseudo-generator.com)
[![Cloudflare Pages](https://img.shields.io/badge/🚀-Cloudflare%20Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com)
[![Accessibility](https://img.shields.io/badge/♿-WCAG%20AA-22c55e?style=flat-square)](https://www.w3.org/WAI/WCAG2AA-Conformance)
[![License](https://img.shields.io/badge/📄-MIT-ef4444?style=flat-square)](LICENSE)
[![Product Hunt](https://img.shields.io/badge/🦄-Product%20Hunt-da552f?style=flat-square&logo=producthunt&logoColor=white)](https://www.producthunt.com/posts/pseudo-generator)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **5 Username Styles** | Gaming, Élite, Dark, Cute, Funny — each with curated prefix + suffix pools |
| **RPG Character Names** | Generate fantasy names for Elves, Humans, Dwarves, Orcs, and Wizards |
| **Username Checker** | Validate and check username availability before committing |
| **Number Toggle** | Optionally append random numbers to any generated name |
| **Bulk Generation** | Generate 1–50 unique names at once — one click, infinite rounds |
| **One-Click Copy** | Click any result to copy it to your clipboard instantly |
| **Bilingual (FR / EN)** | Full French & English interface — toggle with a single button |
| **No Sign-Up** | 100% free, zero registration, no limits, no data collection |
| **SEO Optimized** | Schema.org HowTo + FAQ structured data, Open Graph, canonical URLs |
| **Mobile-First Design** | Dark-themed, responsive UI built with modern CSS custom properties |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic markup with i18n attributes and Schema.org structured data |
| **Vanilla CSS** | Custom properties (`:root`), responsive grid, dark theme, no framework |
| **Vanilla JavaScript** | Generator logic, clipboard API, bilingual translator (`translator.js`) |
| **Cloudflare Pages** | Static hosting, `_redirects` engine, global CDN, zero-config HTTPS |
| **Google AdSense** | Monetisation with auto ads on non-intrusive placements |
| **Schema.org (JSON-LD)** | HowTo + FAQPage structured data for rich search results |
| **Open Graph (OG)** | Social sharing meta tags for Facebook, LinkedIn, Discord, and more |

### Project Structure

```
pseudo-generator-com/
├── index.html              # Main page — username generator
├── 404.html                # Custom 404 page
├── _redirects              # Cloudflare Pages redirect rules
├── css/
│   └── style.css           # All styles (dark theme, responsive, animations)
├── js/
│   ├── pseudo-generator.js # Core generator logic + UI
│   └── translator.js       # FR/EN i18n system
├── tools/
│   ├── character-name.html  # RPG character name generator
│   └── username-checker.html# Username availability checker
├── img/
│   └── logo.png             # Site logo
├── legal/
│   ├── privacy.html         # Privacy policy
│   ├── terms.html           # Terms of service
│   └── mentions-legales.html# French legal notice
└── README.md
```

---

## 🚀 Getting Started

Since this is a static site, you can run it locally with zero build steps:

```bash
# Clone the repo
git clone https://github.com/yourusername/pseudo-generator-com.git
cd pseudo-generator-com

# Serve locally (any HTTP server works)
# Using Python:
python -m http.server 8000

# Or using Node.js + npx:
npx serve .
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

### Deploy to Cloudflare Pages

1. Push to your GitHub/GitLab repo.
2. In Cloudflare Dashboard → **Pages** → **Connect Git**.
3. Pick the repo — no build command needed (it's static HTML).
4. Set **Build output directory** to `/`.
5. Deploy — the `_redirects` file is picked up automatically for clean URLs.

---

## 🎨 Generator Styles

| Style | Vibe | Example Prefixes | Example Suffixes |
|-------|------|------------------|------------------|
| **Gaming** | 🎮 Pro player / esports | `Shadow`, `Fury`, `Cyber`, `Blaze` | `Strike`, `Knight`, `Wolf`, `X` |
| **Élite** | 👑 Refined, premium | `Apex`, `Neo`, `Zen`, `Onyx` | `Prime`, `Crown`, `Aura`, `Vibe` |
| **Dark** | 🖤 Edgy, mysterious | `Dark`, `Blood`, `Void`, `Noir` | `Shade`, `Fang`, `Reaper`, `Hex` |
| **Cute** | 🌸 Soft, playful | `Luna`, `Pixie`, `Bunny`, `Star` | `Dream`, `Pop`, `Bloom`, `Candy` |
| **Funny** | 😂 Humorous, silly | `Silly`, `Wacky`, `Goofy`, `Lazy` | `Noodle`, `Toast`, `Nugget`, `Pants` |

### Character Races (RPG Name Generator)

| Race | Example Names |
|------|--------------|
| 🧝 Elves | `Aerendyl`, `Lythandra`, `Faeril`, `Quillan` |
| 🧑 Humans | `Aldric`, `Seraphina`, `Dorian`, `Elara` |
| ⚒️ Dwarves | `Thorik`, `Bruga`, `Grimli`, `Helga` |
| 💀 Orcs | `Grommash`, `Ugga`, `Thragg`, `Morka` |
| 🔮 Wizards | `Merlinas`, `Zelara`, `Aldwyn`, `Morgana` |

---

## 🔗 Links

- **Website**: [pseudo-generator.com](https://pseudo-generator.com)
- **Product Hunt**: [Pseudo Generator on Product Hunt](https://www.producthunt.com/posts/pseudo-generator)
- **RPG Names**: [Character Name Generator](https://pseudo-generator.com/tools/character-name)
- **Username Checker**: [Check Username Availability](https://pseudo-generator.com/tools/username-checker)

---

## 🤝 Contributing

Contributions are welcome! This is a lightweight static project, so:

- **Bug reports** & **feature requests** → open an [issue](https://github.com/yourusername/pseudo-generator-com/issues)
- **Pull requests** → fork, branch, commit, and PR against `main`
- **Style suggestions** → new prefix/suffix lists or entire new styles are especially appreciated

Please keep PRs focused — the project intentionally stays framework-free.

---

## 📄 License

This project is licensed under the **MIT License**. You are free to use, modify, distribute, and sublicense the code for any purpose, provided you include the original copyright notice.

See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Made with 🎮 &nbsp;|&nbsp; <a href="https://pseudo-generator.com">pseudo-generator.com</a>
</p>