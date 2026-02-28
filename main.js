// =============================================
// KKPS SHARED JS
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initReveal();
  initCounters();
  renderMarquee();
  renderFooter();
  renderNavLinks();
});

// ---- NAVBAR ----
function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
  // hamburger
  const ham = document.querySelector('.hamburger');
  const menu = document.querySelector('.nav-menu');
  if (ham && menu) {
    ham.addEventListener('click', () => {
      menu.classList.toggle('open');
    });
  }
  // active link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });
}

// ---- SCROLL REVEAL ----
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }});
  }, { threshold: 0.1 });
  els.forEach((el, i) => {
    el.style.transitionDelay = (el.dataset.delay || i * 0.08) + 's';
    obs.observe(el);
  });
}

// ---- COUNTERS ----
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      let start = 0, duration = 2000;
      const step = target / (duration / 16);
      const t = setInterval(() => {
        start += step;
        if (start >= target) { start = target; clearInterval(t); }
        el.textContent = Math.floor(start) + suffix;
      }, 16);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

// ---- MARQUEE ----
function renderMarquee() {
  const track = document.querySelector('.marquee-track');
  if (!track || !window.KKPS) return;
  const items = [...KKPS.announcements, ...KKPS.announcements];
  track.innerHTML = items.map(a => `<span class="marquee-item">${a}</span>`).join('');
}

// ---- FOOTER ----
function renderFooter() {
  const f = document.getElementById('site-footer');
  if (!f || !window.KKPS) return;
  f.innerHTML = `
  <div class="footer">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="nav-logo">
          <div class="nav-emblem">K</div>
          <div class="nav-title-wrap">
            <div class="nav-school-name">KANYAKUBJA PUBLIC SCHOOL</div>
            <div class="nav-tagline">EST. ${KKPS.school.est} • KANPUR</div>
          </div>
        </a>
        <p>Nurturing excellence in academics, sports, and character since ${KKPS.school.est}. A premier institution in the heart of Kanpur.</p>
        <div class="footer-social">
          <div class="social-btn">f</div>
          <div class="social-btn">in</div>
          <div class="social-btn">yt</div>
        </div>
      </div>
      <div class="footer-col">
        <h5>Quick Links</h5>
        <a href="index.html">Home</a>
        <a href="about.html">About Us</a>
        <a href="toppers.html">Toppers</a>
        <a href="gallery.html">Gallery</a>
        <a href="notices.html">Notices</a>
        <a href="contact.html">Contact</a>
      </div>
      <div class="footer-col">
        <h5>Academics</h5>
        <a href="#">Curriculum</a>
        <a href="#">Admissions</a>
        <a href="#">Examinations</a>
        <a href="#">Fee Structure</a>
        <a href="#">Holiday List</a>
      </div>
      <div class="footer-col">
        <h5>Contact</h5>
        <a href="#">${KKPS.school.address}</a>
        <a href="#">${KKPS.school.phone}</a>
        <a href="#">${KKPS.school.email}</a>
        <a href="#">${KKPS.school.hours}</a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 <span>${KKPS.school.name}</span>. All Rights Reserved.</p>
      <p>${KKPS.school.affiliation} &nbsp;·&nbsp; Est. ${KKPS.school.est}</p>
    </div>
  </div>`;
}

// ---- NAV LINKS ----
function renderNavLinks() {
  const menus = document.querySelectorAll('.nav-menu');
  if (!menus.length) return;
  const links = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'About' },
    { href: 'toppers.html', label: 'Toppers' },
    { href: 'gallery.html', label: 'Gallery' },
    { href: 'notices.html', label: 'Notices' },
    { href: 'contact.html', label: 'Contact' },
  ];
  const path = location.pathname.split('/').pop() || 'index.html';
  menus.forEach(menu => {
    menu.innerHTML = links.map(l =>
      `<li><a href="${l.href}" class="${path===l.href?'active':''}">${l.label}</a></li>`
    ).join('') + `<li><a href="contact.html" class="nav-admit">Admissions 2025</a></li>`;
  });
}

// ---- PARTICLES ----
function createParticles(containerId, count = 25) {
  const c = document.getElementById(containerId);
  if (!c) return;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      position:absolute;
      left:${Math.random()*100}%;
      width:${Math.random()*3+1}px;
      height:${Math.random()*3+1}px;
      background:var(--gold);
      border-radius:50%;
      opacity:0.35;
      animation:floatUp ${Math.random()*10+8}s linear ${Math.random()*10}s infinite;
    `;
    c.appendChild(p);
  }
}

// ---- CONFETTI ----
function createConfetti(containerId, count = 50) {
  const c = document.getElementById(containerId);
  if (!c) return;
  const colors = ['#FFD700','#FF6B6B','#4ECDC4','#45B7D1','#96CEB4','#FFEAA7','#DDA0DD','#c8972a'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    const isCircle = Math.random() > 0.5;
    el.style.cssText = `
      position:absolute;
      left:${Math.random()*100}%;
      top:-20px;
      width:${Math.random()*8+4}px;
      height:${Math.random()*12+6}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      border-radius:${isCircle?'50%':'2px'};
      opacity:0.75;
      animation:confettiFall ${Math.random()*6+4}s linear ${Math.random()*5}s infinite;
    `;
    c.appendChild(el);
  }
}
