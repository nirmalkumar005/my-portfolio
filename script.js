const nav = document.getElementById('nav');
const btt = document.getElementById('btt');
const nls = document.querySelectorAll('.nl');
const secs = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.classList.toggle('sc', y > 40);
  btt.classList.toggle('sh', y > 320);
  let cur = '';
  secs.forEach(s => { if (y >= s.offsetTop - 110) cur = s.id; });
  nls.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
}, { passive: true });
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const hbg = document.getElementById('hbg');
const mn = document.getElementById('mn');
hbg.addEventListener('click', () => {
  const op = mn.classList.toggle('op');
  hbg.classList.toggle('op', op);
  hbg.setAttribute('aria-expanded', op);
  document.body.style.overflow = op ? 'hidden' : '';
});
document.querySelectorAll('.ml').forEach(l => {
  l.addEventListener('click', () => {
    mn.classList.remove('op'); hbg.classList.remove('op');
    hbg.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

const ro = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      e.target.querySelectorAll('.lg-fill').forEach(b => b.style.width = b.dataset.w);
      ro.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -28px 0px' });
document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

document.querySelectorAll('.pj-item').forEach(item => {
  const btn = item.querySelector('.pj-btn');
  btn.addEventListener('click', () => {
    const op = item.classList.toggle('op');
    btn.setAttribute('aria-expanded', op);
  });
});

const cf = document.getElementById('cf');
const fok = document.getElementById('fok');
function se(id, show) { document.getElementById(id).style.display = show ? 'block' : 'none'; }
cf.addEventListener('submit', e => {
  e.preventDefault();
  const n = document.getElementById('fn').value.trim();
  const em = document.getElementById('fe2').value.trim();
  const ms = document.getElementById('fm').value.trim();
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let ok = true;
  se('en', !n); if (!n) ok = false;
  se('ee', !re.test(em)); if (!re.test(em)) ok = false;
  se('em', !ms); if (!ms) ok = false;
  if (ok) { cf.style.display = 'none'; fok.style.display = 'block'; }
});
[['fn','en'],['fe2','ee'],['fm','em']].forEach(([fid, eid]) => {
  document.getElementById(fid).addEventListener('input', () => se(eid, false));
});