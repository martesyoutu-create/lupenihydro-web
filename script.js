/* ===================================================================
   LUPENI HYDRO — APP SCRIPT
=================================================================== */
(function () {
  'use strict';

  /* ---------- Helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ===================== THEME TOGGLE ===================== */
  (function themeToggle() {
    const root = document.documentElement;
    const btn = $('#themeToggle');
    const stored = localStorage.getItem('lh-theme');

    if (stored === 'light') {
      root.setAttribute('data-theme', 'light');
    }

    btn?.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      if (next === 'dark') {
        root.removeAttribute('data-theme');
      } else {
        root.setAttribute('data-theme', 'light');
      }
      localStorage.setItem('lh-theme', next);
    });
  })();

  /* ===================== NAVBAR SCROLL STATE ===================== */
  (function navbarScroll() {
    const nav = $('#navbar');
    if (!nav) return;
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 30);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  })();

  /* ===================== MOBILE MENU ===================== */
  (function mobileMenu() {
    const burger = $('#navBurger');
    const links = $('#navLinks');
    if (!burger || !links) return;

    const close = () => {
      links.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    };

    burger.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(isOpen));
    });

    $$('#navLinks a').forEach((a) => a.addEventListener('click', close));
    document.addEventListener('click', (e) => {
      if (!links.contains(e.target) && !burger.contains(e.target)) close();
    });
  })();

  /* ===================== CURSOR GLOW ===================== */
  (function cursorGlow() {
    const glow = $('.cursor-glow');
    if (!glow) return;
    window.addEventListener('mousemove', (e) => {
      glow.style.setProperty('--mx', e.clientX + 'px');
      glow.style.setProperty('--my', e.clientY + 'px');
    }, { passive: true });
  })();

  /* ===================== SCROLL REVEAL ===================== */
  (function scrollReveal() {
    const items = $$('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    items.forEach((el) => observer.observe(el));
  })();

  /* ===================== ANIMATED STAT COUNTERS ===================== */
  (function statCounters() {
    const counters = $$('.stat-number');
    if (!counters.length) return;

    const animate = (el) => {
      const target = parseInt(el.getAttribute('data-target'), 10) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1400;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target + suffix;
      };
      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animate);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach((el) => observer.observe(el));
  })();

  /* ===================== HERO HUD — LIVE READOUT ===================== */
  (function heroHud() {
    const timeEl = $('#hudTime');
    const phEl = $('#hudPh');
    const ecEl = $('#hudEc');
    const tempEl = $('#hudTemp');
    const waterEl = $('#hudWater');
    if (!timeEl) return;

    const updateClock = () => {
      const now = new Date();
      timeEl.textContent = now.toLocaleTimeString('cs-CZ', { hour12: false });
    };
    updateClock();
    setInterval(updateClock, 1000);

    const jitter = (base, range, decimals) => {
      const val = base + (Math.random() * range * 2 - range);
      return val.toFixed(decimals);
    };

    setInterval(() => {
      if (phEl) phEl.textContent = jitter(6.2, 0.15, 1);
      if (ecEl) ecEl.textContent = jitter(1.8, 0.1, 1);
      if (tempEl) tempEl.textContent = jitter(21.4, 0.6, 1) + '°C';
      if (waterEl) waterEl.textContent = Math.round(92 + Math.random() * 5) + '%';
    }, 3200);
  })();

  /* ===================== LEAF PARTICLES (hero ambience) ===================== */
  (function leafParticles() {
    const wrap = $('#leafParticles');
    if (!wrap) return;
    const count = window.innerWidth < 700 ? 10 : 18;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'leaf-particle';
      const left = Math.random() * 100;
      const delay = Math.random() * 10;
      const duration = 10 + Math.random() * 12;
      const size = 4 + Math.random() * 5;
      p.style.left = left + '%';
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.animationDelay = delay + 's';
      p.style.animationDuration = duration + 's';
      p.style.opacity = (0.25 + Math.random() * 0.35).toFixed(2);
      wrap.appendChild(p);
    }
  })();

  /* ===================== TOOL CARDS (AI nástroje) ===================== */
  (function toolCards() {
    $$('.tool-card').forEach((card) => {
      const toggle = $('.tool-toggle', card);
      if (!toggle) return;
      toggle.addEventListener('click', () => {
        const isOpen = card.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        const label = $('span', toggle);
        if (label) label.textContent = isOpen ? 'Skrýt ukázku' : 'Vyzkoušet ukázku';
      });
    });
  })();

  /* ===================== AI ASSISTANT DEMO (keyword based) ===================== */
  (function aiAssistantDemo() {
    const form = $('#chatForm');
    const input = $('#chatInput');
    const window_ = $('#chatWindow');
    if (!form || !input || !window_) return;

    const knowledge = [
      { keys: ['ph'], reply: 'Ideální pH živného roztoku pro většinu zeleniny je 5.5–6.5. Nižší hodnoty zvyšují dostupnost železa, vyšší mohou blokovat příjem fosforu.' },
      { keys: ['žluté', 'zlute', 'zluty', 'žlutý'], reply: 'Žluté listy nejčastěji signalizují nedostatek dusíku nebo špatné pH, které blokuje příjem živin. Zkontrolujte EC a pH roztoku.' },
      { keys: ['kratky', 'kratky metoda'], reply: 'Kratky metoda je pasivní hydroponický systém bez čerpadla — kořeny postupně sledují klesající hladinu vody a samy se provzdušňují. Ideální pro začátečníky.' },
      { keys: ['ec', 'vodivost'], reply: 'EC (elektrická vodivost) ukazuje koncentraci živin v roztoku. Pro listovou zeleninu se obvykle pohybuje kolem 1.2–2.0 mS/cm.' },
      { keys: ['nft'], reply: 'NFT (Nutrient Film Technique) je systém, kde tenký film roztoku neustále obtéká kořeny v mírně sklopeném žlabu. Vyžaduje čerpadlo, ale roste v něm rostlina velmi rychle.' },
      { keys: ['dwc'], reply: 'DWC (Deep Water Culture) má kořeny ponořené přímo v provzdušňovaném roztoku. Jednoduchá údržba, skvělé pro rajčata a papriky.' },
      { keys: ['aeroponie', 'aeroponic'], reply: 'Aeroponie skrápí kořeny visící ve vzduchu jemnou mlhou živného roztoku. Nejvyšší okysličení kořenů = nejrychlejší růst, ale vyšší nároky na techniku.' },
      { keys: ['škůdci', 'skudci'], reply: 'Hydroponie výrazně snižuje výskyt půdních škůdců. Přesto se mohou objevit mšice nebo svilušky — pomáhá žlutá lapací páska a pravidelná kontrola listů.' },
    ];

    const fallback = 'Pro pokročilé otázky se připojte ke komunitě Lupeni Hydro nebo si přečtěte naše návody — tam najdete podrobné odpovědi od odborníků.';

    const addMessage = (text, who) => {
      const div = document.createElement('div');
      div.className = `chat-msg chat-msg-${who}`;
      div.textContent = text;
      window_.appendChild(div);
      window_.scrollTop = window_.scrollHeight;
    };

    const respond = (text) => {
      const lower = text.toLowerCase();
      const match = knowledge.find((k) => k.keys.some((key) => lower.includes(key)));
      return match ? match.reply : fallback;
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = input.value.trim();
      if (!value) return;
      addMessage(value, 'user');
      input.value = '';
      setTimeout(() => addMessage(respond(value), 'bot'), 420);
    });
  })();

  /* ===================== KALKULAČKA ŽIVIN ===================== */
  (function nutrientCalculator() {
    const btn = $('#calcBtn');
    const result = $('#calcResult');
    if (!btn || !result) return;

    btn.addEventListener('click', () => {
      const volume = parseFloat($('#calcVolume').value) || 0;
      const rate = parseFloat($('#calcStage').value) || 0;
      const stageLabel = $('#calcStage').selectedOptions[0].textContent;

      if (volume <= 0) {
        result.innerHTML = 'Zadejte platný objem nádrže v litrech.';
        result.hidden = false;
        return;
      }

      const totalMl = (volume * rate).toFixed(0);
      const partMl = (totalMl / 2).toFixed(0);

      result.innerHTML = `
        Pro <strong>${volume} l</strong> roztoku ve fázi <strong>${stageLabel}</strong> doporučujeme:<br>
        <strong>${totalMl} ml</strong> hydroponických živin celkem<br>
        (přibližně ${partMl} ml živiny A + ${partMl} ml živiny B)<br>
        Po smíchání zkontrolujte EC a pH roztoku.
      `;
      result.hidden = false;
    });
  })();

  /* ===================== BUILDER SYSTÉMŮ ===================== */
  (function systemBuilder() {
    const chips = $$('#builderChips .chip');
    const result = $('#builderResult');
    if (!chips.length || !result) return;

    const recommendations = {
      zacatecnik: 'Doporučujeme <strong>Kratky metodu</strong> — žádné čerpadlo, žádná elektřina, jen voda a živiny. Ideální start bez rizika technické poruchy.',
      rychlost: 'Doporučujeme <strong>NFT systém</strong> — neustálý průtok živného roztoku zajišťuje nejrychlejší dostupnost živin ke kořenům.',
      vynos: 'Doporučujeme <strong>Ebb & Flow</strong> nebo <strong>DWC</strong> — hustší výsadba a stabilní podmínky zvyšují celkovou úrodu z menší plochy.',
      prostor: 'Doporučujeme <strong>vertikální DWC</strong> nebo <strong>aeroponii</strong> — efektivně využijí výšku prostoru i při malém půdorysu.',
    };

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        const goal = chip.getAttribute('data-goal');
        result.innerHTML = recommendations[goal] || 'Vyberte prioritu pro doporučení systému.';
        result.hidden = false;
      });
    });
  })();

  /* ===================== DIAGNOSTIKA ===================== */
  (function diagnostics() {
    const btn = $('#diagBtn');
    const select = $('#diagSymptom');
    const result = $('#diagResult');
    if (!btn || !select || !result) return;

    const diagnoses = {
      zlute: 'Nejčastější příčinou je <strong>nedostatek dusíku</strong> nebo nesprávné pH, které blokuje příjem živin. Zkontrolujte EC a upravte pH na 5.5–6.5.',
      hnede: 'Hnědé okraje listů obvykle signalizují <strong>přebytek živin (vysoké EC)</strong> nebo nedostatek draslíku. Zkuste roztok zředit vodou.',
      vadnuti: 'Vadnutí i ve vlhkém substrátu často znamená <strong>problém s kořeny</strong> — nedostatek kyslíku nebo počínající hniloba kořenů.',
      pomaly: 'Pomalý růst může způsobit <strong>nízká teplota roztoku</strong>, nedostatek světla nebo nízká koncentrace živin (nízké EC).',
      plisen: 'Plíseň na kořenech (kořenová hniloba) vzniká kvůli <strong>nedostatku kyslíku a vysoké teplotě roztoku</strong>. Zlepšete provzdušňování a udržujte teplotu pod 22 °C.',
    };

    btn.addEventListener('click', () => {
      const value = select.value;
      result.innerHTML = diagnoses[value] || 'Vyberte příznak pro diagnózu.';
      result.hidden = false;
    });
  })();

  /* ===================== FAQ ACCORDION ===================== */
  (function faqAccordion() {
    $$('.faq-item').forEach((item) => {
      const question = $('.faq-question', item);
      if (!question) return;
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        $$('.faq-item.open').forEach((openItem) => {
          if (openItem !== item) {
            openItem.classList.remove('open');
            $('.faq-question', openItem)?.setAttribute('aria-expanded', 'false');
          }
        });
        item.classList.toggle('open', !isOpen);
        question.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  })();

  /* ===================== CONTACT FORM ===================== */
  (function contactForm() {
    const form = $('#contactForm');
    const success = $('#formSuccess');
    if (!form || !success) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      success.hidden = false;
      form.reset();
      setTimeout(() => { success.hidden = true; }, 6000);
    });
  })();

  /* ===================== NEWSLETTER FORM ===================== */
  (function newsletterForm() {
    const form = $('#newsletterForm');
    const success = $('#newsletterSuccess');
    if (!form || !success) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      success.hidden = false;
      form.reset();
      setTimeout(() => { success.hidden = true; }, 6000);
    });
  })();

  /* ===================== BACK TO TOP ===================== */
  (function backToTop() {
    const btn = $('#backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  })();

  /* ===================== COMMUNITY ONLINE COUNT (ambient) ===================== */
  (function onlineCount() {
    const el = $('#onlineCount');
    if (!el) return;
    setInterval(() => {
      const base = 238;
      const variation = Math.floor(Math.random() * 14) - 7;
      el.textContent = Math.max(190, base + variation);
    }, 4500);
  })();

  /* ===================== FOOTER YEAR ===================== */
  (function footerYear() {
    const el = $('#year');
    if (el) el.textContent = new Date().getFullYear();
  })();

})();
