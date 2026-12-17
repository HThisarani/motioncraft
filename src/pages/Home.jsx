import { useRef } from 'react';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Section from '../components/Section.jsx';
import useReveal from '../hooks/useReveal.js';

const Icon = ({ children }) => (
    <div className="ico">
        <svg viewBox="0 0 24 24" aria-hidden="true">{children}</svg>
    </div>
);

const ICONS = {
    code: <><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></>,
    layout: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M3 9h18M9 21V9" /></>,
    zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
    gem: <><path d="M6 3h12l4 6-10 12L2 9z" /><path d="M2 9h20" /></>,
    rocket: <><path d="M12 2c3 2 5 6 5 10l-5 5-5-5c0-4 2-8 5-10z" /><circle cx="12" cy="10" r="1.6" /></>,
    users: <><circle cx="9" cy="8" r="3.5" /><path d="M2 21c0-4 3-6 7-6s7 2 7 6" /><path d="M17 4.5a3.5 3.5 0 010 7M22 21c0-3-2-5-5-5.7" /></>,
    target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>,
};

const STACK = ['React', 'Laravel', 'Node.js', 'TypeScript', 'MySQL', 'Tailwind CSS'];

const SERVICES = [
    { icon: 'code', title: 'Web development', text: 'Fast, reliable websites and web apps, from a simple landing page to a full booking or management system.', tags: ['Websites', 'Web apps', 'Dashboards'], wide: true, mock: true },
    { icon: 'layout', title: 'UI/UX design', text: 'Clear, intuitive interfaces that people enjoy using.', tags: ['Layouts', 'Prototypes'] },
    { icon: 'zap', title: 'Motion & animation', text: 'Smooth transitions and details that make a product feel alive.', tags: ['Animation', 'Interaction'] },
    { icon: 'gem', title: 'Brand identity', text: 'Colours, type and style that work together and tell one clear story across every screen.', tags: ['Logos', 'Style guide', 'Assets'], wide: true },
];

const WORK = [
    { cls: 't1', title: 'E-Commerce Platform', text: 'A modern shopping experience with product previews and a simple checkout flow.', tags: ['Shopping', 'Checkout'] },
    { cls: 't2', title: 'Social Media App', text: 'Real-time messaging with smooth transitions and easy navigation.', tags: ['Mobile', 'Messaging'] },
    { cls: 't3', title: 'Gaming Dashboard', text: 'Interactive stats with live updates and leaderboards.', tags: ['Stats', 'Live data'] },
];

const WHY = [
    { num: '01', title: 'Fast & efficient', text: 'Quality work delivered on time, with performance in mind from the first line.' },
    { num: '02', title: 'Collaborative', text: 'Your vision leads. Clear communication from the first idea to launch.' },
    { num: '03', title: 'Detail focused', text: 'Spacing, type and motion are tuned until the whole product feels right.' },
];

/** Card with a soft light that follows the mouse. */
function Spot({ className = '', children }) {
    const ref = useRef(null);
    const move = (e) => {
        const r = ref.current.getBoundingClientRect();
        ref.current.style.setProperty('--mx', e.clientX - r.left + 'px');
        ref.current.style.setProperty('--my', e.clientY - r.top + 'px');
    };
    return <div ref={ref} onMouseMove={move} className={'spot ' + className}>{children}</div>;
}

const Tags = ({ list }) => <div className="tags">{list.map((t) => <span key={t}>{t}</span>)}</div>;

const FOOTER = {
    Services: ['Web development', 'UI/UX design', 'Motion', 'Branding'],
    Company: ['What we do', 'Work', 'Why us', 'Contact'],
};

export default function Home() {
    const stackRef = useReveal();

    return (
        <>
            <Navbar />
            <main>
                <Hero />

                <div className="stack" ref={stackRef}>
                    <div className="container reveal">
                        <small>Our toolkit</small>
                        {STACK.map((s) => <span key={s}>{s}</span>)}
                    </div>
                </div>

                <Section
                    id="what-we-do"
                    eyebrow="// What we do"
                    title={<>Everything you need to launch a <span className="grad-text">great product</span></>}
                    sub="Design, motion and development working together in one place."
                >
                    <div className="bento">
                        {SERVICES.map((s, i) => (
                            <div key={s.title} className={'reveal' + (s.wide ? ' span-2' : '')} style={{ '--d': i * 90 + 'ms' }}>
                                <Spot>
                                    <Icon>{ICONS[s.icon]}</Icon>
                                    <h3>{s.title}</h3>
                                    <p>{s.text}</p>
                                    {s.mock && (
                                        <div className="mock" aria-hidden="true">
                                            <div className="mock-bar"><i /><i /><i /></div>
                                            <div className="mock-body"><b /><b /><b /></div>
                                        </div>
                                    )}
                                    <Tags list={s.tags} />
                                </Spot>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section
                    id="work"
                    eyebrow="// Our work"
                    title={<>Projects that <span className="grad-text">show the craft</span></>}
                    sub="A few concepts that show our style, motion and attention to detail."
                >
                    <div className="work-grid">
                        {WORK.map((w, i) => (
                            <div key={w.title} className="reveal" style={{ '--d': i * 100 + 'ms' }}>
                                <Spot className="work">
                                    <div className={'thumb ' + w.cls} />
                                    <div className="work-body">
                                        <span className="badge">Concept</span>
                                        <h3>{w.title}</h3>
                                        <p>{w.text}</p>
                                        <Tags list={w.tags} />
                                    </div>
                                </Spot>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section
                    id="why-us"
                    eyebrow="// Why choose us"
                    title={<>Not just websites. <span className="grad-text">A story</span> for your brand.</>}
                    sub="We care about how a product looks, moves and feels."
                >
                    <div className="why reveal">
                        {WHY.map((w) => (
                            <div key={w.num} className="why-item">
                                <span className="num">{w.num}</span>
                                <h3>{w.title}</h3>
                                <p>{w.text}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section id="contact">
                    <div className="cta-box reveal">
                        <span className="eyebrow">// Let’s build together</span>
                        <h2>Ready to create <span className="grad-text">something great?</span></h2>
                        <p className="sub">Tell us about your idea and we'll help you bring it to life.</p>
                        <a className="btn btn-primary" href="mailto:hello@example.com">Start a project →</a>
                    </div>
                </Section>
            </main>

            <footer className="footer">
                <div className="container">
                    <div className="footer-grid">
                        <div>
                            <a href="#top" className="logo"><span className="logo-dot" />MotionCraft</a>
                            <p style={{ marginTop: 14, maxWidth: 280 }}>Software and motion studio building clean, fast and beautiful digital products.</p>
                        </div>
                        {Object.entries(FOOTER).map(([title, links]) => (
                            <div key={title}>
                                <h4>{title}</h4>
                                <ul>{links.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul>
                            </div>
                        ))}
                        <div>
                            <h4>Connect</h4>
                            <ul><li><a href="https://github.com/HThisarani/motioncraft" target="_blank" rel="noreferrer">GitHub ↗</a></li></ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <span>© {new Date().getFullYear()} MotionCraft by HThisarani. All rights reserved.</span>
                        <span>Made with care</span>
                    </div>
                </div>
            </footer>
        </>
    );
}