import { useState } from 'react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

export default function DebrisBatches() {
    const { debrisBatches, plasticCategories, reportWaste, updateBatchStatus } = useData();
    const { user } = useAuth();
    const isAdmin = user?.role === 'admin';

    const [activeTab, setActiveTab] = useState('batches');
    const [modalOpen, setModalOpen] = useState(false);
    const [selected, setSelected] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form state
    const [weight, setWeight] = useState('');
    const [gps, setGps] = useState('');
    const [category, setCategory] = useState(plasticCategories[0]?.category_code || '');
    const [facility, setFacility] = useState('Pending Assignment');

    const handleApprove = async (e, id) => {
        e.stopPropagation();
        await updateBatchStatus(id, 'Approved');
    };

    const handleReject = async (e, id) => {
        e.stopPropagation();
        await updateBatchStatus(id, 'Rejected');
    };

    const batchColumns = [
        { key: 'batch_id', label: 'Batch ID' },
        { key: 'collection_timestamp', label: 'Collected At', render: (val) => new Date(val).toLocaleString() },
        { key: 'weight_kg', label: 'Weight', render: (val) => `${val} kg` },
        { key: 'gps_coordinates', label: 'GPS Coordinates' },
        { key: 'plastic_category', label: 'Category', render: (val) => <span className="badge badge-info">{val}</span> },
        {
            key: 'approval_status', 
            label: 'Status', 
            render: (val, row) => {
                if (val === 'Pending') {
                    if (isAdmin) {
                        return (
                            <div className="flex gap-2">
                                <button onClick={(e) => handleApprove(e, row._id)} className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs hover:bg-green-200">Approve</button>
                                <button onClick={(e) => handleReject(e, row._id)} className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs hover:bg-red-200">Reject</button>
                            </div>
                        );
                    }
                    return <span className="badge badge-warning">Pending Review</span>;
                }
                if (val === 'Rejected') return <span className="badge badge-error">Rejected</span>;
                return <span className="badge badge-success">Approved</span>;
            }
        },
    ];

    const categoryColumns = [
        { key: 'category_code', label: 'Code' },
        { key: 'name', label: 'Name' },
        { key: 'description', label: 'Description' },
        { key: 'estimated_degradation_time', label: 'Degradation Time', render: (val) => <span className="badge badge-warning">{val}</span> },
    ];

    const totalWeight = debrisBatches.filter(b => b.approval_status === 'Approved').reduce((sum, d) => sum + (d.weight_kg || 0), 0);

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
        } else {
            alert(res.message);
        }
        setIsSubmitting(false);
    };

    return (
        <div className="pt-24 pb-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-serif mb-2">Debris & Categories</h1>
                        <p className="text-body">Collected waste batches and plastic classification system.</p>
                    </div>
                    <button onClick={() => { setSelected(null); setModalOpen(true); }} className="btn-pill btn-primary btn-sm">
                        {isAdmin ? '+ Record Batch' : 'Report Waste'}
                    </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-heading">{debrisBatches.length}</div>
                        <div className="text-xs text-body font-medium">Total Reports</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-amber-500">{debrisBatches.filter(b => b.approval_status === 'Pending').length}</div>
                        <div className="text-xs text-body font-medium">Pending Approvals</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-blue-600">{totalWeight.toFixed(1)} kg</div>
                        <div className="text-xs text-body font-medium">Approved Weight</div>
                    </div>
                    <div className="bg-white rounded-xl border border-border p-4 shadow-sm">
                        <div className="text-2xl font-bold text-purple-600">{plasticCategories.length}</div>
                        <div className="text-xs text-body font-medium">Plastic Types</div>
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

                <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={selected ? 'Record Details' : 'Report Debris Batch'}>
                    {selected ? (
                        <div className="space-y-4">
                            {Object.entries(selected).filter(([key]) => !['_id', '__v'].includes(key)).map(([key, value]) => (
                                <div key={key} className="flex justify-between items-center py-2 border-b border-border last:border-b-0">
                                    <span className="text-sm text-body capitalize">{key.replace(/_/g, ' ')}</span>
                                    <span className="text-sm font-medium text-heading">
                                        {key === 'collection_timestamp' ? new Date(value).toLocaleString() : String(value)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <form className="space-y-4" onSubmit={handleSubmitReport}>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Weight (kg)</label>
                                <input type="number" step="0.1" required value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="45.0" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">GPS Coordinates</label>
                                <input type="text" required value={gps} onChange={(e) => setGps(e.target.value)} className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" placeholder="35.0°N, 140.0°W" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Plastic Category</label>
                                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
                                    {plasticCategories.map((c) => <option key={c.category_code} value={c.category_code}>{c.category_code} — {c.name}</option>)}
                                </select>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="submit" disabled={isSubmitting} className="btn-pill btn-primary btn-sm">{isSubmitting ? 'Submitting...' : 'Submit Report'}</button>
                                <button type="button" onClick={() => setModalOpen(false)} className="btn-pill btn-outline btn-sm">Cancel</button>
                            </div>
                        </form>
                    )}
                </Modal>
            </div>
        </div>
    );
}
