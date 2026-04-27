import { useState } from 'react';
import HeroSection from '../components/HeroSection';
import FeatureCard from '../components/FeatureCard';
import StatsSection from '../components/StatsSection';
import Modal from '../components/Modal';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

export default function Home() {
    const { collectionUnits, missions, zones, debrisBatches, plasticCategories, maintenanceLogs, recyclingFacilities, reportWaste } = useData();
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



    const { user } = useAuth();
    const [modalOpen, setModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [weight, setWeight] = useState('');
    const [gps, setGps] = useState('');
    const [category, setCategory] = useState(plasticCategories[0]?.category_code || '');
    const [facility, setFacility] = useState('Pending Assignment');

    const handleSubmitReport = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const batchData = {
            batch_id: `DB-${Date.now().toString().slice(-4)}`,
            collection_timestamp: new Date().toISOString(),
            weight_kg: Number(weight),
            gps_coordinates: gps,
            plastic_category: category,
            facility: facility
        };

        const res = await reportWaste(batchData);
        if (res.success) {
            setModalOpen(false);
            setWeight('');
            setGps('');
            alert("Report submitted successfully! Waiting for admin approval.");
        } else {
            alert(res.message);
        }
        setIsSubmitting(false);
    };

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
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a href="/dashboard" className="btn-pill btn-primary no-underline">
                                Open Dashboard →
                            </a>
                            {user ? (
                                <button onClick={() => setModalOpen(true)} className="btn-pill btn-outline bg-white no-underline">
                                    Report Waste
                                </button>
                            ) : (
                                <a href="/login" className="btn-pill btn-outline bg-white no-underline">
                                    Login to Report Waste
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Report Debris Batch">
                <form className="space-y-4" onSubmit={handleSubmitReport}>
                    <div>
                        <label className="block text-sm font-medium text-heading mb-1 text-left">Weight (kg)</label>
                        <input type="number" step="0.1" required value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="45.0" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-heading mb-1 text-left">GPS Coordinates</label>
                        <input type="text" required value={gps} onChange={(e) => setGps(e.target.value)} className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="35.0°N, 140.0°W" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-heading mb-1 text-left">Plastic Category</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
                            {plasticCategories.map((c) => <option key={c.category_code} value={c.category_code}>{c.category_code} — {c.name}</option>)}
                        </select>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button type="submit" disabled={isSubmitting} className="btn-pill btn-primary btn-sm">{isSubmitting ? 'Submitting...' : 'Submit Report'}</button>
                        <button type="button" onClick={() => setModalOpen(false)} className="btn-pill btn-outline btn-sm">Cancel</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
