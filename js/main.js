// Alex Zhang — portfolio interactions
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pad = function (n) { return String(Math.max(0, Math.round(n))).padStart(4, '0'); };

  // grid glow + coordinate readout
  var glow = document.querySelector('.glow');
  var coords = document.querySelector('.coords span');
  window.addEventListener('mousemove', function (e) {
    if (glow) {
      glow.style.setProperty('--mx', e.clientX + 'px');
      glow.style.setProperty('--my', e.clientY + 'px');
      glow.classList.add('on');
    }
    if (coords) coords.textContent = 'X ' + pad(e.pageX) + ' · Y ' + pad(e.pageY);
  });
  document.addEventListener('mouseleave', function () { if (glow) glow.classList.remove('on'); });

  // sections reveal on scroll in, and reverse on scroll out
  var secs = document.querySelectorAll('.sec');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle('in', en.isIntersecting); });
    }, { threshold: 0.12 });
    secs.forEach(function (s) { io.observe(s); });
  } else {
    secs.forEach(function (s) { s.classList.add('in'); });
  }
  // stagger children
  document.querySelectorAll('.sec').forEach(function (s) {
    s.querySelectorAll('.rc').forEach(function (el, i) { el.style.transitionDelay = (i * 0.09) + 's'; });
  });

  if (reduce) return;

  // magnetic nav links
  document.querySelectorAll('.links a').forEach(function (a) {
    a.addEventListener('mousemove', function (e) {
      var r = a.getBoundingClientRect();
      a.style.transform = 'translate(' + (e.clientX - (r.left + r.width / 2)) * 0.35 + 'px,' + (e.clientY - (r.top + r.height / 2)) * 0.45 + 'px)';
    });
    a.addEventListener('mouseleave', function () { a.style.transform = ''; });
  });

  // decode effect on project titles
  var CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*/<>';
  document.querySelectorAll('.card').forEach(function (card) {
    var t = card.querySelector('[data-decode]');
    if (!t) return;
    var text = t.textContent, timer;
    card.addEventListener('mouseenter', function () {
      clearInterval(timer);
      var f = 0, N = 14;
      timer = setInterval(function () {
        f++;
        var keep = Math.floor(text.length * f / N);
        t.textContent = text.split('').map(function (c, k) {
          return k < keep || c === ' ' ? c : CH[Math.floor(Math.random() * CH.length)];
        }).join('');
        if (f >= N) { clearInterval(timer); t.textContent = text; }
      }, 32);
    });
  });
})();
