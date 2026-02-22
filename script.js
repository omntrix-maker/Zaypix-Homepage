const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
});

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.service-panel').forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.querySelector(`.service-panel[data-panel="${tab.dataset.tab}"]`)?.classList.add('active');
  });
});

const initSlider = (slider) => {
  let dragging = false;
  const setFromClientX = (clientX) => {
    const rect = slider.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    slider.style.setProperty('--pos', `${(x / rect.width) * 100}%`);
  };

  slider.style.setProperty('--pos', `${slider.dataset.pos || 50}%`);

  const start = (e) => {
    dragging = true;
    setFromClientX(e.touches ? e.touches[0].clientX : e.clientX);
  };
  const move = (e) => {
    if (!dragging) return;
    setFromClientX(e.touches ? e.touches[0].clientX : e.clientX);
  };
  const end = () => { dragging = false; };

  slider.addEventListener('mousedown', start);
  slider.addEventListener('touchstart', start, { passive: true });
  window.addEventListener('mousemove', move);
  window.addEventListener('touchmove', move, { passive: true });
  window.addEventListener('mouseup', end);
  window.addEventListener('touchend', end);
};

document.querySelectorAll('.ba-slider').forEach(initSlider);

const testimonials = [...document.querySelectorAll('.testimonial')];
let i = 0;
const rotate = () => {
  testimonials.forEach((el) => el.classList.remove('active'));
  testimonials[i].classList.add('active');
  i = (i + 1) % testimonials.length;
};
let timer = setInterval(rotate, 3200);

const track = document.getElementById('testimonialTrack');
track.addEventListener('mouseenter', () => clearInterval(timer));
track.addEventListener('mouseleave', () => {
  clearInterval(timer);
  timer = setInterval(rotate, 3200);
});
