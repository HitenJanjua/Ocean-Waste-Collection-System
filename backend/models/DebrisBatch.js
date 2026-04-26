import mongoose from 'mongoose';

const debrisBatchSchema = new mongoose.Schema({
    batch_id: { type: String, required: true, unique: true },
    collection_timestamp: { type: Date, required: true },
    weight_kg: { type: Number, required: true },
    gps_coordinates: { type: String, required: true },
    plastic_category: { type: String, required: true },
    facility: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('DebrisBatch', debrisBatchSchema);
