import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

function StatusBadge({ status }) {
    const colors = {
        'Completed': 'badge-success',
        'In Progress': 'badge-warning',
        'Scheduled': 'badge-info',
        'Active': 'badge-success',
        'Maintenance': 'badge-warning',
        'Inactive': 'badge-neutral',
    };
    return <span className={`badge ${colors[status] || 'badge-neutral'}`}>{status}</span>;
}

export default function Dashboard() {
    const { collectionUnits, missions, zones, debrisBatches, maintenanceLogs, recyclingFacilities, dashboardStats, loading } = useData();
    const statCards = [
        { label: 'Total Debris Collected', value: `${dashboardStats.totalDebrisCollected.toLocaleString()} kg`, color: 'from-blue-500 to-blue-600', icon: '🌊' },
        { label: 'Active Missions', value: dashboardStats.activeMissions, color: 'from-green-500 to-emerald-600', icon: '🚀' },
        { label: 'Active Units', value: dashboardStats.activeUnits, color: 'from-violet-500 to-purple-600', icon: '🤖' },
        { label: 'Zones Monitored', value: dashboardStats.zonesMonitored, color: 'from-amber-500 to-orange-600', icon: '🗺️' },
        { label: 'Recycling Rate', value: `${dashboardStats.recyclingRate}%`, color: 'from-teal-500 to-cyan-600', icon: '♻️' },
        { label: 'Facilities', value: dashboardStats.totalFacilities, color: 'from-rose-500 to-pink-600', icon: '🏭' },
    ];

    const quickLinks = [
        { label: 'Collection Units', path: '/collection-units', count: collectionUnits.length, desc: 'Manage fleet' },
        { label: 'Missions', path: '/missions', count: missions.length, desc: 'Track operations' },
        { label: 'Zones', path: '/zones', count: zones.length, desc: 'Monitor areas' },
        { label: 'Debris Batches', path: '/debris-batches', count: debrisBatches.length, desc: 'View collections' },
        { label: 'Maintenance', path: '/maintenance', count: maintenanceLogs.length, desc: 'Service logs' },
        { label: 'Recycling', path: '/recycling', count: recyclingFacilities.length, desc: 'Processing centers' },
    ];
    if (loading) return <div className="pt-32 text-center text-body">Loading operations data...</div>;
    return (
        <div className="pt-24 pb-16 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-10">
                    <h1 className="text-3xl md:text-4xl font-serif mb-2">Dashboard</h1>
                    <p className="text-body">Overview of all ocean waste collection operations.</p>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
                    {statCards.map((card) => (
                        <div key={card.label} className="card-hover bg-white rounded-2xl p-5 border border-border shadow-sm">
                            <div className="text-2xl mb-2">{card.icon}</div>
                            <div className="text-2xl font-bold text-heading">{card.value}</div>
                            <div className="text-xs text-body mt-1 font-medium">{card.label}</div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
                    {/* Recent Missions */}
                    <div className="lg:col-span-2 bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                            <h3 className="text-lg font-serif">Recent Missions</h3>
                            <Link to="/missions" className="text-sm text-primary font-medium no-underline hover:underline">View all →</Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Zone</th>
                                        <th>Start</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {missions.slice(0, 4).map((m) => (
                                        <tr key={m.mission_id}>
                                            <td className="font-medium text-heading">{m.mission_id}</td>
                                            <td>{m.zone}</td>
                                            <td>{m.start_time}</td>
                                            <td><StatusBadge status={m.status} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Active Units */}
                    <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                            <h3 className="text-lg font-serif">Fleet Status</h3>
                            <Link to="/collection-units" className="text-sm text-primary font-medium no-underline hover:underline">View all →</Link>
                        </div>
                        <div className="divide-y divide-border">
                            {collectionUnits.slice(0, 5).map((u) => (
                                <div key={u.unit_id} className="px-6 py-3.5 flex items-center justify-between">
                                    <div>
                                        <div className="text-sm font-medium text-heading">{u.model_type}</div>
                                        <div className="text-xs text-body">{u.unit_id}</div>
                                    </div>
                                    <StatusBadge status={u.current_status} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Quick Links + Recent Debris */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Quick Links */}
                    <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
                        <h3 className="text-lg font-serif mb-4">Quick Navigation</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {quickLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className="card-hover rounded-xl border border-border p-4 no-underline hover:border-primary/30 transition-colors"
                                >
                                    <div className="text-xl font-bold text-heading">{link.count}</div>
                                    <div className="text-sm font-medium text-heading mt-0.5">{link.label}</div>
                                    <div className="text-xs text-body">{link.desc}</div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Recent Debris */}
                    <div className="lg:col-span-2 bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                            <h3 className="text-lg font-serif">Recent Debris Batches</h3>
                            <Link to="/debris-batches" className="text-sm text-primary font-medium no-underline hover:underline">View all →</Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Batch ID</th>
                                        <th>Timestamp</th>
                                        <th>Weight</th>
                                        <th>Category</th>
                                        <th>Facility</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {debrisBatches.slice(0, 4).map((d) => (
                                        <tr key={d.batch_id}>
                                            <td className="font-medium text-heading">{d.batch_id}</td>
                                            <td>{d.collection_timestamp}</td>
                                            <td>{d.weight_kg} kg</td>
                                            <td><span className="badge badge-info">{d.plastic_category}</span></td>
                                            <td>{d.facility}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
