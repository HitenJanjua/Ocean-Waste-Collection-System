import { useState } from 'react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { useData } from '../context/DataContext';

const batchColumns = [
    { key: 'batch_id', label: 'Batch ID' },
    { key: 'collection_timestamp', label: 'Collected At' },
    { key: 'weight_kg', label: 'Weight', render: (val) => `${val} kg` },
    { key: 'gps_coordinates', label: 'GPS Coordinates' },
    { key: 'plastic_category', label: 'Category', render: (val) => <span className="badge badge-info">{val}</span> },
    { key: 'facility', label: 'Facility' },
];

const categoryColumns = [
    { key: 'category_code', label: 'Code' },
    { key: 'name', label: 'Name' },
    { key: 'description', label: 'Description' },
    { key: 'estimated_degradation_time', label: 'Degradation Time', render: (val) => <span className="badge badge-warning">{val}</span> },
];

export default function DebrisBatches() {
    const { debrisBatches, plasticCategories } = useData();
    const [activeTab, setActiveTab] = useState('batches');
    const [modalOpen, setModalOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    const totalWeight = debrisBatches.reduce((sum, d) => sum + d.weight_kg, 0);

    return (
        <div className="pt-24 pb-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-serif mb-2">Debris & Categories</h1>
                        <p className="text-body">Collected waste batches and plastic classification system.</p>
                    </div>
                    <button onClick={() => { setSelected(null); setModalOpen(true); }} className="btn-pill btn-primary btn-sm">
                        + Add Batch
                    </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-heading">{debrisBatches.length}</div>
                        <div className="text-xs text-body font-medium">Total Batches</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-blue-600">{totalWeight.toFixed(1)} kg</div>
                        <div className="text-xs text-body font-medium">Total Weight</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-purple-600">{plasticCategories.length}</div>
                        <div className="text-xs text-body font-medium">Plastic Types</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-amber-600">{(totalWeight / debrisBatches.length).toFixed(1)} kg</div>
                        <div className="text-xs text-body font-medium">Avg per Batch</div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-1 mb-6 bg-surface-alt rounded-xl p-1 w-fit border border-border">
                    <button
                        onClick={() => setActiveTab('batches')}
                        className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'batches' ? 'bg-white text-heading shadow-sm' : 'text-body hover:text-heading'}`}
                    >
                        Debris Batches
                    </button>
                    <button
                        onClick={() => setActiveTab('categories')}
                        className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'categories' ? 'bg-white text-heading shadow-sm' : 'text-body hover:text-heading'}`}
                    >
                        Plastic Categories
                    </button>
                </div>

                <div className="bg-white rounded-2xl border border-border shadow-sm p-1">
                    {activeTab === 'batches' ? (
                        <DataTable columns={batchColumns} data={debrisBatches} onRowClick={(row) => { setSelected(row); setModalOpen(true); }} />
                    ) : (
                        <DataTable columns={categoryColumns} data={plasticCategories} onRowClick={(row) => { setSelected(row); setModalOpen(true); }} />
                    )}
                </div>

                <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={selected ? 'Record Details' : 'Add Debris Batch'}>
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
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Batch ID</label>
                                <input type="text" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="DB-006" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Weight (kg)</label>
                                <input type="number" step="0.1" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="45.0" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">GPS Coordinates</label>
                                <input type="text" className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="35.0°N, 140.0°W" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Plastic Category</label>
                                <select className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
                                    {plasticCategories.map((c) => <option key={c.category_code} value={c.category_code}>{c.category_code} — {c.name}</option>)}
                                </select>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="submit" className="btn-pill btn-primary btn-sm">Save Batch</button>
                                <button type="button" onClick={() => setModalOpen(false)} className="btn-pill btn-outline btn-sm">Cancel</button>
                            </div>
                        </form>
                    )}
                </Modal>
            </div>
        </div>
    );
}
