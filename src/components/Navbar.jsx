import { useEffect, useRef, useState } from 'react';

const LINKS = [
    { id: 'what-we-do', label: 'What we do' },
    { id: 'work', label: 'Work' },
    { id: 'why-us', label: 'Why us' },
    { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('');
    const bar = useRef(null);

    // blurred bar + scroll progress line (requestAnimationFrame keeps it smooth)
    useEffect(() => {
        let raf = 0;
        const update = () => {
            raf = 0;
            const y = window.scrollY;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setScrolled(y > 40);
            if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
    }, []);

    // highlight the link of the section you are looking at
    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-45% 0px -50% 0px' }
        );
        LINKS.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
    }, [open]);

    return (
        <>
            <div className="progress" ref={bar} />
            <header className={'nav' + (scrolled ? ' scrolled' : '')}>
                <div className="container nav-inner">
                    <a href="#top" className="logo"><span className="logo-dot" />MotionCraft</a>

                    <nav>
                        <ul className={'nav-links' + (open ? ' open' : '')}>
                            {LINKS.map((l) => (
                                <li key={l.id}>
                                    <a href={'#' + l.id} className={active === l.id ? 'active' : ''} onClick={() => setOpen(false)}>
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a href="#contact" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>Let’s talk</a>
                            </li>
                        </ul>
                    </nav>

                    <button className={'burger' + (open ? ' open' : '')} onClick={() => setOpen(!open)} aria-label="Menu">
                        <span /><span /><span />
                    </button>
                </div>
            </header>
        </>
    );
}