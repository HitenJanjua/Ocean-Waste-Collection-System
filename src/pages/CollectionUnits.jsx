import { useState } from 'react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { useData } from '../context/DataContext';

import { useAuth } from '../context/AuthContext';

function StatusBadge({ status }) {
    const colors = { Active: 'badge-success', Maintenance: 'badge-warning', Inactive: 'badge-neutral' };
    return <span className={`badge ${colors[status] || 'badge-neutral'}`}>{status}</span>;
}

const columns = [
    { key: 'unit_id', label: 'Unit ID' },
    { key: 'model_type', label: 'Model Type' },
    { key: 'current_status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
    { key: 'storage_capacity', label: 'Capacity (kg)', render: (val) => `${val} kg` },
    { key: 'deployment_date', label: 'Deployed' },
];

export default function CollectionUnits() {
    const { collectionUnits: data } = useData();
    const { user } = useAuth();
    const isAdmin = user?.role === 'admin';
    const [modalOpen, setModalOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    return (
        <div className="pt-24 pb-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-serif mb-2">Collection Units</h1>
                        <p className="text-body">Autonomous drones and vessels deployed across the world's oceans.</p>
                    </div>
                    {isAdmin && (
                        <button onClick={() => { setSelected(null); setModalOpen(true); }} className="btn-pill btn-primary btn-sm">
                            + Add Unit
                        </button>
                    )}
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-heading">{data.length}</div>
                        <div className="text-xs text-body font-medium">Total Units</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-green-600">{data.filter(u => u.current_status === 'Active').length}</div>
                        <div className="text-xs text-body font-medium">Active</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-amber-600">{data.filter(u => u.current_status === 'Maintenance').length}</div>
                        <div className="text-xs text-body font-medium">Maintenance</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-gray-500">{data.filter(u => u.current_status === 'Inactive').length}</div>
                        <div className="text-xs text-body font-medium">Inactive</div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-border shadow-sm p-1">
                    <DataTable
                        columns={columns}
                        data={data}
                        onRowClick={(row) => { setSelected(row); setModalOpen(true); }}
                    />
                </div>

                <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={selected ? 'Unit Details' : 'Add Collection Unit'}>
                    {selected ? (
                        <div className="space-y-4">
                            {Object.entries(selected).map(([key, value]) => (
                                <div key={key} className="flex justify-between items-center py-2 border-b border-border last:border-b-0">
                                    <span className="text-sm text-body capitalize">{key.replace(/_/g, ' ')}</span>
                                    <span className="text-sm font-medium text-heading">
                                        {key === 'current_status' ? <StatusBadge status={value} /> : value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Unit ID</label>
                                <input type="text" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="CU-007" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Model Type</label>
                                <input type="text" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="AquaDrone X3" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Status</label>
                                <select className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
                                    <option>Active</option>
                                    <option>Maintenance</option>
                                    <option>Inactive</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Storage Capacity (kg)</label>
                                <input type="number" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="200" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Deployment Date</label>
                                <input type="date" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="submit" className="btn-pill btn-primary btn-sm">Save Unit</button>
                                <button type="button" onClick={() => setModalOpen(false)} className="btn-pill btn-outline btn-sm">Cancel</button>
                            </div>
                        </form>
                    )}
                </Modal>
            </div>
        </div>
    );
}
