(function () { var r = document.documentElement, t = localStorage.getItem('thema'); if (t) r.dataset.thema = t;
  addEventListener('DOMContentLoaded', function () { document.getElementById('thema').onclick = function () {
    var donker = r.dataset.thema ? r.dataset.thema === 'donker' : matchMedia('(prefers-color-scheme: dark)').matches;
    r.dataset.thema = donker ? 'licht' : 'donker'; localStorage.setItem('thema', r.dataset.thema); };
    addEventListener('click', function (e) { document.querySelectorAll('details.kies[open]').forEach(function (d) {
      if (!d.contains(e.target)) d.open = false; }); }); }); })();
