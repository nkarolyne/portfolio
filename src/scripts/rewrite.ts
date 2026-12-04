// Rewrite (MOTION #9). HTML servido = estado final; aqui só arma blocos FORA da tela e anima 1x a 50% visível.
// Leitor de tela: texto real fica em .sr-only; a cópia animada é aria-hidden (nunca anuncia por caractere).
const root = document.documentElement;
// o minificador do CSS reescreve 300ms em .3s: normaliza para ms
const tok = (n: string) => { const v = getComputedStyle(root).getPropertyValue(n); return parseFloat(v) * (v.trim().endsWith('ms') ? 1 : 1000); };
const blocks = [...document.querySelectorAll<HTMLElement>('[data-rewrite]')];
const el = (cls = '') => Object.assign(document.createElement('span'), { className: cls });

if (matchMedia('(prefers-reduced-motion: no-preference)').matches && blocks.length) {
  const armed = new WeakSet<HTMLElement>();
  let left = blocks.length;
  const done = (b: HTMLElement) => { io.unobserve(b); if (!--left) io.disconnect(); };

  const arm = (b: HTMLElement) => {
    const s = b.querySelector<HTMLElement>('[data-rewrite-before]'), m = b.querySelector<HTMLElement>('[data-rewrite-after]');
    if (!s || !m) return done(b);
    const text = m.textContent!, on = el(), off = el(), live = el('sr-only'), vis = el();
    live.textContent = text; off.textContent = text; vis.setAttribute('aria-hidden', 'true'); vis.append(on, off);
    m.replaceChildren(live, vis); s.setAttribute('data-armed', ''); m.setAttribute('data-typing', '');
    armed.add(b);
    (b as any)._play = (delay: number) => setTimeout(() => {
      s.setAttribute('data-on', '');
      setTimeout(() => {
        const n = text.length, per = Math.min(tok('--dur-type-char'), tok('--dur-type-max') / n), t0 = performance.now();
        const tick = (t: number) => {
          const i = Math.min(n, Math.floor((t - t0) / per) + 1);
          on.textContent = text.slice(0, i); off.textContent = text.slice(i);
          if (i < n) return requestAnimationFrame(tick);
          m.textContent = text; m.removeAttribute('data-typing'); // volta ao HTML original
          s.removeAttribute('data-armed'); s.removeAttribute('data-on');
        };
        requestAnimationFrame(tick);
      }, tok('--dur-strike'));
    }, delay);
  };

  const io = new IntersectionObserver((entries) => {
    let k = 0; // cartões que entram juntos começam 80ms um do outro
    for (const e of entries) {
      const b = e.target as HTMLElement;
      if (!armed.has(b)) { if (e.isIntersecting) done(b); else arm(b); continue; } // já visível ao carregar: fica final
      if (e.intersectionRatio >= 0.5) { done(b); (b as any)._play(k++ * tok('--stagger')); }
    }
  }, { threshold: [0, 0.5] });
  blocks.forEach((b) => io.observe(b));
}
