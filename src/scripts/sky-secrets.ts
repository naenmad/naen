const WORD = 'night';
const SHOWER = 'is-meteor-shower';
const CONSTELLATION = 'is-looking-up';

// Three wishes reveal the hidden constellation. So does typing the word "night".
export const initSkySecrets = () => {
  const scene = document.querySelector<HTMLElement>('.cosmic-scene');
  if (!scene) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let buffer = '';
  let bufferTimer = 0;
  let showerTimer = 0;

  const trigger = () => {
    if (reduced.matches) {
      document.body.classList.add(CONSTELLATION);
      return;
    }

    window.clearTimeout(showerTimer);
    scene.classList.remove(SHOWER);
    void scene.offsetWidth;
    scene.classList.add(SHOWER);
    showerTimer = window.setTimeout(() => scene.classList.remove(SHOWER), 4200);
  };

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key.length !== 1) return;

    const target = event.target instanceof HTMLElement ? event.target : null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
      return;
    }

    buffer = (buffer + event.key.toLowerCase()).slice(-WORD.length);
    window.clearTimeout(bufferTimer);
    bufferTimer = window.setTimeout(() => {
      buffer = '';
    }, 1600);

    if (buffer !== WORD) return;
    buffer = '';
    window.clearTimeout(bufferTimer);
    trigger();
  });
};
