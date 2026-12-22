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
    var mq = window.matchMedia('(min-width: 1250px) and (min-height: 750px)');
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
        if (!mq.matches) return;
        var size = parseFloat(getComputedStyle(root).fontSize);
        while (overflowing() && size > MIN) {
            size -= 0.5;
            root.style.fontSize = size + 'px';
        }
        if (overflowing()) {
            root.style.fontSize = '';
            root.classList.add('no-fit');
        }
    }

    var t;
    window.addEventListener('resize', function () {
        clearTimeout(t);
        t = setTimeout(fit, 100);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit();
})();

// ── Project videos: play only while visible, never with reduced motion ──
(function () {
    var videos = document.querySelectorAll('video.proj-media');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
        videos.forEach(function (video) {
            video.removeAttribute('autoplay');
            video.pause();
            video.load(); // back to the poster frame
        });
        return;
    }
    if (!('IntersectionObserver' in window)) return;
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) entry.target.play().catch(function () {});
            else entry.target.pause();
        });
    }, { threshold: 0.2 });
    videos.forEach(function (video) { observer.observe(video); });
})();
