(() => {
  // 0. Top Reading Progress Bar
  const progressBar = document.getElementById('scroll-progress');
  const updateProgressBar = () => {
    if (!progressBar) return;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const pct = Math.min(Math.max((window.scrollY / maxScroll) * 100, 0), 100);
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener('scroll', updateProgressBar, { passive: true });
  updateProgressBar();

  // 0.5 Interactive 60fps Optical Fiber & AI Node Network Canvas in Hero
  const canvas = document.getElementById('fiber-canvas');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };

    const initNodes = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.max(Math.floor((width * height) / 26000), 22), 52);
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.6 + 1.1,
        amber: i % 3 === 0
      }));
    };

    window.addEventListener('resize', initNodes, { passive: true });
    window.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }, { passive: true });

    initNodes();

    const drawFrame = () => {
      // Pause rendering when hero is scrolled out of view to save CPU
      if (window.scrollY < window.innerHeight * 2.1) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          // Subtle mouse repulsion/attraction glow
          const dxm = mouse.x - n.x;
          const dym = mouse.y - n.y;
          const distM = Math.hypot(dxm, dym);
          if (distM < 160 && distM > 1) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(0, 71, 255, ${(1 - distM / 160) * 0.36})`;
            ctx.lineWidth = 1.05;
            ctx.stroke();
          }

          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dist = Math.hypot(n.x - m.x, n.y - m.y);
            if (dist < 135) {
              const alpha = (1 - dist / 135) * 0.22;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.strokeStyle = n.amber
                ? `rgba(255, 84, 46, ${alpha})`
                : `rgba(0, 71, 255, ${alpha})`;
              ctx.lineWidth = 0.85;
              ctx.stroke();
            }
          }

          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = n.amber ? 'rgba(255, 84, 46, 0.78)' : 'rgba(0, 71, 255, 0.72)';
          ctx.fill();
        }
      }
      requestAnimationFrame(drawFrame);
    };

    requestAnimationFrame(drawFrame);
  }

  // 1. Mobile Menu Toggle
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.getElementById('primary-nav');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      navLinks.classList.toggle('is-open', !open);
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuBtn.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('is-open');
      });
    });
  }

  // 2. Scroll-Driven Portal Hero Choreography (Visual Toolkit Upgrades Signature)
  const portalSection = document.getElementById('portal-section');
  const panelL = document.getElementById('panel-l');
  const panelR = document.getElementById('panel-r');
  const heroImg = document.getElementById('hero-img');
  const heroOverlay = document.getElementById('hero-overlay');
  const portalReveal = document.getElementById('portal-reveal');
  const wordmark = document.getElementById('wordmark');
  const wordL = document.getElementById('word-l');
  const wordR = document.getElementById('word-r');
  const dotL = document.getElementById('dot-left');
  const dotR = document.getElementById('dot-right');
  const scrollCue = document.getElementById('scroll-cue');
  const driftOrb = document.querySelector('.scroll-drift');

  const updatePortal = () => {
    if (!portalSection) return;
    const rect = portalSection.getBoundingClientRect();
    const scrollDistance = -rect.top;
    const sectionHeight = Math.max(portalSection.offsetHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(scrollDistance / sectionHeight, 0), 1);

    // Sliding shutter doors
    if (panelL) panelL.style.transform = `translateX(-${progress * 105}%)`;
    if (panelR) panelR.style.transform = `translateX(${progress * 105}%)`;

    // Backdrop scale & Teal/Amber gradient overlay
    if (heroImg) heroImg.style.transform = `scale(${1.15 - progress * 0.15})`;
    if (heroOverlay) heroOverlay.style.opacity = String(progress * 0.34);

    // Wordmark splits apart, scales up, and fades gently as inner plaque takes focus
    if (wordmark && wordL && wordR) {
      const splitDist = progress * 22;
      const grow = 1 + progress * 0.28;
      const tracking = -0.03 - progress * 0.04;
      const wordOpacity = Math.max(1 - Math.max(progress - 0.45, 0) * 2.2, 0);

      wordmark.style.transform = `translate(-50%, -50%) scale(${grow})`;
      wordmark.style.letterSpacing = `${tracking}em`;
      wordmark.style.opacity = String(wordOpacity);
      wordL.style.transform = `translateX(-${splitDist}%)`;
      wordR.style.transform = `translateX(${splitDist}%)`;
    }

    // Inner Executive Plaque reveal
    if (portalReveal) {
      const plaqueProgress = Math.min(Math.max((progress - 0.28) / 0.45, 0), 1);
      portalReveal.style.opacity = String(plaqueProgress);
      portalReveal.style.transform = `scale(${0.94 + plaqueProgress * 0.06})`;
    }

    // Traveling diagonal accent dots
    if (dotL && dotR) {
      const dotOpacity = progress > 0.08 ? 1 : 0;
      dotL.style.opacity = String(dotOpacity);
      dotR.style.opacity = String(dotOpacity);
      dotL.style.transform = `translate(calc(-50% - ${progress * 38}vw), calc(-50% - ${progress * 38}vh))`;
      dotR.style.transform = `translate(calc(-50% + ${progress * 38}vw), calc(-50% + ${progress * 38}vh))`;
    }

    if (scrollCue) {
      scrollCue.style.opacity = String(Math.max(1 - progress * 2.5, 0));
    }

    // Statement Portrait Orb Parallax Drift
    if (driftOrb) {
      const offset = (window.scrollY || window.pageYOffset) * 0.035;
      driftOrb.style.transform = `translateY(${Math.min(offset, 42)}px)`;
    }
  };

  window.addEventListener('scroll', updatePortal, { passive: true });
  updatePortal();

  // 3. Throwable Card Deck (Pointer Drag + Buttons + Keyboard + Auto-Reshuffle)
  const deck = document.getElementById('deck-container');
  const nextBtn = document.getElementById('deck-next-btn');
  const resetBtn = document.getElementById('deck-reset-btn');
  const barFill = document.getElementById('deck-bar-fill');
  const dotsWrap = document.getElementById('deck-dots');

  if (deck) {
    const cards = Array.from(deck.querySelectorAll('.card-item'));
    const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('span')) : [];
    const total = cards.length;
    let currentCardIndex = total - 1; // Top card in DOM is last element
    let isDragging = false;
    let startX = 0;
    let currentX = 0;

    const syncProgress = () => {
      const activeStep = total - 1 - currentCardIndex; // 0..3
      const clamped = Math.min(Math.max(activeStep, 0), total - 1);
      if (barFill) {
        barFill.style.width = `${((clamped + 1) / total) * 100}%`;
      }
      dots.forEach((d, idx) => d.classList.toggle('is-active', idx === clamped));
    };

    const resetDeck = () => {
      cards.forEach((card) => {
        card.style.display = 'flex';
        card.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.55s ease';
        requestAnimationFrame(() => {
          card.style.opacity = '1';
          card.style.transform = 'translate(var(--base-tx, 0), var(--base-ty, 0)) rotate(var(--base-rot, 0)) scale(var(--base-scale, 1))';
        });
      });
      currentCardIndex = total - 1;
      syncProgress();
    };

    const throwTopCard = (directionSign = 1) => {
      if (currentCardIndex < 0) {
        resetDeck();
        return;
      }
      const card = cards[currentCardIndex];
      card.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.55s ease';
      card.style.transform = `translate(${directionSign * 560}px, -90px) rotate(${directionSign * 38}deg)`;
      card.style.opacity = '0';

      const thrownIdx = currentCardIndex;
      currentCardIndex--;

      if (currentCardIndex < 0) {
        setTimeout(() => {
          resetDeck();
        }, 620);
      } else {
        syncProgress();
        setTimeout(() => {
          if (currentCardIndex < thrownIdx) {
            card.style.display = 'none';
          }
        }, 580);
      }
    };

    deck.addEventListener('pointerdown', (e) => {
      if (currentCardIndex < 0) return;
      isDragging = true;
      startX = e.clientX;
      currentX = 0;
      cards[currentCardIndex].style.transition = 'none';
      try { deck.setPointerCapture(e.pointerId); } catch {}
    });

    deck.addEventListener('pointermove', (e) => {
      if (!isDragging || currentCardIndex < 0) return;
      currentX = e.clientX - startX;
      const rotate = currentX * 0.08;
      cards[currentCardIndex].style.transform = `translateX(${currentX}px) rotate(${rotate}deg)`;
    });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      if (currentCardIndex < 0) return;
      const threshold = deck.offsetWidth * 0.16;
      const card = cards[currentCardIndex];

      if (Math.abs(currentX) > threshold) {
        throwTopCard(currentX >= 0 ? 1 : -1);
      } else {
        card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
        card.style.transform = 'translate(var(--base-tx, 0), var(--base-ty, 0)) rotate(var(--base-rot, 0)) scale(var(--base-scale, 1))';
      }
      currentX = 0;
    };

    deck.addEventListener('pointerup', endDrag);
    deck.addEventListener('pointercancel', endDrag);

    deck.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') throwTopCard(1);
      if (e.key === 'ArrowLeft') throwTopCard(-1);
    });

    if (nextBtn) nextBtn.addEventListener('click', () => throwTopCard(1));
    if (resetBtn) resetBtn.addEventListener('click', resetDeck);
  }

  // 4. Interactive Architecture Roster Rows (Phase I – Phase IV)
  const rosterRows = document.querySelectorAll('.roster-row');
  rosterRows.forEach((row) => {
    const toggleRow = () => {
      const isOpen = row.classList.contains('is-open');
      rosterRows.forEach((r) => {
        r.classList.remove('is-open');
        r.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        row.classList.add('is-open');
        row.setAttribute('aria-expanded', 'true');
      }
    };

    row.addEventListener('click', toggleRow);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleRow();
      }
    });
  });

  // 5. Copy Email Button in Monumental Footer
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyBtn.textContent;
        copyBtn.textContent = 'E-MAIL COPIADO ✓';
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // 6.5 3D Perspective Tilt + Cursor Spotlight on Module Cards
  if (!prefersReduced) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        const rx = ((y / rect.height) - 0.5) * -5;
        const ry = ((x / rect.width) - 0.5) * 5;
        card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  // 7. Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
