// ─── Active nav link ───
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === path || (path === '' && href === 'index.html'));
  });
}

// ─── Scroll fade-in ───
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ─── Render characters ───
function renderCharacters(container) {
  if (!container || !window.WIKI_DATA) return;
  container.innerHTML = WIKI_DATA.characters.map(c => `
    <div class="character-card fade-in">
      <div class="char-status">${c.status} · T${c.seasons}</div>
      <div class="char-name">${c.name}</div>
      <div class="char-actor">voz: ${c.actor}</div>
      <p class="char-desc">${c.description}</p>
      <div class="char-tags">
        ${c.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <div class="char-seasons">T ${c.seasons}</div>
    </div>
  `).join('');
}

// ─── Render seasons ───
function renderSeasons(container) {
  if (!container || !window.WIKI_DATA) return;
  container.innerHTML = WIKI_DATA.seasons.map(s => `
    <div class="season-item fade-in">
      <div class="season-num">0${s.number}</div>
      <div>
        <div class="season-meta">
          <span class="season-title-text">Temporada ${s.number}</span>
          <span class="season-year">${s.year}</span>
          <span class="season-eps">${s.episodes} eps.</span>
        </div>
        <p class="season-synopsis">${s.synopsis}</p>
        <div class="season-highlight">${s.highlight}</div>
      </div>
    </div>
  `).join('');
}

// ─── Render gallery ───
function renderGallery(container) {
  if (!container || !window.WIKI_DATA) return;
  container.innerHTML = WIKI_DATA.gallery.map(g => `
    <div class="gallery-item fade-in">
      <div class="gallery-bg" style="background: linear-gradient(135deg, ${g.color}33 0%, ${adjustColor(g.color)}22 100%), var(--dark);"></div>
      <div class="gallery-overlay">
        <div class="gallery-category">${g.category}</div>
        <div class="gallery-title-text">${g.title}</div>
        <div class="gallery-caption">${g.caption}</div>
      </div>
    </div>
  `).join('');
}

function adjustColor(hex) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `rgb(${Math.min(r+60,255)},${Math.min(g+60,255)},${Math.min(b+60,255)})`;
}

// ─── Init ───
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  renderCharacters(document.getElementById('characters-grid'));
  renderSeasons(document.getElementById('seasons-list'));
  renderGallery(document.getElementById('gallery-grid'));
  setTimeout(initScrollAnimations, 100);
});
