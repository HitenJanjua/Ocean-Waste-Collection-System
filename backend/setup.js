import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';

// Models
import User from './models/User.js';
import CollectionUnit from './models/CollectionUnit.js';
import Mission from './models/Mission.js';
import Zone from './models/Zone.js';
import DebrisBatch from './models/DebrisBatch.js';
import MaintenanceLog from './models/MaintenanceLog.js';
import RecyclingFacility from './models/RecyclingFacility.js';

// Load env vars
dotenv.config();

// Connect to DB
await connectDB();

const importData = async () => {
    try {
        // Clear existing data
        await User.deleteMany();
        await CollectionUnit.deleteMany();
        await Mission.deleteMany();
        await Zone.deleteMany();
        await DebrisBatch.deleteMany();
        await MaintenanceLog.deleteMany();
        await RecyclingFacility.deleteMany();

        console.log('Data Cleared!');

        // Create Admin User
        await User.create({
            email: 'admin@oceanwaste.org',
            password: 'password123',
            role: 'admin'
        });

        // Create Viewer User
        await User.create({
            email: 'viewer@oceanwaste.org',
            password: 'password123',
            role: 'viewer'
        });

        console.log('Users created: admin@oceanwaste.org & viewer@oceanwaste.org');

        // We could import from src/data/sampleData.js, but since it's a frontend file
        // let's just create a few basic records to verify it works, or we can import the relative path.
        // Importing relative path is safe since both use ES modules.
        const {
            collectionUnits, missions, zones, debrisBatches, maintenanceLogs, recyclingFacilities
        } = await import('./data/sampleData.js');

        await CollectionUnit.insertMany(collectionUnits);
        await Mission.insertMany(missions.map(m => ({
            ...m,
            end_time: m.end_time === '—' ? null : m.end_time
        })));
        await Zone.insertMany(zones);
        await DebrisBatch.insertMany(debrisBatches);
        await MaintenanceLog.insertMany(maintenanceLogs);
        await RecyclingFacility.insertMany(recyclingFacilities);

        console.log('Sample Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error with data import: ${error}`);
        process.exit(1);
    }
};

importData();
