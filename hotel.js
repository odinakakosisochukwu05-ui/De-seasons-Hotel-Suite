(() => {
    'use strict';

    const loader = document.getElementById('site-loader');

    // Hide the loader after the page finishes loading, with a safety timeout
    // so a slow third-party resource cannot trap visitors behind the overlay.
    if (loader) {
        const loaderStarted = performance.now();
        let loaderDismissed = false;

        const dismissLoader = () => {
            if (loaderDismissed) return;
            loaderDismissed = true;

            const minimumVisibleTime = 650;
            const elapsed = performance.now() - loaderStarted;
            const remaining = Math.max(0, minimumVisibleTime - elapsed);

            window.setTimeout(() => {
                loader.classList.add('is-hidden');
                document.body.classList.remove('is-loading');

                window.setTimeout(() => {
                    loader.remove();
                }, 700);
            }, remaining);
        };

        if (document.readyState === 'complete') {
            dismissLoader();
        } else {
            window.addEventListener('load', dismissLoader, { once: true });
        }

        window.setTimeout(dismissLoader, 4500);
    }

    // Accessible mobile navigation.
    const menuButton = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');

    if (menuButton && nav) {
        const closeMenu = () => {
            menuButton.setAttribute('aria-expanded', 'false');
            menuButton.setAttribute('aria-label', 'Open navigation');
            nav.classList.remove('open');
        };

        menuButton.addEventListener('click', () => {
            const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
            menuButton.setAttribute('aria-expanded', String(!isExpanded));
            menuButton.setAttribute('aria-label', isExpanded ? 'Open navigation' : 'Close navigation');
            nav.classList.toggle('open', !isExpanded);
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') closeMenu();
        });

        document.addEventListener('click', event => {
            if (
                nav.classList.contains('open') &&
                !nav.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                closeMenu();
            }
        });
    }

    // Current year in the footer.
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    // Reveal-on-scroll effects, with a fallback for older browsers.
    const revealItems = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -30px 0px'
        });

        revealItems.forEach(item => revealObserver.observe(item));
    } else {
        revealItems.forEach(item => item.classList.add('is-visible'));
    }
})();
