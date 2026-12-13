# Portfolio

My personal portfolio website. It shows what I work on (agentic AI, RAG and anomaly detection), where I've worked, the awards I'm proud of, and a few things I do outside of work.

Built with plain HTML, CSS and JavaScript on top of the free **Stellar** template by HTML5 UP. There is no build step, so you can open it straight in a browser.

**Live site:** `https://<your-username>.github.io/<your-repo-name>/` *(replace after you deploy)*

<!-- Add a screenshot after deploying:
![Portfolio screenshot](images/screenshot.png)
-->

---

## What's on the page

| Section | What it shows |
|---|---|
| **Hero** | Intro line, current role, social links, and a tappable coffee cup that counts refills |
| **Profile** | A short bio and my illustrated avatar |
| **Wins** | Headline numbers that count up on scroll, an awards shelf, and certifications |
| **Work** | A timeline of my roles at KPMG and Oracle, my internship and my degree |
| **Skills** | Tools grouped by area, plus training and competitive coding results |
| **Beyond work** | Volunteering, the photography club, and languages |

## Features

- Responsive layout that works on desktop, tablet and phone
- Sticky navigation that highlights the section you're reading
- Count-up numbers that animate once when scrolled into view
- Coffee cup button built as an inline SVG, with steam and a pour animation
- Respects the `prefers-reduced-motion` setting
- Keyboard-friendly, with visible focus outlines and `aria-label` text on the animated numbers
- No frameworks. Just jQuery (from the template) and a small `custom.js`

## Tech stack

- **HTML5, CSS3, JavaScript**
- **jQuery** with Scrollex and Scrolly (bundled with the Stellar template)
- **Font Awesome** for icons
- **Google Fonts:** Fraunces (headings) and Figtree (body text)

## Project structure

```
.
├── index.html                # All page content
├── favicon.ico
├── images/                   # Avatar, logos and other pictures
└── assets/
    ├── css/
    │   ├── main.css          # Stellar template styles (don't edit)
    │   ├── custom.css        # My styles: colours, fonts, new sections
    │   └── noscript.css
    ├── js/
    │   ├── main.js           # Stellar template behaviour
    │   ├── custom.js         # Count-up numbers, coffee cup, footer year
    │   └── (jQuery and plugin files)
    ├── sass/                 # Stellar template source
    └── webfonts/             # Font Awesome font files
```

All of my own styling and scripts live in `custom.css` and `custom.js`, so the template files stay untouched and are easy to update.


## Credits and license

- Template: [Stellar](https://html5up.net/stellar) by [HTML5 UP](https://html5up.net), free for personal and commercial use under the [Creative Commons Attribution 3.0 license](https://html5up.net/license). The attribution notice in the template files must stay in place.
- Icons: [Font Awesome](https://fontawesome.com)
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Figtree](https://fonts.google.com/specimen/Figtree) from Google Fonts
- Page gradient: [uiGradients](https://uigradients.com/#EndlessRiver)

My own content, text and images are © Manjari Nandi Majumdar. Please don't copy them as your own. You're welcome to use the code structure as inspiration.
