/* S&Motion – gemeinsames Script für alle Seiten und Sprachen */
(() => {
  const lang = (document.documentElement.lang || 'de').slice(0, 2);
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MAIL = 'info@s-motion-industrieservice.com';

  const I18N = {
    de: {
      open: 'Menü öffnen', close: 'Menü schließen',
      doorOpen: 'Schiebetür öffnen', doorClose: 'Schiebetür schließen',
      hello: 'Guten Tag,', bye: 'Viele Grüße',
      T: {
        stoerung: { s: 'Störung an unserer Anlage', t: 'Wenn eine Anlage steht, rufen Sie am besten direkt an. Für eine E-Mail helfen uns diese Angaben:', l: ['Welche Anlage betroffen ist', 'Was genau passiert und seit wann', 'Fehlermeldungen oder Fotos, falls vorhanden', 'Einsatzort'] },
        wartung: { s: 'Anfrage Wartung', t: 'Für ein passendes Wartungsangebot brauchen wir ein paar Eckdaten:', l: ['Art und Anzahl der Anlagen', 'Bisherige Wartungsintervalle', 'Gewünschter Zeitraum', 'Einsatzort'] },
        elektrik: { s: 'Anfrage Elektrotechnik und Steuerung', t: 'Damit wir uns gut vorbereiten können, helfen uns diese Angaben:', l: ['Steuerung und Komponenten, soweit bekannt', 'Beschreibung der Aufgabe oder des Fehlers', 'Schaltpläne oder Fotos, falls vorhanden', 'Einsatzort und Wunschtermin'] },
        montage: { s: 'Anfrage Montage und Umbau', t: 'Für Montage oder Umbau besprechen wir gern die Details. Vorab hilfreich:', l: ['Was montiert, versetzt oder erweitert werden soll', 'Zeitrahmen des Projekts', 'Pläne oder Fotos der Anlage', 'Einsatzort'] },
        anderes: { s: 'Allgemeine Anfrage', t: 'Beschreiben Sie uns kurz Ihr Anliegen. Wir melden uns bei Ihnen.', l: ['Worum es geht', 'Einsatzort', 'Wie wir Sie am besten erreichen'] }
      },
      CAB: [
        { t: 'Leitungsschutz', d: 'Elektrische Prüfungen und Fehlersuche an Sicherungen und Schutzorganen.', h: 'elektrotechnik-steuerungstechnik.html', l: 'Elektrotechnik & Steuerung' },
        { t: 'SPS', d: 'Unterstützung bei SPS-Steuerungen, Ein- und Ausgängen und Programmabläufen.', h: 'elektrotechnik-steuerungstechnik.html', l: 'Elektrotechnik & Steuerung' },
        { t: 'Frequenzumrichter', d: 'Diagnose von Frequenzumrichtern, Schützen und Motorschutz an Ihrer Förderanlage.', h: 'foerdertechnik-service.html', l: 'Förderanlagen-Service' },
        { t: 'Klemmleiste', d: 'Saubere Verdrahtung und strukturierte Fehlersuche bis zur letzten Klemme.', h: 'foerderanlagen-reparatur.html', l: 'Reparatur & Fehlersuche' },
        { t: 'Messung', d: 'Messen statt raten: Jede Störungsanalyse wird mit Werten und Fotos dokumentiert.', h: 'foerderanlagen-wartung.html', l: 'Wartung von Förderanlagen' }
      ]
    },
    en: {
      open: 'Open menu', close: 'Close menu',
      doorOpen: 'Open sliding door', doorClose: 'Close sliding door',
      hello: 'Hello,', bye: 'Kind regards',
      T: {
        stoerung: { s: 'Breakdown at our facility', t: 'If a system is down, it is best to call us directly. For an email, these details help us:', l: ['Which system is affected', 'What exactly happens and since when', 'Error messages or photos, if available', 'Location'] },
        wartung: { s: 'Maintenance enquiry', t: 'To prepare a suitable maintenance offer, we need a few key details:', l: ['Type and number of systems', 'Previous maintenance intervals', 'Preferred time frame', 'Location'] },
        elektrik: { s: 'Enquiry electrical engineering and controls', t: 'So that we can prepare properly, these details help us:', l: ['Control system and components, if known', 'Description of the task or fault', 'Circuit diagrams or photos, if available', 'Location and preferred date'] },
        montage: { s: 'Enquiry installation and modification', t: 'We are happy to discuss the details of an installation or modification. Helpful in advance:', l: ['What is to be installed, relocated or extended', 'Project time frame', 'Drawings or photos of the system', 'Location'] },
        anderes: { s: 'General enquiry', t: 'Briefly describe what you need. We will get back to you.', l: ['What it is about', 'Location', 'How best to reach you'] }
      },
      CAB: [
        { t: 'Circuit protection', d: 'Electrical testing and troubleshooting on fuses and protective devices.', h: 'elektrotechnik-steuerungstechnik.html', l: 'Electrical engineering & controls' },
        { t: 'PLC', d: 'Support with PLC controls, inputs and outputs, and program sequences.', h: 'elektrotechnik-steuerungstechnik.html', l: 'Electrical engineering & controls' },
        { t: 'Frequency inverter', d: 'Diagnostics of frequency inverters, contactors and motor protection on your conveyor system.', h: 'foerdertechnik-service.html', l: 'Conveyor system service' },
        { t: 'Terminal strip', d: 'Clean wiring and structured troubleshooting down to the last terminal.', h: 'foerderanlagen-reparatur.html', l: 'Repair & troubleshooting' },
        { t: 'Measurement', d: 'Measure, don’t guess: every fault analysis is documented with readings and photos.', h: 'foerderanlagen-wartung.html', l: 'Conveyor maintenance' }
      ]
    },
    fr: {
      open: 'Ouvrir le menu', close: 'Fermer le menu',
      doorOpen: 'Ouvrir la porte coulissante', doorClose: 'Fermer la porte coulissante',
      hello: 'Bonjour,', bye: 'Cordialement',
      T: {
        stoerung: { s: 'Panne sur notre installation', t: 'Si une installation est à l’arrêt, le plus simple est de nous appeler directement. Pour un e-mail, ces informations nous aident :', l: ['Quelle installation est concernée', 'Ce qui se passe exactement et depuis quand', 'Messages d’erreur ou photos, si disponibles', 'Lieu d’intervention'] },
        wartung: { s: 'Demande de maintenance', t: 'Pour une offre de maintenance adaptée, il nous faut quelques informations :', l: ['Type et nombre d’installations', 'Intervalles de maintenance actuels', 'Période souhaitée', 'Lieu d’intervention'] },
        elektrik: { s: 'Demande électrotechnique et automatisme', t: 'Pour bien préparer l’intervention, ces informations nous aident :', l: ['Automate et composants, si connus', 'Description de la tâche ou du défaut', 'Schémas électriques ou photos, si disponibles', 'Lieu et date souhaitée'] },
        montage: { s: 'Demande montage et transformation', t: 'Nous discutons volontiers des détails d’un montage ou d’une transformation. Utile au préalable :', l: ['Ce qui doit être monté, déplacé ou agrandi', 'Calendrier du projet', 'Plans ou photos de l’installation', 'Lieu d’intervention'] },
        anderes: { s: 'Demande générale', t: 'Décrivez-nous brièvement votre demande. Nous vous recontacterons.', l: ['L’objet de la demande', 'Lieu d’intervention', 'Comment vous joindre au mieux'] }
      },
      CAB: [
        { t: 'Protection des circuits', d: 'Contrôles électriques et recherche de pannes sur les fusibles et organes de protection.', h: 'elektrotechnik-steuerungstechnik.html', l: 'Électrotechnique & automatisme' },
        { t: 'Automate (API)', d: 'Assistance sur les automates, les entrées et sorties et les séquences de programme.', h: 'elektrotechnik-steuerungstechnik.html', l: 'Électrotechnique & automatisme' },
        { t: 'Variateur de fréquence', d: 'Diagnostic des variateurs, contacteurs et protections moteur de votre convoyeur.', h: 'foerdertechnik-service.html', l: 'Service convoyeurs' },
        { t: 'Bornier', d: 'Câblage propre et recherche de pannes structurée jusqu’à la dernière borne.', h: 'foerderanlagen-reparatur.html', l: 'Réparation & dépannage' },
        { t: 'Mesure', d: 'Mesurer plutôt que deviner : chaque analyse de panne est documentée avec des valeurs et des photos.', h: 'foerderanlagen-wartung.html', l: 'Maintenance des convoyeurs' }
      ]
    }
  };
  const L = I18N[lang] || I18N.de;

  /* Menü */
  const btn = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    const set = open => {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? L.close : L.open);
    };
    btn.addEventListener('click', () => set(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }

  /* Einblenden beim Scrollen */
  const els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !rm) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add('in'));

  /* Aktiver Menüpunkt (nur für Anker auf derselben Seite) und Ablauf-Fortschritt */
  const links = nav ? [...nav.querySelectorAll('a')].filter(a => a.getAttribute('href').startsWith('#')) : [];
  const secs = links.map(a => document.querySelector(a.getAttribute('href')));
  const steps = [...document.querySelectorAll('.steps li')];
  const ol = document.querySelector('.steps');
  const onScroll = () => {
    if (links.length) {
      const y = window.scrollY + 120;
      let cur = -1;
      secs.forEach((s, i) => { if (s && s.offsetTop <= y) cur = i; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = links.length - 1;
      links.forEach((a, i) => a.classList.toggle('act', i === cur));
    }
    if (ol) {
      const r = ol.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.45)));
      const n = Math.ceil(p * steps.length);
      steps.forEach((li, i) => li.classList.toggle('on', i < n));
    }
  };
  let tick = false;
  window.addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { onScroll(); tick = false; }); } }, { passive: true });
  onScroll();

  /* Anfrage-Assistent */
  const hint = document.getElementById('hint');
  if (hint) {
    const ht = document.getElementById('hint-text'), hl = document.getElementById('hint-list'), hm = document.getElementById('hint-mail');
    const btns = document.querySelectorAll('.seg button');
    btns.forEach(b => b.addEventListener('click', () => {
      const d = L.T[b.dataset.k];
      btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      ht.textContent = d.t;
      hl.replaceChildren(...d.l.map(x => { const li = document.createElement('li'); li.textContent = x; return li; }));
      const body = L.hello + '\n\n' + d.l.map(x => x + ': ').join('\n') + '\n\n' + L.bye;
      hm.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(d.s) + '&body=' + encodeURIComponent(body);
      hint.classList.add('show');
    }));
  }

  /* Schaltschrank */
  const fig = document.querySelector('.cabfig');
  if (fig) {
    const ct = document.getElementById('cab-t'), cd = document.getElementById('cab-d'), cl = document.getElementById('cab-l');
    const parts = fig.querySelectorAll('.part'), spots = fig.querySelectorAll('.spot');
    const pick = i => {
      const d = L.CAB[i];
      fig.classList.add('sel');
      parts.forEach(p => p.classList.toggle('act', p.dataset.p === String(i)));
      spots.forEach(p => p.classList.toggle('act', p.dataset.p === String(i)));
      ct.textContent = d.t; cd.textContent = d.d;
      cl.textContent = d.l; cl.href = d.h; cl.hidden = false;
    };
    spots.forEach(b => b.addEventListener('click', () => pick(+b.dataset.p)));
    parts.forEach(p => p.addEventListener('click', () => pick(+p.dataset.p)));
    const meter = document.getElementById('meter');
    if (meter && !rm) setInterval(() => { meter.textContent = (229 + Math.random() * 3).toFixed(1); }, 900);
  }

  /* Förderband (läuft nur, solange es sichtbar ist) */
  const belt = document.querySelector('.belt-svg');
  if (belt && !rm) {
    const boxes = [...belt.querySelectorAll('.box')];
    const rls = [...belt.querySelectorAll('.rl')];
    const motor = belt.querySelector('.mspin');
    const D = 15000, A = 20, B = 1110;
    const t0 = performance.now();
    let vis = true, raf = 0;
    const step = now => {
      const t = now - t0;
      boxes.forEach((g, i) => {
        const p = ((t / D) + i / boxes.length) % 1;
        const x = A + (B - A) * p;
        const o = p < .06 ? p / .06 : p > .9 ? (1 - p) / .1 : 1;
        g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 0)');
        g.setAttribute('opacity', o.toFixed(2));
      });
      const a = (t / 1600 * 360) % 360;
      rls.forEach(r => r.querySelector('.sp').setAttribute('transform', 'rotate(' + a.toFixed(1) + ' ' + r.dataset.x + ' ' + r.dataset.y + ')'));
      if (motor) motor.setAttribute('transform', 'rotate(' + a.toFixed(1) + ' 1530 456)');
      raf = vis ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(step); }).observe(belt);
    }
  }

  /* Van-Szene */
  const sc = document.getElementById('scene');
  if (sc) {
    const b = k => sc.querySelector('[data-a="' + k + '"]');
    let tw, tt;
    const wave = () => {
      sc.classList.remove('wave'); void sc.offsetWidth; sc.classList.add('wave', 'talk');
      clearTimeout(tw); clearTimeout(tt);
      tw = setTimeout(() => sc.classList.remove('wave'), 1500);
      tt = setTimeout(() => sc.classList.remove('talk'), 4500);
    };
    const drive = () => {
      sc.classList.remove('here', 'open'); b('door').setAttribute('aria-pressed', 'false'); b('door').textContent = L.doorOpen;
      if (rm) { sc.classList.add('here'); return; }
      void sc.offsetWidth;
      sc.classList.add('here', 'moving');
      setTimeout(() => { sc.classList.remove('moving'); wave(); }, 2400);
    };
    const door = () => {
      const o = sc.classList.toggle('open');
      b('door').setAttribute('aria-pressed', String(o));
      b('door').textContent = o ? L.doorClose : L.doorOpen;
    };
    const light = () => b('light').setAttribute('aria-pressed', String(sc.classList.toggle('lights')));
    b('drive').addEventListener('click', drive);
    b('door').addEventListener('click', door);
    b('light').addEventListener('click', light);
    b('wave').addEventListener('click', wave);
    sc.querySelector('.van').addEventListener('click', door);
    sc.querySelector('.tech').addEventListener('click', wave);
    if ('IntersectionObserver' in window) {
      const vo = new IntersectionObserver(es => { if (es[0].isIntersecting) { drive(); vo.disconnect(); } }, { threshold: .35 });
      vo.observe(sc);
    } else sc.classList.add('here');
  }

  /* Hintergrund: Parallax + Ausblenden in Textbereichen */
  const bg = document.querySelector('.bgfx');
  if (bg) {
    const l1 = bg.querySelector('.l1'), l2 = bg.querySelector('.l2');
    let tk = false;
    const quiet = [...document.querySelectorAll('[data-quiet], .dark, .hero')];
    const par = () => {
      const y = window.scrollY;
      if (!rm) { l1.style.backgroundPosition = '0 ' + (-y * 0.08).toFixed(1) + 'px'; l2.style.backgroundPosition = '0 ' + (-y * 0.22).toFixed(1) + 'px'; }
      const mid = window.innerHeight * 0.5;
      let q = false;
      quiet.forEach(el => { const r = el.getBoundingClientRect(); if (r.top < mid && r.bottom > mid) q = true; });
      bg.classList.toggle('quiet', q);
      tk = false;
    };
    window.addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(par); } }, { passive: true });
    par();
  }
})();
