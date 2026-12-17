(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const root = document.documentElement;
  root.classList.add('js');

  // Theme toggle (remembers choice)
  const themeBtn = $('#theme');
  const setTheme = t => {
    root.dataset.theme = t;
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    try { localStorage.setItem('tb-theme', t); } catch (e) {}
  };
  let saved = 'dark';
  try { saved = localStorage.getItem('tb-theme') || 'dark'; } catch (e) {}
  setTheme(saved);
  themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  // Mobile menu
  const burger = $('#burger'), menu = $('#menu');
  const toggleMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', e => e.key === 'Escape' && toggleMenu(false));

  // Nav shadow + active link
  const nav = $('#nav');
  const links = [...menu.querySelectorAll('a[href^="#"]:not(.btn)')];
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const secs = ['home', 'services', 'about', 'contact'].map(id => document.getElementById(id));
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => s && spy.observe(s));

  // Scroll reveal
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  $('#year').textContent = new Date().getFullYear();

  // Contact form
  const form = $('#form'), status = $('#status'), send = $('#send');
  const rules = {
    name: v => v.trim().length < 2 ? 'Enter your full name.' : '',
    email: v => !v.trim() ? 'Enter your email address.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'Enter a valid email, like name@example.com.' : '',
    subject: v => v.trim().length < 3 ? 'Enter a subject.' : '',
    message: v => v.trim().length < 10 ? 'Write at least 10 characters.' : ''
  };
  const check = name => {
    const f = form.elements[name], msg = rules[name](f.value);
    $('#' + name + '-e').textContent = msg;
    f.closest('.field').classList.toggle('bad', !!msg);
    f.setAttribute('aria-invalid', !!msg);
    return !msg;
  };
  const show = (type, text) => { status.className = 'status ' + type; status.textContent = text; };
  Object.keys(rules).forEach(n => form.elements[n].addEventListener('blur', () => check(n)));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    show('', '');
    const valid = Object.keys(rules).map(check).every(Boolean);
    if (!valid) { show('err-m', 'Please fix the highlighted fields and try again.'); form.querySelector('[aria-invalid="true"]')?.focus(); return; }
    const key = form.dataset.accessKey;
    if (!key || key.includes('YOUR_ACCESS_KEY')) {
      show('err-m', 'The form is not connected yet. Add your Web3Forms access key in index.html (data-access-key).');
      return;
    }
    send.disabled = true; send.classList.add('loading'); send.querySelector('.lbl').textContent = 'Sending...';
    try {
      const payload = Object.fromEntries(new FormData(form));
      payload.access_key = key;
      payload.from_name = 'TechBuddy Labs Website';
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || 'bad response');
      form.reset();
      show('ok-m', 'Message sent. We will reply within one business day.');
    } catch (err) {
      show('err-m', (err.message && err.message !== 'bad response' ? err.message + ' ' : '') + 'Your message was not sent. Please try again.');
    } finally {
      send.disabled = false; send.classList.remove('loading'); send.querySelector('.lbl').textContent = 'Send message';
    }
  });
})();
