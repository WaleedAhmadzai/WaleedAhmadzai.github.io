(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- mobile nav ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- scroll reveal ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- hero terminal ---------- */
  // Edit this list to change what the terminal prints.
  var session = [
    { cmd: 'whoami', out: ['waleed ahmadzai'] },
    { cmd: 'cat services.txt', out: ['vapt · web app pentesting · network testing', 'security tools · web &amp; desktop apps'] },
    { cmd: './rank --platform tryhackme', out: ['<span class="ok">[+]</span> global rank: top 2%'] },
    { cmd: 'ls ctf/', out: ['industrial-intrusion/  downunderctf-6/  blitzctf-2025/'] },
    { cmd: 'cat ctf/industrial-intrusion/result', out: ['<span class="ok">[+]</span> 248 / 5,900+ teams'] },
    { cmd: './status', out: ['<span class="ok">[+]</span> available for new work'] }
  ];

  var term = document.getElementById('term');
  if (!term) return;

  var PROMPT = '<span class="p">$</span> ';
  var CURSOR = '<span class="cursor"></span>';

  function renderAll() {
    term.innerHTML = session.map(function (step) {
      return PROMPT + '<span class="c">' + step.cmd + '</span>\n' + step.out.join('\n');
    }).join('\n') + '\n' + PROMPT + CURSOR;
  }

  if (reduceMotion) { renderAll(); return; }

  var done = '';
  var stepIndex = 0;

  function typeStep() {
    if (stepIndex >= session.length) {
      term.innerHTML = done + PROMPT + CURSOR;
      return;
    }
    var step = session[stepIndex];
    var i = 0;

    (function typeChar() {
      term.innerHTML = done + PROMPT + '<span class="c">' + step.cmd.slice(0, i) + '</span>' + CURSOR;
      if (i < step.cmd.length) {
        i++;
        setTimeout(typeChar, 28 + Math.random() * 45);
      } else {
        setTimeout(function () {
          done += PROMPT + '<span class="c">' + step.cmd + '</span>\n' + step.out.join('\n') + '\n';
          stepIndex++;
          term.innerHTML = done + PROMPT + CURSOR;
          setTimeout(typeStep, 420);
        }, 260);
      }
    })();
  }

  term.innerHTML = PROMPT + CURSOR;
  setTimeout(typeStep, 600);
})();
