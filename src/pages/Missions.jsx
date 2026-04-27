import { useState } from 'react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { useData } from '../context/DataContext';

import { useAuth } from '../context/AuthContext';

function StatusBadge({ status }) {
    const colors = { Completed: 'badge-success', 'In Progress': 'badge-warning', Scheduled: 'badge-info' };
    return <span className={`badge ${colors[status] || 'badge-neutral'}`}>{status}</span>;
}

const columns = [
    { key: 'mission_id', label: 'Mission ID' },
    { key: 'zone', label: 'Target Zone' },
    { key: 'start_time', label: 'Start Time' },
    { key: 'end_time', label: 'End Time' },
    { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
];

export default function Missions() {
    const { missions: data } = useData();
    const { user } = useAuth();
    const isAdmin = user?.role === 'admin';
    const [modalOpen, setModalOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    return (
        <div className="pt-24 pb-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-serif mb-2">Missions</h1>
                        <p className="text-body">Scheduled and tracked cleanup operations targeting specific ocean zones.</p>
                    </div>
                    {isAdmin && (
                        <button onClick={() => { setSelected(null); setModalOpen(true); }} className="btn-pill btn-primary btn-sm">
                            + New Mission
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-heading">{data.length}</div>
                        <div className="text-xs text-body font-medium">Total Missions</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-green-600">{data.filter(m => m.status === 'Completed').length}</div>
                        <div className="text-xs text-body font-medium">Completed</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-amber-600">{data.filter(m => m.status === 'In Progress').length}</div>
                        <div className="text-xs text-body font-medium">In Progress</div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-border shadow-sm p-1">
                    <DataTable columns={columns} data={data} onRowClick={(row) => { setSelected(row); setModalOpen(true); }} />
                </div>

                <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={selected ? 'Mission Details' : 'Create Mission'}>
                    {selected ? (
                        <div className="space-y-4">
                            {Object.entries(selected).map(([key, value]) => (
                                <div key={key} className="flex justify-between items-center py-2 border-b border-border last:border-b-0">
                                    <span className="text-sm text-body capitalize">{key.replace(/_/g, ' ')}</span>
                                    <span className="text-sm font-medium text-heading">
                                        {key === 'status' ? <StatusBadge status={value} /> : value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Mission ID</label>
                                <input type="text" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="MSN-006" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Target Zone</label>
                                <input type="text" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="Pacific Gyre North" />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm font-medium text-heading mb-1">Start Time</label>
                                    <input type="datetime-local" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-heading mb-1">End Time</label>
                                    <input type="datetime-local" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Status</label>
                                <select className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
                                    <option>Scheduled</option>
                                    <option>In Progress</option>
                                    <option>Completed</option>
                                </select>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="submit" className="btn-pill btn-primary btn-sm">Save Mission</button>
                                <button type="button" onClick={() => setModalOpen(false)} className="btn-pill btn-outline btn-sm">Cancel</button>
                            </div>
                        </form>
                    )}
                </Modal>
            </div>
        </div>
    );
}
