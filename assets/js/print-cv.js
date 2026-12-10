/**
 * print-cv.js
 * 1. Intro menu: the avatar contact menu is shown for a few seconds
 *    after the page loads, then hides. Hover / keyboard focus still
 *    opens it afterwards (handled in CSS).
 * 2. Download PDF: triggers the browser's print dialog with a custom
 *    file name suggested in the "Save as PDF" output (taken from
 *    <html data-pdf-name>, if set). Bound to the "Download PDF" button.
 */
(function () {
    const INTRO_DURATION_MS = 3000;

    function startIntroMenu() {
        const wrap = document.querySelector('.avatar-wrap');
        if (!wrap) return;
        wrap.classList.add('is-intro');
        window.setTimeout(function () {
            wrap.classList.remove('is-intro');
        }, INTRO_DURATION_MS);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', startIntroMenu);
    } else {
        startIntroMenu();
    }
})();

function downloadPDF() {
    const originalTitle = document.title;
    // Each CV variant can set its own file name via <html data-pdf-name="...">.
    document.title = document.documentElement.getAttribute('data-pdf-name') || 'CV-LyDucHuy-DevOpsEngineer';
    window.print();
    document.title = originalTitle;
}
