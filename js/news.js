/* Center for Aerospace Research: the one list of news stories.
   The home page shows the first three. The Activities page shows all of them.

   To add a story, copy one block below, paste it at the top of the list and change the text.
     id       a short name for the link to the story, with no spaces, different for each story
     date     the date as it should read on the page
     title    the headline
     text     one or two sentences
     photo    optional: the photo file, such as "images/news-hexacopter.jpg"
     alt      a short description of the photo, needed only with a photo
*/
const NEWS = [
  {
    id: "aps-dfd-2026",
    date: "November 2026",
    title: "Student presentations at the APS DFD Conference",
    text: "Graduate and UG students present their research at the conference."
  },
  {
    id: "hexacopter-first-flight",
    date: "November 2026",
    title: "First test flight of the hexacopter drone",
    text: "The seed-planting hexacopter drone was flight tested to test flight path, navigation and control."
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
      if (n.photo) {
        const img = el('img', 'card-media');
        img.src = n.photo;
        img.alt = n.alt || '';
        card.append(img);
      }
      card.append(el('span', 'muted news-date', n.date), el('h3', '', n.title), el('p', '', n.text));
      all.append(card);
    });
  }
})();
