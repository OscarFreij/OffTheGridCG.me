// Cookie banner: stores the visitor's choice and updates Google Consent Mode.
// Defaults (everything denied) are set earlier by consent-default.js.
(function () {
    const banner = document.querySelector('[data-consent]');

    function removeAnalyticsCookies() {
        const host = location.hostname;
        const domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
        document.cookie.split(';').forEach(function (cookie) {
            const name = cookie.split('=')[0].trim();
            if (!/^_ga(_|$)|^_gid$|^_gat/.test(name)) return;
            domains.forEach(function (domain) {
                document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '');
            });
        });
    }

    function saveConsent(analytics) {
        try {
            localStorage.setItem('otg_consent', JSON.stringify({ analytics: analytics, t: Date.now() }));
        } catch (e) {}
        if (typeof window.gtag === 'function') {
            window.gtag('consent', 'update', { analytics_storage: analytics ? 'granted' : 'denied' });
        }
        // Lets GTM fire tags waiting for consent on this same page view
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'consent_update', analytics_consent: analytics ? 'granted' : 'denied' });
        if (!analytics) removeAnalyticsCookies();
        document.documentElement.classList.add('consent-given');
        if (banner) banner.hidden = true;
    }

    function openConsent() {
        if (!banner) return;
        banner.hidden = false;
        const first = banner.querySelector('button');
        if (first) first.focus();
    }

    if (banner) {
        if (!document.documentElement.classList.contains('consent-given')) banner.hidden = false;
        banner.addEventListener('click', function (e) {
            const button = e.target.closest('[data-consent-choice]');
            if (button) saveConsent(button.getAttribute('data-consent-choice') === 'accept');
        });
    }

    document.querySelectorAll('[data-consent-open]').forEach(function (button) {
        button.addEventListener('click', openConsent);
    });
})();
