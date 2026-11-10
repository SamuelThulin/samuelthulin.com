// Mobile menu
const burger = document.querySelector('.burger');
const nav = document.getElementById('main-nav');
burger?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});

// Scroll-to-top button
const toTop = document.querySelector('.to-top');
addEventListener('scroll', () => toTop?.classList.toggle('show', scrollY > 400), { passive: true });

// Gallery lightbox
document.querySelectorAll('.gallery').forEach(gallery => {
  const links = [...gallery.querySelectorAll('a.lightbox')];
  links.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); open(i); }));

  function open(index) {
    const box = document.createElement('div');
    box.className = 'lb';
    box.innerHTML = '<img alt=""><button class="lb-close" aria-label="Close">×</button>' +
      (links.length > 1 ? '<button class="lb-prev" aria-label="Previous">‹</button><button class="lb-next" aria-label="Next">›</button>' : '');
    const img = box.querySelector('img');
    const show = i => { index = (i + links.length) % links.length; img.src = links[index].href; };
    const close = () => { box.remove(); removeEventListener('keydown', key); };
    const key = e => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    };
    box.addEventListener('click', e => {
      if (e.target.classList.contains('lb-prev')) show(index - 1);
      else if (e.target.classList.contains('lb-next')) show(index + 1);
      else if (e.target !== img) close();
    });
    addEventListener('keydown', key);
    show(index);
    document.body.append(box);
  }
});

// Photo animations: fade in project images, pop in gallery thumbnails and
// flip in the project grid as they scroll into view (staggered 100ms).
const reveal = (items, margin) => {
  let queue = 0;
  const io = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach(e => {
      io.unobserve(e.target);
      setTimeout(() => { e.target.classList.add('in'); queue--; }, queue++ * 100);
    });
  }, { rootMargin: `0px 0px ${margin} 0px` });
  items.forEach(el => io.observe(el));
};
reveal(document.querySelectorAll('.reveal-fade'), '-5%');
document.querySelectorAll('.gallery').forEach(g => reveal(g.querySelectorAll('a.lightbox'), '0px'));
reveal(document.querySelectorAll('.masonry .tile'), '0px');
