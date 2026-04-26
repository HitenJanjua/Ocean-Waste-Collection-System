import HeroSection from '../components/HeroSection';
import FeatureCard from '../components/FeatureCard';
import StatsSection from '../components/StatsSection';
import { useData } from '../context/DataContext';

export default function Home() {
    const { collectionUnits, missions, zones, debrisBatches, plasticCategories, maintenanceLogs, recyclingFacilities } = useData();
    const features = [
    {
        title: 'Collection Units',
        description: 'Autonomous drones and vessels deployed across the world\'s oceans to collect floating debris.',
        count: collectionUnits.length,
        link: '/collection-units',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
            </svg>
        ),
    },
    {
        title: 'Missions',
        description: 'Scheduled and tracked cleanup operations targeting specific ocean zones and debris types.',
        count: missions.length,
        link: '/missions',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
        ),
    },
    {
        title: 'Zones',
        description: 'Geographically defined regions with monitored pollution density levels and coordinates.',
        count: zones.length,
        link: '/zones',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
        ),
    },
    {
        title: 'Debris Batches',
        description: 'Collected waste batches with GPS tracking, weight measurements, and plastic categorization.',
        count: debrisBatches.length,
        link: '/debris-batches',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            </svg>
        ),
    },
    {
        title: 'Plastic Categories',
        description: 'Classification system for different plastic types with degradation timelines and descriptions.',
        count: plasticCategories.length,
        link: '/debris-batches',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" y1="22" x2="4" y2="15" />
            </svg>
        ),
    },
    {
        title: 'Maintenance Logs',
        description: 'Service records and issue tracking for all collection units to ensure fleet reliability.',
        count: maintenanceLogs.length,
        link: '/maintenance',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
        ),
    },
    {
        title: 'Recycling Facilities',
        description: 'Partner recycling centers processing collected ocean waste through various methods.',
        count: recyclingFacilities.length,
        link: '/recycling',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
            </svg>
        ),
    },
];



    return (
        <div>
            <HeroSection />

            {/* Features Grid */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-serif mb-3">Everything you need to manage ocean cleanup</h2>
                        <p className="text-body max-w-2xl mx-auto">Seven integrated modules covering the entire lifecycle — from deployment to recycling.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {features.map((f) => (
                            <FeatureCard key={f.title} {...f} />
                        ))}
                    </div>
                </div>
            </section>

            <StatsSection />

            {/* CTA */}
            <section className="py-20 px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-10 md:p-14 border border-blue-100">
                        <h2 className="text-3xl md:text-4xl font-serif mb-4">Ready to explore the data?</h2>
                        <p className="text-body mb-8 max-w-xl mx-auto">Head to the dashboard to view real-time metrics, manage missions, and track debris collection progress.</p>
                        <a href="/dashboard" className="btn-pill btn-primary no-underline">
                            Open Dashboard →
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
