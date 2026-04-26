import { useEffect, useRef, useState } from 'react';

function AnimatedCounter({ target, suffix = '' }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const animated = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !animated.current) {
                    animated.current = true;
                    const duration = 2000;
                    const startTime = Date.now();
                    const animate = () => {
                        const elapsed = Date.now() - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setCount(Math.floor(eased * target));
                        if (progress < 1) requestAnimationFrame(animate);
                    };
                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [target]);

    return (
        <span ref={ref}>
            {count.toLocaleString()}{suffix}
        </span>
    );
}

const stats = [
    { label: 'Debris Collected', value: 12847, suffix: ' kg', icon: '🌊' },
    { label: 'Active Missions', value: 3, suffix: '', icon: '🚀' },
    { label: 'Active Units', value: 4, suffix: '', icon: '🤖' },
    { label: 'Zones Monitored', value: 6, suffix: '', icon: '🗺️' },
    { label: 'Recycling Rate', value: 87, suffix: '%', icon: '♻️' },
    { label: 'Facilities', value: 5, suffix: '', icon: '🏭' },
];

export default function StatsSection() {
    return (
        <section className="py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-serif mb-3">Impact at a Glance</h2>
                    <p className="text-body max-w-xl mx-auto">Real-time metrics from our global ocean waste collection network.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {stats.map((stat) => (
                        <div key={stat.label} className="card-hover bg-white rounded-2xl p-5 border border-border text-center shadow-sm">
                            <div className="text-2xl mb-2">{stat.icon}</div>
                            <div className="text-2xl md:text-3xl font-bold text-heading mb-1">
                                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="text-xs text-body font-medium uppercase tracking-wider">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
