const WHATSAPP = '5511954930923';

document.querySelectorAll('.js-wa').forEach((el) => {
  const msg = el.dataset.msg || 'Olá Giovani!';
  el.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  el.target = '_blank';
  el.rel = 'noopener';
});

const nav = document.getElementById('nav');
const toggle = document.getElementById('nav-toggle');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('#nav-links a').forEach((a) =>
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const filters = document.querySelectorAll('.filter');
const works = document.querySelectorAll('.work');
filters.forEach((btn) =>
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filters.forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-selected', b === btn);
    });
    works.forEach((w) => {
      const cats = w.dataset.cat.split(' ');
      w.classList.toggle('hide', f !== 'all' && !cats.includes(f));
    });
  })
);

document.querySelectorAll('.w-thumb img').forEach((img) => {
  const fail = () => img.parentElement.classList.add('img-fail');
  if (img.complete && img.naturalWidth === 0) fail();
  img.addEventListener('error', fail);
});

document.getElementById('year').textContent = new Date().getFullYear();
