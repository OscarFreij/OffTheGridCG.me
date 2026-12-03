// Google Consent Mode v2 defaults. Loaded synchronously BEFORE Google Tag Manager,
// so nothing is stored until the visitor accepts in the cookie banner (consent.js).
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
});

try {
    var otgConsent = JSON.parse(localStorage.getItem('otg_consent') || 'null');
    // A choice is remembered for 12 months, then we ask again
    if (otgConsent && Date.now() - otgConsent.t < 31536000000) {
        if (otgConsent.analytics) gtag('consent', 'update', { analytics_storage: 'granted' });
        document.documentElement.classList.add('consent-given');
    }
} catch (e) {}
