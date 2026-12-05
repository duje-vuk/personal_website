// ── Dark / Light theme toggle ──
(function () {
    var toggle = document.querySelector('.theme-toggle');
    var stored = null;
    try { stored = localStorage.getItem('theme'); } catch (e) {}
    if (stored) document.documentElement.setAttribute('data-theme', stored);
    if (!toggle) return;

    toggle.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme');
        var next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
    });
})();

// ── Desktop: shrink type until the page fits one screen ──
(function () {
    var mq = window.matchMedia('(min-width: 1000px) and (min-height: 600px)');
    var root = document.documentElement;
    var cols = document.querySelector('.columns');
    if (!cols) return;
    var MIN = 12;

    function overflowing() {
        return cols.scrollHeight > cols.clientHeight + 1 ||
               cols.scrollWidth > cols.clientWidth + 1;
    }

    function fit() {
        root.style.fontSize = '';
        root.classList.remove('no-fit');
        var leftCol = document.querySelector('.col-left');
        if (leftCol) leftCol.style.removeProperty('--s');
        if (!mq.matches) return;
        var size = parseFloat(getComputedStyle(root).fontSize);
        while (overflowing() && size > MIN) {
            size -= 0.5;
            root.style.fontSize = size + 'px';
        }
        if (overflowing()) {
            root.style.fontSize = '';
            root.classList.add('no-fit');
            return;
        }
        fillLeft();
    }

    // Spread the left column's spacing (not its text size) until it fills its height
    function fillLeft() {
        var left = document.querySelector('.col-left');
        if (!left) return;
        var lo = 0, hi = 6;
        for (var i = 0; i < 14; i++) {
            var mid = (lo + hi) / 2;
            left.style.setProperty('--s', mid);
            if (left.scrollHeight > left.clientHeight + 1) hi = mid; else lo = mid;
        }
        left.style.setProperty('--s', lo);
    }

    var t;
    window.addEventListener('resize', function () {
        clearTimeout(t);
        t = setTimeout(fit, 100);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit();
})();
