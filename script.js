// フッターの年
document.getElementById('year').textContent = new Date().getFullYear();

// スマホ用メニュー
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// スクロールでふわっと表示
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.section .container').forEach(el => { el.classList.add('fade'); observer.observe(el); });
