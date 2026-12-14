(() => {
  const root = document.documentElement;
  let saved;
  try { saved = localStorage.getItem('portfolio-theme'); } catch (_) {}
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  root.dataset.theme = saved || (prefersDark.matches ? 'dark' : 'light');
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('[data-theme-toggle]');
    const update = () => {
      const dark = root.dataset.theme === 'dark';
      toggle.textContent = dark ? 'Light mode' : 'Dark mode';
      toggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
      toggle.setAttribute('aria-pressed', String(dark));
    };
    toggle.hidden = false; update();
    toggle.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      saved = root.dataset.theme;
      try { localStorage.setItem('portfolio-theme', saved); } catch (_) {}
      update();
    });
    prefersDark.addEventListener('change', e => {
      if (!saved) { root.dataset.theme = e.matches ? 'dark' : 'light'; update(); }
    });
    document.querySelectorAll('[data-video]').forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => {
        const frame = document.createElement('iframe');
        frame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.video}?autoplay=1`;
        frame.title = button.dataset.title;
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        frame.allowFullscreen = true;
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        button.closest('.video-facade').replaceWith(frame);
        frame.focus();
      });
    });
    document.querySelectorAll('video').forEach(video => {
      video.addEventListener('play', () => document.querySelectorAll('video').forEach(other => {
        if (other !== video) other.pause();
      }));
    });
  });
})();
