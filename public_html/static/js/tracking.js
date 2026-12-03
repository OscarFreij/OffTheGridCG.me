// Pushes link clicks to the dataLayer as "link_click" for Google Tag Manager.
// Tracked: every link leaving the site, plus every project link (even internal ones).
// Nothing reaches Google Analytics unless the visitor accepted cookies (see consent.js).
(function () {
    window.dataLayer = window.dataLayer || [];

    function linkGroup(link) {
        if (link.closest('.footer-social')) return 'social';
        if (link.closest('.contact-list')) return 'contact';
        if (link.closest('.project-links')) return 'project';
        if (link.closest('.navbar')) return 'navigation';
        return 'content';
    }

    document.addEventListener('click', function (e) {
        const link = e.target.closest('a[href]');
        if (!link) return;

        let url;
        try { url = new URL(link.href, location.href); } catch (err) { return; }
        if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

        const group = linkGroup(link);
        const outbound = url.hostname !== location.hostname;
        if (!outbound && group !== 'project') return;

        const card = group === 'project' ? link.closest('[status]') : null;
        const title = card ? card.querySelector('h3') : null;

        window.dataLayer.push({
            event: 'link_click',
            link_group: group,
            link_text: (link.getAttribute('aria-label') || link.textContent).replace(/\s+/g, ' ').replace(/^→\s*/, '').trim(),
            link_url: url.href,
            link_domain: url.hostname,
            outbound: outbound,
            project_name: title ? title.textContent.trim() : undefined
        });
    });
})();
