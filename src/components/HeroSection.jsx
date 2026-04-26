import { Link } from 'react-router-dom';

export default function HeroSection() {
    return (
        <section className="pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 bg-blue-50 text-primary text-sm font-medium px-4 py-1.5 rounded-full mb-6">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Live ocean monitoring active
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6 text-heading">
                    A comprehensive system for{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
                        ocean waste collection
                    </span>
                </h1>

                <p className="text-lg text-body max-w-2xl mx-auto mb-10 leading-relaxed">
                    Track collection units, manage cleanup missions, categorize debris, and monitor recycling operations —
                    all from one powerful, unified platform.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link to="/dashboard" className="btn-pill btn-primary no-underline">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="7" height="9" rx="1" />
                            <rect x="14" y="3" width="7" height="5" rx="1" />
                            <rect x="14" y="12" width="7" height="9" rx="1" />
                            <rect x="3" y="16" width="7" height="5" rx="1" />
                        </svg>
                        Open Dashboard
                    </Link>
                    <Link to="/missions" className="btn-pill btn-outline no-underline">
                        View Missions →
                    </Link>
                </div>

                {/* Hero visual */}
                <div className="mt-16 relative">
                    <div className="bg-white rounded-2xl shadow-2xl border border-border overflow-hidden">
                        <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-alt">
                            <span className="w-3 h-3 rounded-full bg-red-400" />
                            <span className="w-3 h-3 rounded-full bg-yellow-400" />
                            <span className="w-3 h-3 rounded-full bg-green-400" />
                            <span className="ml-4 text-xs text-body">OceanWaste — Dashboard Overview</span>
                        </div>
                        <div className="p-6 md:p-8">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                {[
                                    { label: 'Active Units', value: '4', color: 'bg-blue-50 text-blue-700' },
                                    { label: 'Missions Today', value: '2', color: 'bg-green-50 text-green-700' },
                                    { label: 'Debris (kg)', value: '301.8', color: 'bg-amber-50 text-amber-700' },
                                    { label: 'Zones', value: '6', color: 'bg-purple-50 text-purple-700' },
                                ].map((item) => (
                                    <div key={item.label} className={`rounded-xl p-4 ${item.color}`}>
                                        <div className="text-2xl font-bold">{item.value}</div>
                                        <div className="text-xs font-medium mt-1 opacity-80">{item.label}</div>
                                    </div>
                                ))}
                            </div>
                            {/* Mini table preview */}
                            <div className="rounded-lg border border-border overflow-hidden">
                                <div className="bg-surface-alt px-4 py-2 text-xs font-semibold text-body uppercase tracking-wider border-b border-border">
                                    Recent Missions
                                </div>
                                {[
                                    { id: 'MSN-001', zone: 'Pacific Gyre North', status: 'Completed', statusColor: 'badge-success' },
                                    { id: 'MSN-003', zone: 'Atlantic Current Zone', status: 'In Progress', statusColor: 'badge-warning' },
                                    { id: 'MSN-004', zone: 'Mediterranean Belt', status: 'Scheduled', statusColor: 'badge-info' },
                                ].map((m) => (
                                    <div key={m.id} className="flex items-center justify-between px-4 py-3 border-b border-border last:border-b-0 text-sm">
                                        <span className="font-medium text-heading">{m.id}</span>
                                        <span className="text-body hidden sm:block">{m.zone}</span>
                                        <span className={`badge ${m.statusColor}`}>{m.status}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Decorative blurs */}
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-300/20 rounded-full blur-3xl -z-10" />
                    <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-cyan-300/20 rounded-full blur-3xl -z-10" />
                </div>
            </div>
        </section>
    );
}
