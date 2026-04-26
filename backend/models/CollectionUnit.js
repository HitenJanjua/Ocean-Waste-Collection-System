import mongoose from 'mongoose';

const collectionUnitSchema = new mongoose.Schema({
    unit_id: { type: String, required: true, unique: true },
    model_type: { type: String, required: true },
    current_status: { type: String, enum: ['Active', 'Maintenance', 'Inactive'], default: 'Active' },
    storage_capacity: { type: Number, required: true },
    current_load: { type: Number, default: 0 },
    deployment_date: { type: Date, required: true },
    last_maintenance: { type: Date }
}, { timestamps: true });

export default mongoose.model('CollectionUnit', collectionUnitSchema);
