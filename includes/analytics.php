<?php
/**
 * Google Analytics 4 - Kataji Barbershop
 * Konfigurasi tunggal GA4 (tanpa duplikasi gtag.js maupun page_view).
 * Digunakan di halaman publik, login, halaman internal, serta error 404 & 500.
 */

$gaMeasurementId = 'G-EHNDSFX79M';

// Pastikan ID memiliki format GA4 yang benar.
if (preg_match('/^G-[A-Z0-9]+$/', $gaMeasurementId)):
?>
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=<?= htmlspecialchars($gaMeasurementId, ENT_QUOTES, 'UTF-8') ?>"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag() {
        window.dataLayer.push(arguments);
    }

    gtag('js', new Date());
    gtag('config', '<?= htmlspecialchars($gaMeasurementId, ENT_QUOTES, 'UTF-8') ?>', {
        // Hilangkan query string & hash agar parameter sensitif (misal username di URL login) tidak terkirim.
        page_location: window.location.origin + window.location.pathname
    });

    // Helper global non-blocking untuk mengirim event GA4 terstruktur tanpa data pribadi (PII).
    window.katajiTrack = function (eventName, params) {
        if (typeof window.gtag !== 'function') return;
        if (!/^[a-z][a-z0-9_]{0,39}$/.test(String(eventName || ''))) return;

        var cleanParams = {};
        if (params && typeof params === 'object') {
            ['section_name', 'user_role', 'feature_name', 'action_type', 'element_id'].forEach(function (key) {
                var val = params[key];
                if (typeof val === 'string' && val.trim() !== '') {
                    cleanParams[key] = val.trim().slice(0, 64);
                }
            });
        }

        window.gtag('event', eventName, cleanParams);
    };

    // Tracking klik terstruktur berbasis atribut data-ga-* (konsisten di publik & internal).
    document.addEventListener('click', function (event) {
        var target = event.target && event.target.closest ? event.target.closest('[data-ga-event]') : null;
        if (!target) return;

        window.katajiTrack(target.dataset.gaEvent, {
            section_name: target.dataset.gaSection || '',
            user_role: target.dataset.gaRole || '',
            feature_name: target.dataset.gaFeature || '',
            action_type: target.dataset.gaAction || '',
            element_id: target.id || ''
        });
    });
</script>
<?php endif; ?>
