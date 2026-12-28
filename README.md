# Center for Aerospace Research — website skeleton

A static, dependency-free site (plain HTML, CSS and a little JavaScript).
Open `index.html` in a browser, or serve the folder with any static server:

    python3 -m http.server 8080

## Structure

    index.html          Home: hero, stats, research areas, news, teaching, call to action
    about.html          Mission, goals, partners, leadership
    people.html         Faculty · Students · Alumni  (#faculty #students #alumni)
    research.html       Research areas · Current projects              (#areas #projects, one id per area)
    publications.html   Publications by year
    facilities.html     Labs and equipment
    teaching.html       Courses · Student opportunities · Senior design (#courses #opportunities #capstone)
    activities.html     Outreach · News · Events · Student orgs       (#outreach #news #events #orgs)
    contact.html        Email button, address, Google map of LAMAR East
    css/style.css       All styling; colors and fonts are CSS variables at the top of the file
    css/oer.css         Style of the course pages in oer/, on top of style.css
    oer/                Open Course Materials, linked from the Teaching page. Built by
                        tools/build_oer.py, so do not edit the files in this folder
    tools/build_oer.py  Builds oer/ from the OER folder, which it only reads
    js/main.js          Mobile menu, dropdown toggles, current-page highlighting
    js/news.js          The news stories, shown on both the home page and the Activities page
    images/             logo-full.png (3730px, from Aero_logo1.psd), logo-1024.png (hero),
                        logo-256.png (header/footer), favicon-64.png (browser tab)

## Publishing

The website is published from two repositories with GitHub Pages. The links between them
are relative, so the local folder and the published site have the same layout.

| Folder | Repository and branch | Address |
| --- | --- | --- |
| this folder, without `oer/` | `ipalli77.github.io`, `main` | https://ipalli77.github.io/ |
| `oer/` | `oer`, `center-site` | https://ipalli77.github.io/oer/ |

The `main` branch of the `oer` repository holds the original course pages, which are the
source for `oer/`. `404.html` and `mece3320-oer/` forward the old address of the course pages.
After running `tools/build_oer.py`, commit and push both repositories.

## Editing

- Text in square brackets, e.g. `[Building, Room]`, is a placeholder to replace.
  UTRGV details, the director, the mission/vision text and the UCLA/FSU/AFOSR
  partnership are filled in from the existing faculty.utrgv.edu Center page.
- News: add a story at the top of the list in `js/news.js`. The home page shows the first
  three stories and the Activities page shows all of them. A photo is optional.
- To regenerate the logo sizes from a new PSD:
  `sips -s format png Aero_logo1.psd --out images/logo-full.png` then
  `sips -Z 256 images/logo-full.png --out images/logo-256.png` (and 1024, 64).
- The header and footer are identical on every page; edit all nine files when you
  change navigation, or regenerate from a template.
- After a change to the header or footer, or to the OER pages, run
  `python3 tools/build_oer.py` to update the pages in `oer/`. The script takes the header
  and footer from `teaching.html` and the course pages from
  `UTRGV_Work/Teaching & Accreditation/OER/mece3320-oer`. Another folder can be given
  as an argument.
- The ABET portal is a separate app on Render, linked from the Teaching menu and page. It shows a
  copy of this header and menu, kept in `abet_platform/templates/center_header.html` of the portal's
  code. Change that file too when the menu changes.
- Colors: change the `--navy`, `--sky`, `--sand` and `--mist` variables in `css/style.css`.
- Fonts load from Google Fonts (Inter and Source Serif 4) with system fallbacks.

## Dark hero and dark page headers (hybrid theme)

The home hero and all page headers are dark, image-led sections. Research, Publications and
Facilities share one collage. The earlier Facilities photo is kept as `images/facilities-tour.jpg`. The Teaching header uses `page-hero-split`, which
places three photos (`split-photos`, the first one large) on the right side and the text on the left. To add a photo, put it in `images/`, add the
`has-photo` class and set two properties on the section. The path is relative to
`css/style.css`, and `--hero-pos` sets the part of the photo that stays in view:

    <section class="hero hero-dark has-photo" style="--hero-img: url('../images/home-lab.jpg'); --hero-pos: 50% 35%">

A wide photo of about 2400 by 1350 pixels is sharpest. Remove its location data first, because
the images are public. Without a photo, a dark gradient is shown.
To make any other page's header dark, add the `page-hero-dark` class to its
`<section class="page-hero">`. The About and People headers use
`page-hero-wall`, a full-width collage below the title. `css/style.css` explains the settings of each photo.