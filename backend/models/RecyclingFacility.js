import mongoose from 'mongoose';

const recyclingFacilitySchema = new mongoose.Schema({
    facility_id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    location: { type: String, required: true },
    processing_type: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('RecyclingFacility', recyclingFacilitySchema);
