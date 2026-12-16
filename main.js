// varsakevski.com: page behaviour. Loaded with `defer`, no inline scripts (see the CSP in index.html).
document.documentElement.classList.add('js');

// Footer year
var year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Photo: if photo.jpg is missing, remove the broken image so the "IV" initials show
(function () {
  var img = document.querySelector('.photo img');
  if (!img) return;
  function drop() { img.remove(); }
  if (img.complete && img.naturalWidth === 0) drop();
  else img.addEventListener('error', drop);
})();

// Draw the value chain once when it scrolls into view (skipped for reduced motion)
(function () {
  var wrap = document.getElementById('chain');
  if (!wrap || !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var nodes = wrap.querySelectorAll('.node');
  wrap.classList.add('pending');
  nodes.forEach(function (n, i) { n.style.transitionDelay = (0.1 + i * 0.2) + 's'; });
  var io = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      wrap.classList.remove('pending');
      io.disconnect();
    }
  }, { threshold: 0.35 });
  io.observe(wrap);
})();

// Send the contact form without leaving the page.
// Without JavaScript the form still posts to Formspree via its action/method.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var btn = form.querySelector('button');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fields = form.querySelectorAll('input[name], textarea[name]');
    fields.forEach(function (f) { f.removeAttribute('aria-invalid'); });
    btn.disabled = true;
    status.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (r.ok) { form.reset(); status.textContent = "Thanks! I'll get back to you soon."; return; }
        // Formspree answers errors as { errors: [{ field?, message }] }
        return r.json().catch(function () { return {}; }).then(function (data) {
          var errs = (data && Array.isArray(data.errors)) ? data.errors : [];
          errs.forEach(function (err) {
            var f = err.field && form.querySelector('[name="' + err.field + '"]');
            if (f) f.setAttribute('aria-invalid', 'true');
          });
          status.textContent = errs.length
            ? errs.map(function (err) {
                return err.field ? err.field.charAt(0).toUpperCase() + err.field.slice(1) + ' ' + err.message + '.' : err.message;
              }).join(' ')
            : 'Something went wrong. Please try again later.';
        });
      })
      .catch(function () { status.textContent = 'Network error. Please try again.'; })
      .finally(function () { btn.disabled = false; });
  });
})();
