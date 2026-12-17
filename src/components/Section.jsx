import useReveal from '../hooks/useReveal.js';

export default function Section({ id, eyebrow, title, sub, className = '', children }) {
    const ref = useReveal();

    return (
        <section id={id} ref={ref} className={'section ' + className}>
            <div className="container">
                {eyebrow && <span className="eyebrow reveal">{eyebrow}</span>}
                {title && <h2 className="reveal" style={{ '--d': '80ms' }}>{title}</h2>}
                {sub && <p className="sub reveal" style={{ '--d': '160ms' }}>{sub}</p>}
                {children}
            </div>
        </section>
    );
}