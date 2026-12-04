// This file displays the content from content.js. Most updates only need content.js.
const el = (tag, className, text) => { const node = document.createElement(tag); if (className) node.className = className; if (text) node.textContent = text; return node; };
document.querySelector('#intro').textContent = profile.intro;
const art = document.querySelector('.hero-art');
art.removeAttribute('aria-hidden'); art.replaceChildren(); art.classList.add('figure-gallery');
profile.figures.forEach(figure => { const link = el('a', 'figure-card'); link.href = figure.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; const img = document.createElement('img'); img.src = figure.image; img.alt = figure.alt; link.append(img, el('span', 'figure-label', figure.label + ' ↗')); art.append(link); });
document.querySelectorAll('#hero-scholar, #scholar-link').forEach(a => a.href = profile.scholar);
profile.research.forEach(item => { const card = el('article', 'research-card'); card.append(el('span', 'card-number', item.number), el('h3', '', item.title), el('p', '', item.text)); document.querySelector('#research-list').append(card); });
profile.publications.forEach(item => {
  const row = el('article', 'paper');
  const main = el('div');

  main.append(
    el('h3', '', item.title),
    el('p', '', item.authors),
    el('p', 'venue', item.venue + (item.note ? ' · ' + item.note : ''))
  );

  if (item.doi) {
    const link = el('a', 'text-link', 'DOI: ' + item.doi + ' ↗');
    link.href = 'https://doi.org/' + item.doi;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    main.append(link);
  }

  row.append(el('span', 'paper-year', item.year), main);
  document.querySelector('#publication-list').append(row);
});
function timeline(selector, items) { items.forEach(item => { const row = el('div', 'timeline-item'); row.append(el('span', 'date', item.date), el('h4', '', item.title), el('p', '', item.place)); document.querySelector(selector).append(row); }); }
timeline('#experience-list', profile.experience); timeline('#education-list', profile.education);
[['Email', 'mailto:' + profile.email], ['Google Scholar', profile.scholar], ['ResearchGate', profile.researchgate], ['LinkedIn', profile.linkedin], ['GitHub', profile.github]].forEach(([label, url]) => { const a = el('a', '', label + ' ↗'); a.href = url; if (!url.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } document.querySelector('#contact-links').append(a); });
document.querySelector('#year').textContent = new Date().getFullYear();
