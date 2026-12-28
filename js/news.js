/* Center for Aerospace Research: the one list of news stories.
   The home page shows the first three. The Activities page shows all of them.

   To add a story, copy one block below, paste it at the top of the list and change the text.
     id       a short name for the link to the story, with no spaces, different for each story
     date     the date as it should read on the page
     title    the headline
     text     one or two sentences
     photos   optional: one or more photos, shown under the text on the Activities page.
              Each has src (the file), width and height (in pixels) and alt (a short description).
              A caption under the photo is optional.
     details  optional: more sentences, shown only on the Activities page.
              Each has text and an optional label, which is shown in bold before the text.
     video    optional: one video, shown only on the Activities page. It plays when a visitor starts it.
              It has src (the file), poster (a still image), width and height (in pixels),
              label (a description for screen readers) and an optional caption.
*/
const NEWS = [
  {
    id: "aps-dfd-2026",
    date: "November 2026",
    title: "Student presentations at the APS DFD Conference",
    text: "Graduate and undergraduate students presented their research at the APS DFD 2026 meeting in Orlando, FL.",
    photos: [
      { src: "images/news-aps-dfd-2026-1.jpg", width: 1400, height: 1050, alt: "Daniel Morales presents results on nozzle shapes to an audience.", caption: "Daniel Morales" },
      { src: "images/news-aps-dfd-2026-2.jpg", width: 1400, height: 1050, alt: "Josiah Mendoza points to a slide with velocity contours.", caption: "Josiah Mendoza" }
    ]
  },
  {
    id: "hexacopter-first-flight",
    date: "November 2026",
    title: "First test flight of the hexacopter drone",
    text: "The seed-planting hexacopter drone was flight tested to test flight path, navigation and control.",
    details: [
      { text: "The test flight took place at Dr. Stephen Crown's ranch in Linn, TX." },
      { text: "The work was performed by undergraduate student researcher Israel Perez." },
      { label: "Mission", text: "Develop a low-cost drone that plants seed at regular intervals on farms and ranchland in the Rio Grande Valley." },
      { label: "Vision", text: "Use drones to find stressed or diseased areas of crops, so that they can be checked on the ground and treated early." }
    ],
    video: {
      src: "videos/hexacopter-test-flight.mp4", poster: "images/hexacopter-test-flight.jpg", width: 1280, height: 720,
      label: "Video from the test flight, looking straight down at the ground, beside the flight data and a map of the flight path. The video has no sound.",
      caption: "Video from the test flight with the flight data and a map. Blue marks the best ground for planting and violet marks possible ground."
    }
  },
  {
    id: "spacex-internship",
    date: "October 2026",
    title: "Student awarded SpaceX graduate internship",
    text: "Ms. Vernice Casiano is awarded a graduate internship at SpaceX, Starbase, TX."
  }
];

/* The code below draws the list. It does not need to change when a story is added. */
(function () {
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  // Home page: date, linked headline and text of the newest stories
  const latest = document.getElementById('news-latest');
  if (latest) {
    NEWS.slice(0, 3).forEach(function (n) {
      const li = el('li', 'list-item');
      const body = el('div');
      const h = el('h3');
      const a = el('a', '', n.title);
      a.href = 'activities.html#news-' + n.id;
      h.append(a);
      body.append(h, el('p', '', n.text));
      li.append(el('div', 'when', n.date), body);
      latest.append(li);
    });
  }

  // Activities page: a card for every story
  const all = document.getElementById('news-all');
  if (all) {
    NEWS.forEach(function (n) {
      const card = el('article', 'card news-card');
      card.id = 'news-' + n.id;
      card.append(el('span', 'muted news-date', n.date), el('h3', '', n.title), el('p', '', n.text));
      (n.details || []).forEach(function (d) {
        const p = el('p');
        if (d.label) p.append(el('strong', '', d.label + ': '));
        p.append(d.text);
        card.append(p);
      });
      if (n.video) {
        // The text goes in one block, so that it can sit beside the video on a wide screen
        const words = el('div');
        words.append(...card.childNodes);
        const v = el('video');
        v.controls = true;
        v.playsInline = true;
        v.preload = 'none';
        v.poster = n.video.poster;
        v.width = n.video.width;
        v.height = n.video.height;
        v.setAttribute('aria-label', n.video.label);
        v.src = n.video.src;
        const fig = el('figure', 'news-video');
        fig.append(v);
        if (n.video.caption) fig.append(el('figcaption', '', n.video.caption));
        card.classList.add('has-video');
        card.append(words, fig);
      }
      if (n.photos && n.photos.length) {
        card.classList.add('has-photos');
        const row = el('div', 'news-photos');
        n.photos.forEach(function (p) {
          const a = el('a');
          a.href = p.src;
          const img = el('img');
          img.loading = 'lazy';
          img.width = p.width;
          img.height = p.height;
          img.alt = p.alt || '';
          img.src = p.src;
          a.append(img);
          const fig = el('figure');
          fig.append(a);
          if (p.caption) fig.append(el('figcaption', '', p.caption));
          row.append(fig);
        });
        card.append(row);
      }
      all.append(card);
    });
  }
})();
