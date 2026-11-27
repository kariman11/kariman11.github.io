// Nav background on scroll
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
}));

// Reveal on scroll
const items = document.querySelectorAll('.pillar, .team, .work, .tool, .timeline > li, .skill-group');
items.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('in');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });
    items.forEach(el => io.observe(el));
} else {
    items.forEach(el => el.classList.add('in'));
}

// Contact floating menu
const fab = document.getElementById('contactFab');
const fabMain = document.getElementById('fabMain');
if (fab && fabMain) {
    const setOpen = open => {
        fab.classList.toggle('open', open);
        fabMain.setAttribute('aria-expanded', String(open));
        fabMain.setAttribute('aria-label', open ? 'Close contact options' : 'Contact me');
    };
    fabMain.addEventListener('click', e => { e.stopPropagation(); setOpen(!fab.classList.contains('open')); });
    fab.querySelectorAll('.fab-option').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('click', e => { if (!fab.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
}
