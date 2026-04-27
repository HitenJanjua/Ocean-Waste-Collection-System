import { useState } from 'react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { useData } from '../context/DataContext';

import { useAuth } from '../context/AuthContext';

const columns = [
    { key: 'log_id', label: 'Log ID' },
    { key: 'service_date', label: 'Service Date' },
    { key: 'technician_id', label: 'Technician' },
    { key: 'unit', label: 'Unit' },
    { key: 'issue_description', label: 'Issue Description' },
];

export default function MaintenanceLogs() {
    const { maintenanceLogs: data } = useData();
    const { user } = useAuth();
    const isAdmin = user?.role === 'admin';
    const [modalOpen, setModalOpen] = useState(false);
    const [selected, setSelected] = useState(null);
    const uniqueTechs = new Set(data.map(l => l.technician_id)).size;

    return (
        <div className="pt-24 pb-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-serif mb-2">Maintenance Logs</h1>
                        <p className="text-body">Service records and issue tracking for collection units.</p>
                    </div>
                    {isAdmin && (
                        <button onClick={() => { setSelected(null); setModalOpen(true); }} className="btn-pill btn-primary btn-sm">+ Add Log</button>
                    )}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-heading">{data.length}</div>
                        <div className="text-xs text-body font-medium">Total Logs</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-blue-600">{uniqueTechs}</div>
                        <div className="text-xs text-body font-medium">Technicians</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-green-600">{data[0]?.service_date || '—'}</div>
                        <div className="text-xs text-body font-medium">Last Service</div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl border border-border shadow-sm p-1">
                    <DataTable columns={columns} data={data} onRowClick={(row) => { setSelected(row); setModalOpen(true); }} />
                </div>
                <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={selected ? 'Log Details' : 'Add Log'}>
                    {selected ? (
                        <div className="space-y-4">
                            {Object.entries(selected).map(([key, value]) => (
                                <div key={key} className="flex justify-between items-center py-2 border-b border-border last:border-b-0">
                                    <span className="text-sm text-body capitalize">{key.replace(/_/g, ' ')}</span>
                                    <span className="text-sm font-medium text-heading">{value}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
                            <input type="text" placeholder="Log ID" className="w-full border border-border rounded-lg px-3 py-2 text-sm" />
                            <input type="date" className="w-full border border-border rounded-lg px-3 py-2 text-sm" />
                            <input type="text" placeholder="Technician ID" className="w-full border border-border rounded-lg px-3 py-2 text-sm" />
                            <input type="text" placeholder="Unit ID" className="w-full border border-border rounded-lg px-3 py-2 text-sm" />
                            <textarea rows="3" placeholder="Issue description..." className="w-full border border-border rounded-lg px-3 py-2 text-sm" />
                            <div className="flex gap-3 pt-2">
                                <button type="submit" className="btn-pill btn-primary btn-sm">Save</button>
                                <button type="button" onClick={() => setModalOpen(false)} className="btn-pill btn-outline btn-sm">Cancel</button>
                            </div>
                        </form>
                    )}
                </Modal>
            </div>
        </div>
    );
}
