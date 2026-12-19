/* BaldwinCore shared script */
(function () {
  // mobile menu
  var mb = document.querySelector('.menu-btn'), lk = document.querySelector('.links');
  if (mb) mb.addEventListener('click', function () { var o = lk.classList.toggle('open'); mb.setAttribute('aria-expanded', o) });
  // page transitions
  document.querySelectorAll('a[href]').forEach(function (a) {
    var h = a.getAttribute('href');
    if (!h || h[0] == '#' || /^(https?:|mailto:|tel:)/.test(h) || a.target == '_blank') return;
    a.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); document.body.classList.add('leaving'); setTimeout(function () { location.href = h }, 280) })
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) document.body.classList.remove('leaving') });
  // typewriter
  var t = document.getElementById('type');
  if (t) {
    var S = ["We create stunning digital experiences that make your brand impossible to ignore.", "We transform ideas into powerful websites that attract attention and drive growth.", "We build exceptional websites for ambitious brands ready to stand out.", "Your brand deserves more than a website. It deserves a digital experience that leaves a lasting impression."], si = 0, ci = 0, del = false;
    var tx = t.querySelector('.tx');
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { tx.textContent = S[0] } else (function tick() {
      var s = S[si];
      if (!del) { ci++; tx.textContent = s.slice(0, ci); if (ci == s.length) { del = true; return setTimeout(tick, 2200) } setTimeout(tick, 38) }
      else { ci--; tx.textContent = s.slice(0, ci); if (ci == 0) { del = false; si = (si + 1) % S.length; return setTimeout(tick, 500) } setTimeout(tick, 16) }
    })();
  }
  // portfolio drag + scrollbar reveal
  var tr = document.querySelector('.track');
  if (tr) {
    var d = false, sx = 0, sl = 0, moved = false;
    tr.addEventListener('mousedown', function (e) { if (e.target.closest('.pr')) return; d = true; moved = false; sx = e.pageX; sl = tr.scrollLeft; tr.classList.add('drag') });
    window.addEventListener('mouseup', function () { d = false; tr.classList.remove('drag') });
    window.addEventListener('mousemove', function (e) { if (!d) return; e.preventDefault(); tr.scrollLeft = sl - (e.pageX - sx) });
    document.querySelectorAll('.pr').forEach(function (p) {
      var to; function s() { p.classList.add('show'); clearTimeout(to); to = setTimeout(function () { p.classList.remove('show') }, 1200) }
      p.addEventListener('mouseenter', s); p.addEventListener('scroll', s); p.addEventListener('touchstart', s, { passive: true })
    })
  }
  // toast
  window.toast = function (m, err) { var x = document.getElementById('toast'); x.textContent = m; x.className = 'toast show' + (err ? ' error' : ''); clearTimeout(x._t); x._t = setTimeout(function () { x.className = 'toast' }, 4500) };
  // enquiry form
  var form = document.getElementById('enquiry');
  if (form) {
    /* >>> CONNECT YOUR BACKEND HERE <<<
       Set this to the URL of a secure server endpoint (or a form service such as formspree) that accepts
       a multipart POST. Until it is set, the form validates but will NOT send or store anything. */
    var ENDPOINT = '';
    var cur = 0, st = [].slice.call(form.querySelectorAll('.stage')), pr = [].slice.call(document.querySelectorAll('.steps div'));
    var back = document.getElementById('back'), next = document.getElementById('next'), sub = document.getElementById('submit');
    var MAX = 10 * 1024 * 1024, OKX = /\.(jpe?g|png|gif|webp|pdf|docx?|txt|zip)$/i;
    function show(n) {
      cur = n; st.forEach(function (s, i) { s.classList.toggle('show', i == n) });
      pr.forEach(function (p, i) { p.className = i == n ? 'on' : i < n ? 'done' : '' });
      back.style.visibility = n ? 'visible' : 'hidden'; next.style.display = n < 3 ? '' : 'none'; sub.style.display = n == 3 ? '' : 'none'; if (n == 3) fill(); check()
    }
    function bad(f, m) { var w = f.closest('.f'); w.classList.add('bad'); w.querySelector('.err').textContent = m }
    function valid(n, loud) {
      var ok = true; st[n].querySelectorAll('[required]').forEach(function (f) {
        var w = f.closest('.f'); w.classList.remove('bad'); var v = f.value.trim();
        if (!v) { ok = false; if (loud) bad(f, 'This field is required.') }
        else if (f.type == 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { ok = false; if (loud) bad(f, 'Enter a valid email address.') }
        else if (f.type == 'tel' && !/^[+\d][\d\s()-]{6,}$/.test(v)) { ok = false; if (loud) bad(f, 'Enter a valid phone number.') }
        else if (f.name == 'description' && v.length < 10) { ok = false; if (loud) bad(f, 'Please give a little more detail (10+ characters).') }
      });
      if (n == 2) { var fi = document.getElementById('files'); for (var i = 0; i < fi.files.length; i++) { var f = fi.files[i]; if (!OKX.test(f.name) || f.size > MAX) { ok = false; if (loud) bad(fi, 'Only images, PDFs, documents or ZIP files up to 10 MB each.') } } }
      if (n == 3 && !(form.terms.checked && form.privacy.checked)) ok = false; return ok
    }
    //VALIDATE ALL FORM STAGES
    function allValid(loud) {
      var ok = true;
      for (var i = 0; i < st.length; i++) {
        if (!valid(i, loud)) {
          ok = false;
        }
      }
      return ok;
    }
    function check() {
      next.disableed = !valid(cur, false);
      next.style.opacity = next.disabled ? .4 : 1;
      sub.disabled = !allValid(false);
      sub.style.opacity = sub.disabled ? .4 : 1;
    }
    form.addEventListener('input', check); form.addEventListener('change', check);
    next.addEventListener('click', function () { if (valid(cur, true)) show(cur + 1); else toast('Please complete the required fields.', 1) });
    back.addEventListener('click', function () { show(cur - 1) });
    function fill() {
      var L = [['Full name', 'name'], ['Email', 'email'], ['Phone', 'phone'], ['Preferred contact', 'contact'], ['Website type', 'type'], ['Project kind', 'kind'], ['Project title', 'title'], ['Description', 'description'], ['Reference sites', 'refs'], ['Delivery date', 'date']], h = '';
      L.forEach(function (x) { var v = (form[x[1]].value || '').trim(); h += '<div><b>' + x[0] + '</b><span>' + (v ? v.replace(/</g, '&lt;') : '—') + '</span></div>' });
      var fs = form.files.files, n = []; for (var i = 0; i < fs.length; i++)n.push(fs[i].name); h += '<div><b>Files</b><span>' + (n.length ? n.join(', ').replace(/</g, '&lt;') : 'None') + '</span></div>';
      document.getElementById('summary').innerHTML = h
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); 
      if (!allValid(true)) { 
        return toast('Please accept the Terms and Privacy Policy.', 1) 
      }
      sub.disabled = true; 
      sub.textContent = 'Sending…';
     var data = new FormData(form);
var message = "Hello BaldwinCore! I'd like to make a project enquiry.\n\n";
data.forEach(function(value, key) {
if (value instanceof File) {
if (value.name) message += "Uploaded file: " + value.name + "\n";
} else if (key !== "terms" && key !== "privacy") {
message += key + ": " + value + "\n";
}
});
var whatsappURL = "https://wa.me/2348148739141?text=" + encodeURIComponent(message);
sessionStorage.setItem("whatsappURL", whatsappURL);
window.location.href = "thank-you.html"

sub.disabled = false;
sub.textContent = "Submit Enquiry"; 
      });
    show(0)
  }
})();
// =================================
// BALDWINCORE MULTI-PROJECT REVIEW SYSTEM
// =================================

