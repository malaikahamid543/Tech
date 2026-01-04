const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
});

document.querySelectorAll('.fade-in, .slide-up').forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});
const track = document.querySelector('.testimonial-track');
const slides = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

let index = 0;

function showSlide(i) {
  index = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

document.getElementById('next')?.addEventListener('click', () => {
  showSlide(index + 1);
});

document.getElementById('prev')?.addEventListener('click', () => {
  showSlide(index - 1);
});

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => showSlide(i));
});

/* AUTO SLIDE */
setInterval(() => {
  showSlide(index + 1);
}, 5000);
