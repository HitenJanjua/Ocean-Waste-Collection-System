import mongoose from 'mongoose';

const zoneSchema = new mongoose.Schema({
    zone_id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    coordinates_polygon: { type: String, required: true },
    pollution_density_level: { type: String, enum: ['Low', 'Moderate', 'High', 'Critical'], required: true }
}, { timestamps: true });

export default mongoose.model('Zone', zoneSchema);