document.querySelectorAll(".pr[data-project]").forEach(panel => {

  const projectId = panel.dataset.project;

  const form = panel.querySelector(".reviewForm");
  const nameInput = panel.querySelector(".review-name");
  const textInput = panel.querySelector(".review-text");
  const starPicker = panel.querySelector(".starPicker");
  const reviewFeed = panel.querySelector(".review-feed");

  if (!form || !nameInput || !textInput || !starPicker || !reviewFeed) {
    return;
  }

  const stars = starPicker.querySelectorAll("[data-star]");

  let selectedRating = 0;

  const storageKey = `baldwincoreReviews-${projectId}`;

  let reviews = JSON.parse(
    localStorage.getItem(storageKey) || "[]"
  );

  // STAR SELECTION

  stars.forEach(star => {

    star.addEventListener("click", function () {

      selectedRating = Number(this.dataset.star);

      stars.forEach(s => {

        const value = Number(s.dataset.star);

        s.classList.toggle(
          "active",
          value <= selectedRating
        );

      });

    });

  });

  // DISPLAY REVIEWS

  function displayReviews() {

    reviewFeed.querySelectorAll(".review-entry").forEach(
      review => review.remove()
    );

    reviews.forEach(review => {

      const card = document.createElement("div");
      card.className = "review-entry";

      const name = document.createElement("h4");
      name.textContent = review.name;

      const rating = document.createElement("div");
      rating.className = "stars";

      rating.textContent =
        "★".repeat(review.rating) +
        "☆".repeat(5 - review.rating);

      const message = document.createElement("p");
      message.textContent = review.text;

      card.append(name, rating, message);

      reviewFeed.appendChild(card);

    });

  }

  // SUBMIT REVIEW

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = nameInput.value.trim();
    const message = textInput.value.trim();

    if (!name || !message || selectedRating === 0) {

      alert("Please enter your name, review and star rating.");

      return;

    }

    const newReview = {
      name: name,
      rating: selectedRating,
      text: message
    };

    reviews.push(newReview);

    localStorage.setItem(
      storageKey,
      JSON.stringify(reviews)
    );

    displayReviews();

    form.reset();

    selectedRating = 0;

    stars.forEach(star => {
      star.classList.remove("active");
    });

  });

  // LOAD SAVED REVIEWS

  displayReviews();

});
