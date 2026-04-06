(() => {
    'use strict';

    function decodeMaybe(value) {
        try {
            return decodeURIComponent(value);
        } catch {
            return value;
        }
    }

    function extractDirectImageUrl(node) {
        if (!node) return null;

        const anchor = node.closest('a');
        if (!anchor) return null;

        const candidates = [
            anchor.getAttribute('data-modal-content-popup-url'),
            anchor.getAttribute('href'),
            anchor.dataset?.modalContentPopupUrl
        ].filter(Boolean);

        for (const candidate of candidates) {
            try {
                const url = new URL(candidate, location.origin);

                const imageUrl = url.searchParams.get('imageurl');
                if (imageUrl) return decodeMaybe(imageUrl);

                if (/steamusercontent\.com|akamaihd\.net/i.test(url.href)) {
                    return url.href;
                }
            } catch {
                // ignore broken candidate
            }
        }

        return null;
    }

    function shouldHandleImageClick(img) {
        if (!img) return false;

        const src = img.getAttribute('src') || '';
        const parentLink = img.closest('a');
        if (!parentLink) return false;

        return (
            /steamusercontent\.com|akamaihd\.net/i.test(src) ||
            parentLink.hasAttribute('data-modal-content-popup-url') ||
            /displayimageformodaldialog/i.test(parentLink.getAttribute('href') || '')
        );
    }

    document.addEventListener('click', (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;

        const img = target.closest('img');
        if (!img || !shouldHandleImageClick(img)) return;

        const directUrl = extractDirectImageUrl(img);
        if (!directUrl) return;

        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        window.open(directUrl, '_blank', 'noopener');
    }, true);

    console.log('[Steam Image Modal Fix Overlay] loaded on', location.href);
})();