import mongoose from 'mongoose';

const maintenanceLogSchema = new mongoose.Schema({
    log_id: { type: String, required: true, unique: true },
    unit: { type: String, required: true },
    service_date: { type: Date, required: true },
    technician_id: { type: String, required: true },
    issue_description: { type: String, required: true },
    resolution_status: { type: String, enum: ['Pending', 'In Progress', 'Resolved'], default: 'Pending' }
}, { timestamps: true });

export default mongoose.model('MaintenanceLog', maintenanceLogSchema);
