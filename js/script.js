(function () {
  'use strict';

  /* OPTIONAL: later, paste a Formspree link between the quotes below so
     messages land straight in your inbox. Leave it empty and the form
     opens the visitor's email app instead. */
  var FORMSPREE_URL = '';
  var EMAIL = 'samuelposs672@gmail.com';

  /* Mobile menu */
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Active nav link */
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('#nav-menu a').forEach(function (a) {
    if ((a.getAttribute('href') || '').toLowerCase() === page) {
      a.classList.add('active');
    }
  });

  /* Footer year */
  var year = document.getElementById('year');
  if (year) { year.textContent = new Date().getFullYear(); }

  /* Scroll reveal */
  var targets = document.querySelectorAll(
    '.card, .service, .step, .faq-item, .feature-panel, .section-head, .side-card, .form-card, .portrait, .story-quote, .pull-quote, .note-box'
  );
  targets.forEach(function (el) { el.classList.add('reveal'); });
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('visible'); });
  }

  /* Header shadow + back to top */
  var siteHeader = document.querySelector('.site-header');
  var backBtn = document.createElement('button');
  backBtn.className = 'back-to-top';
  backBtn.setAttribute('aria-label', 'Back to top');
  backBtn.textContent = '↑';
  document.body.appendChild(backBtn);
  backBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  function onScroll() {
    if (siteHeader) { siteHeader.classList.toggle('scrolled', window.scrollY > 20); }
    backBtn.classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Contact form */
  var form = document.getElementById('contact-form');
  var success = document.getElementById('form-success');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var btn = form.querySelector('button[type="submit"]');
      var label = btn.textContent;

      function show(msg, isError) {
        success.hidden = false;
        success.textContent = msg;
        success.classList.toggle('error', !!isError);
      }

      if (FORMSPREE_URL) {
        btn.disabled = true;
        btn.textContent = 'Sending...';
        fetch(FORMSPREE_URL, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        }).then(function (res) {
          if (res.ok) {
            form.reset();
            show('Thanks, your message is on its way to me. I will reply by email.', false);
          } else {
            throw new Error('failed');
          }
        }).catch(function () {
          show('Sorry, that did not go through. Please email me at ' + EMAIL + ' instead.', true);
        }).then(function () {
          btn.disabled = false;
          btn.textContent = label;
        });
      } else {
        var body =
          'Name: ' + data.get('name') + '\n' +
          'Email: ' + data.get('email') + '\n' +
          'Book title and genre: ' + data.get('book') + '\n' +
          'I am a: ' + data.get('role') + '\n' +
          'Interested in: ' + data.get('service') + '\n\n' +
          data.get('message');
        var subject = 'Message from ' + data.get('name') + ' about their book';
        window.location.href = 'mailto:' + EMAIL +
          '?subject=' + encodeURIComponent(subject) +
          '&body=' + encodeURIComponent(body);
        show('Your email app should open with the message ready to send. If it does not, write to me at ' + EMAIL + '.', false);
      }
    });
  }
})();