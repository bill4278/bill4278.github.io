// Builds a crawler-friendly static version of the site from content.js.
// Keep editing content.js as usual. This file runs automatically on GitHub.
const fs = require('fs');
const vm = require('vm');
const path = require('path');

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function external(url = '') { return /^https?:\/\//.test(url) ? ' target="_blank" rel="noopener noreferrer"' : ''; }
function list(items, fn) { return (items || []).map(fn).join(''); }

const content = fs.readFileSync('content.js', 'utf8');
const context = vm.createContext({});
vm.runInContext(`${content}\n;globalThis.__profile = profile;`, context, { filename: 'content.js' });
const p = context.__profile;
if (!p || !Array.isArray(p.publications)) throw new Error('content.js must define a profile with publications.');

let html = fs.readFileSync('index.html', 'utf8');
const nav = `<nav aria-label="Main navigation"><a href="#research">Research</a><a href="#publications">Publications</a><a href="#awards">Funding &amp; Awards</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>`;
const headline = `<h1>${esc(p.headline || 'Seeing the')}<br><em>${esc(p.headlineEmphasis || 'smallest vessels.')}</em></h1>`;
const figures = `<div class="hero-art figure-gallery">${list(p.figures, f => `<a class="figure-card" href="${esc(f.url)}"${external(f.url)}><img src="${esc(f.image)}" alt="${esc(f.alt)}"><span class="figure-label">${esc(f.label)} ↗</span></a>`)}</div>`;
const research = `<section class="section wrap" id="research"><div class="section-head"><div><p class="eyebrow">01 / RESEARCH</p><h2>Research at the<br><em>intersection.</em></h2></div><p class="section-note">Developing imaging tools to reveal vascular structure and function.</p></div><div class="research-grid">${list(p.research, x => `<article class="research-card"><span class="card-number">${esc(x.number)}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`)}</div></section>`;
const publications = `<section class="section papers" id="publications"><div class="wrap"><div class="section-head"><div><p class="eyebrow">02 / SELECTED WORK</p><h2>Selected <em>publications.</em></h2></div><a class="text-link" href="${esc(p.scholar)}"${external(p.scholar)}>View all on Google Scholar ↗</a></div><div>${list(p.publications, x => `<article class="paper"><span class="paper-year">${esc(x.year)}</span><div><h3>${esc(x.title)}</h3><p>${esc(x.authors)}</p><p class="venue">${esc(x.venue)}${x.note ? ` · ${esc(x.note)}` : ''}</p>${x.doi ? `<a class="text-link" href="https://doi.org/${esc(String(x.doi).replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, ''))}" target="_blank" rel="noopener noreferrer">DOI: ${esc(String(x.doi).replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, ''))} ↗</a>` : ''}</div></article>`)}</div></div></section>`;
const timeline = items => list(items, x => `<div class="timeline-item"><span class="date">${esc(x.date)}</span><h4>${esc(x.title)}</h4><p>${esc(x.place)}</p></div>`);
const awards = `<section class="section wrap" id="awards"><div class="section-head"><div><p class="eyebrow">FUNDING &amp; RECOGNITION</p><h2>Funding &amp;<br><em>awards.</em></h2></div></div><div class="background-grid"><div><h3>Research funding</h3>${timeline(p.funding)}</div><div><h3>Selected awards</h3>${timeline(p.awards)}</div></div></section>`;
const experience = `<section class="section wrap" id="experience"><div class="section-head"><div><p class="eyebrow">03 / BACKGROUND</p><h2>Experience &amp;<br><em>education.</em></h2></div></div><div class="background-grid"><div><h3>Experience</h3>${timeline(p.experience)}</div><div><h3>Education</h3>${timeline(p.education)}</div></div></section>`;
const contact = `<section class="contact" id="contact"><div class="wrap contact-inner"><div><p class="eyebrow">04 / GET IN TOUCH</p><h2>Let's connect<span>.</span></h2><p>Interested in ultrasound imaging or potential collaborations? I'd love to hear from you.</p></div><div class="contact-links">${[['Email', `mailto:${p.email}`], ['Google Scholar', p.scholar], ['ResearchGate', p.researchgate], ['LinkedIn', p.linkedin], ['GitHub', p.github]].filter(([, url]) => url).map(([label, url]) => `<a href="${esc(url)}"${external(url)}> ${esc(label)} ↗</a>`).join('')}</div></div></section>`;

html = html.replace(/<nav aria-label="Main navigation">[\s\S]*?<\/nav>/, nav);
html = html.replace(/<h1>[\s\S]*?<\/h1>/, headline);
html = html.replace(/<p class="intro" id="intro">[\s\S]*?<\/p>/, `<p class="intro">${esc(p.intro)}</p>`);
html = html.replace(/<div class="hero-art"[\s\S]*?<\/section>/, `${figures}</section>`);
html = html.replace(/<section class="section wrap" id="research">[\s\S]*?<\/section>/, research);
html = html.replace(/<section class="section papers" id="publications">[\s\S]*?<\/section>/, publications);
html = html.replace(/<section class="section wrap" id="awards">[\s\S]*?<\/section>/, '');
html = html.replace(/<section class="section wrap" id="experience">[\s\S]*?<\/section>/, `${awards}${experience}`);
html = html.replace(/<section class="contact" id="contact">[\s\S]*?<\/section>/, contact);
html = html.replace(/<script defer src="content\.js"><\/script>\s*<script defer src="site\.js"><\/script>/, '');
html = html.replace('</head>', '  <link rel="stylesheet" href="generated.css">\n</head>');
html = html.replace(/<span id="year"><\/span>/, String(new Date().getFullYear()));

fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync(path.join('dist', 'index.html'), html);
for (const file of ['style.css', 'monochrome.css']) fs.copyFileSync(file, path.join('dist', file));
fs.writeFileSync(path.join('dist', 'generated.css'), `.hero-art.figure-gallery{height:auto;overflow:visible;background:transparent;display:grid;gap:12px}.figure-card{background:#fff;border:1px solid #dedede;display:grid;grid-template-columns:1fr;overflow:hidden}.figure-card img{display:block;width:100%;height:190px;object-fit:contain;background:#fff}.figure-label{display:block;padding:9px 12px;font-size:9px;line-height:1.4;letter-spacing:.09em;color:#666;font-weight:700}@media(max-width:750px){.hero-art.figure-gallery{height:auto}.figure-card img{height:180px}.nav nav{gap:10px 18px}.nav nav a{white-space:nowrap}}`);
console.log('Built dist/index.html with static profile content.');
