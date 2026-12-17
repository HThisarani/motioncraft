import { useEffect, useRef } from 'react';

/**
 * Adds the class "in" to every ".reveal" element inside the ref'd element
 * once it is on screen. Uses a plain scroll check, so nothing can stay hidden.
 */
export default function useReveal() {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        let pending = el.classList.contains('reveal') ? [el] : [...el.querySelectorAll('.reveal')];
        let raf = 0;

        const check = () => {
            raf = 0;
            const limit = window.innerHeight * 0.92;
            pending = pending.filter((t) => {
                const r = t.getBoundingClientRect();
                if (r.top < limit && r.bottom > 0) {
                    t.classList.add('in');
                    return false;
                }
                return true;
            });
            if (!pending.length) stop();
        };
        const schedule = () => { if (!raf) raf = requestAnimationFrame(check); };
        const stop = () => {
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };

        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        check();
        const t1 = setTimeout(check, 300);
        const t2 = setTimeout(check, 1200);

        return () => { stop(); cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); };
    }, []);

    return ref;
}