import { useState } from 'react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { useData } from '../context/DataContext';

import { useAuth } from '../context/AuthContext';

function DensityBadge({ level }) {
    const colors = { Critical: 'badge-danger', High: 'badge-warning', Moderate: 'badge-info', Low: 'badge-success' };
    return <span className={`badge ${colors[level] || 'badge-neutral'}`}>{level}</span>;
}

const columns = [
    { key: 'zone_id', label: 'Zone ID' },
    { key: 'name', label: 'Name' },
    { key: 'coordinates_polygon', label: 'Coordinates' },
    { key: 'pollution_density_level', label: 'Pollution Level', render: (val) => <DensityBadge level={val} /> },
];

export default function Zones() {
    const { zones: data } = useData();
    const { user } = useAuth();
    const isAdmin = user?.role === 'admin';
    const [modalOpen, setModalOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    return (
        <div className="pt-24 pb-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-serif mb-2">Zones</h1>
                        <p className="text-body">Geographically defined ocean regions with pollution density monitoring.</p>
                    </div>
                    {isAdmin && (
                        <button onClick={() => { setSelected(null); setModalOpen(true); }} className="btn-pill btn-primary btn-sm">
                            + Add Zone
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-heading">{data.length}</div>
                        <div className="text-xs text-body font-medium">Total Zones</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-red-600">{data.filter(z => z.pollution_density_level === 'Critical').length}</div>
                        <div className="text-xs text-body font-medium">Critical</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-amber-600">{data.filter(z => z.pollution_density_level === 'High').length}</div>
                        <div className="text-xs text-body font-medium">High</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-green-600">{data.filter(z => z.pollution_density_level === 'Low' || z.pollution_density_level === 'Moderate').length}</div>
                        <div className="text-xs text-body font-medium">Moderate / Low</div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-border shadow-sm p-1">
                    <DataTable columns={columns} data={data} onRowClick={(row) => { setSelected(row); setModalOpen(true); }} />
                </div>

                <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={selected ? 'Zone Details' : 'Add Zone'}>
                    {selected ? (
                        <div className="space-y-4">
                            {Object.entries(selected).map(([key, value]) => (
                                <div key={key} className="flex justify-between items-center py-2 border-b border-border last:border-b-0">
                                    <span className="text-sm text-body capitalize">{key.replace(/_/g, ' ')}</span>
                                    <span className="text-sm font-medium text-heading">
                                        {key === 'pollution_density_level' ? <DensityBadge level={value} /> : value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Zone ID</label>
                                <input type="text" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="ZN-007" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Name</label>
                                <input type="text" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="South Pacific Current" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Coordinates</label>
                                <input type="text" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="25.0°S, 110.0°W" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Pollution Density Level</label>
                                <select className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
                                    <option>Low</option>
                                    <option>Moderate</option>
                                    <option>High</option>
                                    <option>Critical</option>
                                </select>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="submit" className="btn-pill btn-primary btn-sm">Save Zone</button>
                                <button type="button" onClick={() => setModalOpen(false)} className="btn-pill btn-outline btn-sm">Cancel</button>
                            </div>
                        </form>
                    )}
                </Modal>
            </div>
        </div>
    );
}
