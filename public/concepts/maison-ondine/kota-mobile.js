// Kota Studio : flèches précédent / suivant sur téléphone.
// Elles rejouent les touches ← et → déjà gérées par la page.
(() => {
  const add = () => {
    const nav = document.createElement('nav');
    nav.className = 'ko-nav';
    nav.setAttribute('aria-label', 'Parcourir les soins');
    for (const [key, sign, label] of [['ArrowLeft', '←', 'Soin précédent'], ['ArrowRight', '→', 'Soin suivant']]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = sign;
      b.setAttribute('aria-label', label);
      b.addEventListener('click', () => window.dispatchEvent(new KeyboardEvent('keydown', { key })));
      nav.append(b);
    }
    document.body.append(nav);
  };
  if (document.readyState === 'complete') setTimeout(add, 600);
  else window.addEventListener('load', () => setTimeout(add, 600));
})();
