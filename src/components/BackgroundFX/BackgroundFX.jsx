import { useEffect } from 'react';

/**
 * BackgroundFX
 * ─────────────
 * Device-aware green light reflection + ripple system.
 *
 * DESKTOP (pointer:fine)
 *   • Cursor spotlight follows mouse with lerp; glows while cursor is on page.
 *   • Click → ripple at cursor.
 *   • Wheel/trackpad scrolling does not create a ripple or a new glow.
 *
 * MOBILE (touch / pointer:coarse)
 *   • Touch start → one ripple + glow at the touch point; the glow fades
 *     ~700ms after the touch ends.
 *
 * All effects disabled under prefers-reduced-motion: reduce.
 * The overlay is pointer-events:none — never blocks interaction.
 */
const BackgroundFX = () => {
  useEffect(() => {
    // Guard: reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const isDesktop = window.matchMedia('(pointer: fine)').matches;

    /* ── Overlay ──────────────────────────────────────────────── */
    const overlay = document.createElement('div');
    overlay.setAttribute('aria-hidden', 'true');
    Object.assign(overlay.style, {
      position: 'fixed',
      inset: '0',
      zIndex: '0',
      pointerEvents: 'none',
      mixBlendMode: 'screen',
      opacity: '0',
      transition: 'opacity 0.5s ease',
      background:
        'radial-gradient(420px circle at var(--gx, 50%) var(--gy, 50%), oklch(0.78 0.17 145 / 0.075), transparent 72%)',
    });
    document.body.appendChild(overlay);

    /* ── State ────────────────────────────────────────────────── */
    let rawX = window.innerWidth / 2;
    let rawY = window.innerHeight / 2;
    let curX = rawX;
    let curY = rawY;
    let rafId = null;
    let touchGlowTimer = null;
    let glowing = false;

    /* ── Helpers ─────────────────────────────────────────────── */
    const setPos = (x, y) => {
      overlay.style.setProperty('--gx', `${x}px`);
      overlay.style.setProperty('--gy', `${y}px`);
    };

    const showGlow = () => {
      if (!glowing) {
        overlay.style.opacity = '1';
        glowing = true;
      }
    };

    const hideGlow = () => {
      overlay.style.opacity = '0';
      glowing = false;
    };

    const spawnRipple = (x, y) => {
      const r = document.createElement('div');
      Object.assign(r.style, {
        position: 'fixed',
        left: `${x}px`,
        top: `${y}px`,
        width: '12px',
        height: '12px',
        marginLeft: '-6px',
        marginTop: '-6px',
        borderRadius: '50%',
        background: 'oklch(0.78 0.17 145 / 0.22)',
        pointerEvents: 'none',
        zIndex: '1',
        transform: 'scale(1)',
        opacity: '1',
        transition: 'transform 0.7s cubic-bezier(0.22,1,0.36,1), opacity 0.7s ease',
        mixBlendMode: 'screen',
      });
      document.body.appendChild(r);
      requestAnimationFrame(() => {
        r.style.transform = 'scale(46)';
        r.style.opacity = '0';
      });
      setTimeout(() => r.remove(), 720);
    };

    /* ── Desktop: lerp cursor loop ───────────────────────────── */
    const lerp = (a, b, t) => a + (b - a) * t;

    const tick = () => {
      curX = lerp(curX, rawX, 0.18);
      curY = lerp(curY, rawY, 0.18);
      setPos(curX, curY);
      rafId = requestAnimationFrame(tick);
    };

    /* ── Pointer move (mouse only — shows & tracks glow) ────── */
    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      rawX = e.clientX;
      rawY = e.clientY;
      showGlow();
    };

    /* Hide glow when cursor leaves the viewport (desktop) */
    const onPointerLeave = () => {
      if (isDesktop) hideGlow();
    };

    /* ── Click / tap ripple ──────────────────────────────────── */
    const onPointerDown = (e) => {
      rawX = e.clientX;
      rawY = e.clientY;
      spawnRipple(e.clientX, e.clientY);
    };

    /* ── Touch tracking for touch-scroll effects ─────────────── */
    const onTouchStart = (e) => {
      if (e.touches[0]) {
        rawX = e.touches[0].clientX;
        rawY = e.touches[0].clientY;
        clearTimeout(touchGlowTimer);
        setPos(rawX, rawY);
        showGlow();
      }
    };

    const onTouchMove = (e) => {
      if (e.touches[0]) {
        rawX = e.touches[0].clientX;
        rawY = e.touches[0].clientY;
        setPos(rawX, rawY);
        showGlow();
      }
    };

    const onTouchEnd = () => {
      clearTimeout(touchGlowTimer);
      touchGlowTimer = setTimeout(hideGlow, 700);
    };

    /* ── Start ───────────────────────────────────────────────── */
    if (isDesktop) {
      rafId = requestAnimationFrame(tick);
    }

    document.addEventListener('pointermove',  onPointerMove,  { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('pointerdown',  onPointerDown,  { passive: true });
    document.addEventListener('touchstart',   onTouchStart,   { passive: true });
    document.addEventListener('touchmove',    onTouchMove,    { passive: true });
    document.addEventListener('touchend',     onTouchEnd,     { passive: true });
    document.addEventListener('touchcancel',  onTouchEnd,     { passive: true });

    /* ── Cleanup ─────────────────────────────────────────────── */
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(touchGlowTimer);
      document.removeEventListener('pointermove',  onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('pointerdown',  onPointerDown);
      document.removeEventListener('touchstart',   onTouchStart);
      document.removeEventListener('touchmove',    onTouchMove);
      document.removeEventListener('touchend',     onTouchEnd);
      document.removeEventListener('touchcancel',  onTouchEnd);
      overlay.remove();
    };
  }, []);

  return null;
};

export default BackgroundFX;
