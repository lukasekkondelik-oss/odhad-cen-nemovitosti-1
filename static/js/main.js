(function () {
  // ---- mobilní menu ----
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // ---- cookies / souhlas ----
  var KEY = 'cookie_consent';
  var banner = document.getElementById('cookie-banner');
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function loadAnalytics() {
    var id = window.__GA_ID;
    if (!id || document.getElementById('ga-script')) return;
    var s = document.createElement('script');
    s.id = 'ga-script'; s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, { anonymize_ip: true });
  }
  var c = stored();
  if (c === 'accept') loadAnalytics();
  if (banner && !c) banner.hidden = false;
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-cookie],[data-cookie-settings]');
    if (!t) return;
    if (t.hasAttribute('data-cookie-settings')) { if (banner) banner.hidden = false; return; }
    var v = t.getAttribute('data-cookie');
    store(v);
    if (banner) banner.hidden = true;
    if (v === 'accept') loadAnalytics();
  });

  // ---- formulář (2 kroky) ----
  var form = document.getElementById('lead-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var step1 = form.querySelector('[data-step="1"]');
  var step2 = form.querySelector('[data-step="2"]');
  var stepNo = 1;
  var busy = false;
  form.elements.ts.value = String(Date.now());

  function val(name) {
    var el = form.elements[name];
    if (!el) return '';
    if (el.length && el[0] && el[0].type === 'radio') {
      for (var i = 0; i < el.length; i++) if (el[i].checked) return el[i].value;
      return '';
    }
    return el.value;
  }
  function setStatus(msg, cls) { status.textContent = msg; status.className = 'form-status ' + (cls || ''); }

  // Předvolba z adresy: ?typ=odhad|dedictvi|posudek|byt|dum|pozemek (i za #formular?typ=…)
  (function preselect() {
    var q = (location.search || '').replace(/^\?/, '') || ((location.hash || '').split('?')[1] || '');
    var typ = new URLSearchParams(q).get('typ');
    if (!typ) return;
    var chip = form.querySelector('input[name="serviceType"][data-key="' + typ + '"]');
    if (chip) chip.checked = true;
    var props = { byt: 'Byt', dum: 'Rodinný dům', pozemek: 'Pozemek' };
    if (props[typ] && form.elements.propertyType) form.elements.propertyType.value = props[typ];
  })();

  // Pole se přizpůsobují: skrytá pole se neodesílají
  function adapt() {
    var service = val('serviceType'), prop = val('propertyType');
    Array.prototype.forEach.call(form.querySelectorAll('.field'), function (w) {
      var show = true;
      var sw = w.getAttribute('data-show-when'), os = w.getAttribute('data-only-service'), hs = w.getAttribute('data-hide-service');
      if (sw) { var c = JSON.parse(sw); Object.keys(c).forEach(function (k) { if (c[k].indexOf(val(k)) < 0) show = false; }); }
      if (os && JSON.parse(os).indexOf(service) < 0) show = false;
      if (hs && JSON.parse(hs).indexOf(service) >= 0) show = false;
      w.hidden = !show;
      Array.prototype.forEach.call(w.querySelectorAll('input,select,textarea'), function (el) { el.disabled = !show; });
    });
    var rent = document.getElementById('rent-note');
    if (rent) rent.hidden = val('reason') !== 'Chci nemovitost pronajmout';
  }
  form.addEventListener('change', adapt);
  form.addEventListener('input', function (e) { var el = e.target; if (el.getAttribute && el.getAttribute('aria-invalid') === 'true') check(el); });
  adapt();

  // Validace s českými hláškami
  function check(el) {
    var v = (el.value || '').trim(), msg = '';
    if (el.type === 'checkbox') { if (!el.checked) msg = 'Bez souhlasu nelze poptávku odeslat.'; }
    else if (el.required && !v) msg = el.tagName === 'SELECT' ? 'Vyberte možnost.' : 'Vyplňte toto pole.';
    else if (v && el.type === 'tel' && v.replace(/\D/g, '').length < 9) msg = 'Zadejte telefon, např. 603 382 392.';
    else if (v && el.type === 'email' && !el.checkValidity()) msg = 'Zkontrolujte tvar e-mailu, např. jan@domena.cz.';
    var out = document.getElementById('e-' + (el.name === 'consent' ? 'consent' : el.name));
    var wrap = el.closest('.field');
    if (out) { out.textContent = msg; out.hidden = !msg; }
    if (wrap) wrap.classList.toggle('invalid', !!msg);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  function validStep(root) {
    var ok = true, first = null;
    Array.prototype.forEach.call(root.querySelectorAll('input:not([type=radio]):not([type=hidden]),select,textarea'), function (el) {
      if (el.disabled || el.name === 'website') return;
      if (!check(el)) { ok = false; if (!first) first = el; }
    });
    if (first) first.focus();
    return ok;
  }
  form.addEventListener('focusout', function (e) {
    var el = e.target;
    // chyba se po opravě schová hned; nová se při opuštění pole neukazuje (posun rozložení by spolkl klik)
    if (el && el.name && el.name !== 'website' && !el.disabled && el.getAttribute('aria-invalid') === 'true') check(el);
  });

  function show(n) {
    stepNo = n;
    step1.hidden = n !== 1;
    step2.hidden = n !== 2;
    setStatus('');
    var first = (n === 1 ? step1 : step2).querySelector('input:not([type=radio]):not([disabled]),select:not([disabled])');
    if (n === 2 && first) first.focus({ preventScroll: true });
  }

  function showSuccess() {
    var card = form.closest('.card') || form.parentNode;
    card.style.minHeight = card.getBoundingClientRect().height + 'px';
    Array.prototype.slice.call(card.children).forEach(function (el) { el.hidden = true; });
    var box = document.createElement('div');
    box.className = 'form-success';
    box.setAttribute('role', 'status');
    box.innerHTML = '<span class="form-success-icon" aria-hidden="true"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span><h2></h2><p></p>';
    box.querySelector('h2').textContent = form.dataset.successTitle;
    box.querySelector('p').textContent = form.dataset.success;
    card.appendChild(box);
    var top = card.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.6) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // basicOnly = jen údaje z kroku 1 (krok 2 se přeskočí)
  function send(basicOnly) {
    if (busy) return;
    if (!validStep(step1)) { show(1); setStatus('Zkontrolujte prosím vyplněná pole.', 'err'); return; }
    if (!basicOnly && !validStep(step2)) { setStatus('Zkontrolujte prosím vyplněná pole.', 'err'); return; }
    var data = {};
    new FormData(form).forEach(function (v, k) {
      var el = form.querySelector('[name="' + k + '"]');
      if (basicOnly && el && step2.contains(el)) return;
      data[k] = v;
    });
    data.consent = form.elements.consent.checked;
    var btns = form.querySelectorAll('button');
    busy = true;
    Array.prototype.forEach.call(btns, function (b) { b.disabled = true; });
    setStatus(form.dataset.sending);
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok, j: j }; });
    }).then(function (res) {
      if (res.ok) { showSuccess(); return; }
      throw new Error(res.j.error || 'err');
    }).catch(function () {
      setStatus(form.dataset.error, 'err');
      busy = false;
      Array.prototype.forEach.call(btns, function (b) { b.disabled = false; });
    });
  }

  form.addEventListener('click', function (e) {
    var t = e.target.closest('button');
    if (!t) return;
    if (t.hasAttribute('data-next')) { if (validStep(step1)) show(2); else setStatus('Zkontrolujte prosím vyplněná pole.', 'err'); }
    else if (t.hasAttribute('data-send-basic') || t.hasAttribute('data-skip')) send(true);
    else if (t.hasAttribute('data-back')) show(1);
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (stepNo === 1) { if (validStep(step1)) show(2); return; } // Enter v kroku 1 = Pokračovat
    send(false);
  });
})();
