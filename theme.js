// Apply saved theme before first paint to avoid flash
(function () {
  var t = localStorage.getItem('nx-theme') || 'light';
  document.documentElement.setAttribute('data-theme', t);
}());

document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function sync() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.setAttribute('aria-label', dark ? 'Светлая тема' : 'Тёмная тема');
    btn.querySelector('.ti').textContent = dark ? '☀️' : '🌙';
  }

  btn.addEventListener('click', function () {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var next = dark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('nx-theme', next);
    sync();
  });

  sync();
});
