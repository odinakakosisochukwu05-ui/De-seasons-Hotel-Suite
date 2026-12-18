(() => {
  const loader = document.querySelector('#site-loader');
  if (loader) {
    const loaderStarted = performance.now();
    let loaderDismissed = false;
    const dismissLoader = () => {
      if (loaderDismissed) return;
      loaderDismissed = true;
      const remaining = Math.max(0, 700 - (performance.now() - loaderStarted));
      window.setTimeout(() => {
        loader.classList.add('is-hidden');
        document.body.classList.remove('is-loading');
        window.setTimeout(() => loader.remove(), 700);
      }, remaining);
    };
    if (document.readyState === 'complete') dismissLoader();
    else window.addEventListener('load', dismissLoader, { once: true });
    window.setTimeout(dismissLoader, 4500);
  }

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuButton?.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !expanded);
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
  }));

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const reviews = [
    { text: 'It’s a beautiful environment with good services and tight security. Everything is standard and perfect.', author: 'BENNY PEDROOZ' },
    { text: 'Nice hotel in Sapele with rooms and a lounge in one location. I enjoyed my stay in a clean space.', author: 'ABRAHAM EKEKE' },
    { text: 'Very good place to be, very private with good services, a nice environment, and welcoming workers.', author: 'OFFICIAL BEA' }
  ];
  const slide = document.querySelector('.quote-slide');
  const dots = [...document.querySelectorAll('.quote-dots button')];
  let currentReview = 0;

  function showReview(index) {
    if (!slide) return;
    currentReview = (index + reviews.length) % reviews.length;
    const review = reviews[currentReview];
    slide.querySelector('blockquote').textContent = review.text;
    slide.querySelector('.quote-author').innerHTML = `${review.author} <span>· GOOGLE REVIEW</span>`;
    slide.classList.remove('quote-slide');
    void slide.offsetWidth;
    slide.classList.add('quote-slide');
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('active', dotIndex === currentReview);
      dot.setAttribute('aria-current', dotIndex === currentReview ? 'true' : 'false');
    });
  }

  document.querySelector('.quote-arrow.prev')?.addEventListener('click', () => showReview(currentReview - 1));
  document.querySelector('.quote-arrow.next')?.addEventListener('click', () => showReview(currentReview + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => showReview(index)));
})();
