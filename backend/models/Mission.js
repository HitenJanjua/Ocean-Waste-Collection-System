import mongoose from 'mongoose';

const missionSchema = new mongoose.Schema({
    mission_id: { type: String, required: true, unique: true },
    start_time: { type: Date, required: true },
    end_time: { type: Date },
    status: { type: String, enum: ['Scheduled', 'In Progress', 'Completed', 'Cancelled'], default: 'Scheduled' },
    zone: { type: String, required: true }, // Could reference Zone model, but keeping as string to match existing data shape easily
    notes: { type: String }
}, { timestamps: true });

export default mongoose.model('Mission', missionSchema);
