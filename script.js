// Bla med piltaster, knapper eller sveip. Sidenummeret vises nederst.
const deck = document.querySelector('.deck');
const slides = [...document.querySelectorAll('.slide')];
const teller = document.getElementById('teller');
let aktiv = 0;

function gaaTil(i) {
  aktiv = Math.max(0, Math.min(slides.length - 1, i));
  deck.scrollTo({ left: aktiv * deck.clientWidth });
}

document.getElementById('forrige').onclick = () => gaaTil(aktiv - 1);
document.getElementById('neste').onclick = () => gaaTil(aktiv + 1);

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); gaaTil(aktiv + 1); }
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); gaaTil(aktiv - 1); }
  if (e.key === 'Home') gaaTil(0);
  if (e.key === 'End') gaaTil(slides.length - 1);
});

// Hold telleren riktig også når man sveiper eller ruller
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      aktiv = slides.indexOf(en.target);
      teller.textContent = `${aktiv + 1} / ${slides.length}`;
    }
  });
}, { root: deck, threshold: 0.6 });
slides.forEach((s) => io.observe(s));
