// Animations au scroll : apparitions en cascade, header au scroll.
// Appelé à chaque astro:page-load (le DOM de la page est remplacé par ClientRouter).

const mouvementOk = () => matchMedia('(prefers-reduced-motion: no-preference)').matches;

let observer: IntersectionObserver | undefined;

export function initAnimations() {
  observer?.disconnect();
  const anime = mouvementOk();

  const cibles = document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-image]');
  if (!anime || !('IntersectionObserver' in window)) {
    cibles.forEach((el) => el.classList.add('vu'));
  } else {
    observer = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add('vu');
          observer!.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
    );
    cibles.forEach((el) => observer!.observe(el));
  }

  // Header : fond opaque + ombre dès qu'on a quitté le haut de page
  const header = document.querySelector<HTMLElement>('.site-header');
  if (header) {
    const maj = () => header.toggleAttribute('data-scrolled', window.scrollY > 24);
    maj();
    window.onscroll = maj; // une seule écoute, réassignée à chaque page
  }
}
