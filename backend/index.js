import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db.js';

import authRoutes from './routes/authRoute.js';
import createCrudRouter from './routes/crudRoutes.js';
import CollectionUnit from './models/CollectionUnit.js';
import Mission from './models/Mission.js';
import Zone from './models/Zone.js';
import DebrisBatch from './models/DebrisBatch.js';
import MaintenanceLog from './models/MaintenanceLog.js';
import RecyclingFacility from './models/RecyclingFacility.js';

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/collection-units', createCrudRouter(CollectionUnit));
app.use('/api/missions', createCrudRouter(Mission));
app.use('/api/zones', createCrudRouter(Zone));
app.use('/api/debris-batches', createCrudRouter(DebrisBatch));
app.use('/api/maintenance-logs', createCrudRouter(MaintenanceLog));
app.use('/api/recycling-facilities', createCrudRouter(RecyclingFacility));

// Basic route
app.get('/api', (req, res) => {
    res.json({ message: 'OceanWaste API is running' });
});

// Start Server only if running locally
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 5001;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

export default app;
