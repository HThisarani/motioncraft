import { useEffect, useRef, useState } from 'react';
import heroVideo from '../assets/hero-video.mp4';

const HEADLINE = ['We', 'build', 'software', 'that', 'looks', 'as', 'good', 'as', 'it', 'works.'];

export default function Hero() {
    const video = useRef(null);
    const [videoOk, setVideoOk] = useState(true);

    // play the video only while the hero is on screen (saves CPU and battery)
    useEffect(() => {
        const v = video.current;
        if (!v) return;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) v.play().catch(() => {});
            else v.pause();
        });
        io.observe(v);
        return () => io.disconnect();
    }, [videoOk]);

    return (
        <section id="top" className="hero">
            <div className="hero-fallback" />
            {videoOk && (
                <video ref={video} className="hero-video" src={heroVideo} autoPlay muted loop playsInline preload="metadata" onError={() => setVideoOk(false)} />
            )}

            <div className="container">
                <div className="hero-content">
                    <span className="pill"><i /> Software &amp; motion studio</span>
                    <h1>
                        {HEADLINE.map((w, i) => (
                            <span className="w" key={i} style={{ '--i': i }}>
                                <span className={i >= 4 ? 'grad-text' : ''}>{w}</span>
                            </span>
                        ))}
                    </h1>
                    <p className="lead">
                        Websites, web apps and brand experiences with clean design and smooth motion, built to be fast and easy to use.
                    </p>
                    <div className="hero-cta">
                        <a href="#work" className="btn btn-primary">See our work <span>→</span></a>
                        <a href="#what-we-do" className="btn btn-ghost">Our services</a>
                    </div>
                </div>
            </div>

            <div className="scroll-hint">Scroll<i /></div>
        </section>
    );
}