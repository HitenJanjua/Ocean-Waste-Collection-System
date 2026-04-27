import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    const { user } = useAuth();

    const [collectionUnits, setCollectionUnits] = useState([]);
    const [missions, setMissions] = useState([]);
    const [zones, setZones] = useState([]);
    const [debrisBatches, setDebrisBatches] = useState([]);
    const [maintenanceLogs, setMaintenanceLogs] = useState([]);
    const [recyclingFacilities, setRecyclingFacilities] = useState([]);

    // We keep plastic categories static since they aren't in the DB yet, or we can just supply them here.
    const plasticCategories = [
        { category_code: 'PET', name: 'Polyethylene Terephthalate', description: 'Water bottles, food containers', estimated_degradation_time: '450 years' },
        { category_code: 'HDPE', name: 'High-Density Polyethylene', description: 'Milk jugs, detergent bottles', estimated_degradation_time: '500 years' },
        { category_code: 'PVC', name: 'Polyvinyl Chloride', description: 'Pipes, credit cards', estimated_degradation_time: '1000+ years' },
        { category_code: 'LDPE', name: 'Low-Density Polyethylene', description: 'Plastic bags', estimated_degradation_time: '500 years' },
        { category_code: 'PP', name: 'Polypropylene', description: 'Bottle caps, straws', estimated_degradation_time: '20-30 years' },
        { category_code: 'PS', name: 'Polystyrene', description: 'Styrofoam cups', estimated_degradation_time: '500 years' },
    ];

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllData = async () => {
            setLoading(true);
            try {
                // Determine headers optionally based on auth (GET routes are currently public/protected based on previous setup, wait, we made them Protected)
                const headers = user ? { Authorization: `Bearer ${user.token}` } : {};

                const API_URL = import.meta.env.PROD ? '' : (import.meta.env.VITE_API_URL || 'http://localhost:5001');

                const [unitsRes, missionsRes, zonesRes, debrisRes, logsRes, facilitiesRes] = await Promise.all([
                    fetch(`${API_URL}/api/collection-units`, { headers }),
                    fetch(`${API_URL}/api/missions`, { headers }),
                    fetch(`${API_URL}/api/zones`, { headers }),
                    fetch(`${API_URL}/api/debris-batches`, { headers }),
                    fetch(`${API_URL}/api/maintenance-logs`, { headers }),
                    fetch(`${API_URL}/api/recycling-facilities`, { headers })
                ]);

                // If the user isn't logged in, and endpoints are protected, they might return 401. 
                // We'll gracefully handle it and just load empty arrays if they aren't authorized.
                setCollectionUnits(unitsRes.ok ? await unitsRes.json() : []);
                setMissions(missionsRes.ok ? await missionsRes.json() : []);
                setZones(zonesRes.ok ? await zonesRes.json() : []);
                setDebrisBatches(debrisRes.ok ? await debrisRes.json() : []);
                setMaintenanceLogs(logsRes.ok ? await logsRes.json() : []);
                setRecyclingFacilities(facilitiesRes.ok ? await facilitiesRes.json() : []);

            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        // If user status changes, or initially
        fetchAllData();
    }, [user]);

    const reportWaste = async (batchData) => {
        const API_URL = import.meta.env.PROD ? '' : (import.meta.env.VITE_API_URL || 'http://localhost:5001');
        const headers = { 'Content-Type': 'application/json' };
        if (user) headers.Authorization = `Bearer ${user.token}`;
        
        const res = await fetch(`${API_URL}/api/debris-batches/report`, {
            method: 'POST',
            headers,
            body: JSON.stringify(batchData)
        });
        if (res.ok) {
            const newBatch = await res.json();
            setDebrisBatches(prev => [...prev, newBatch]);
            return { success: true };
        }
        return { success: false, message: 'Failed to submit report' };
    };

    const updateBatchStatus = async (id, status) => {
        const API_URL = import.meta.env.PROD ? '' : (import.meta.env.VITE_API_URL || 'http://localhost:5001');
        const headers = { 'Content-Type': 'application/json' };
        if (user) headers.Authorization = `Bearer ${user.token}`;
        
        const res = await fetch(`${API_URL}/api/debris-batches/${id}/status`, {
            method: 'PUT',
            headers,
            body: JSON.stringify({ approval_status: status })
        });
        if (res.ok) {
            const updatedBatch = await res.json();
            setDebrisBatches(prev => prev.map(b => b._id === id ? updatedBatch : b));
            return { success: true };
        }
        return { success: false, message: 'Failed to update status' };
    };

    const dashboardStats = {
        totalDebrisCollected: debrisBatches.reduce((acc, curr) => acc + (curr.weight_kg || 0), 0),
        activeMissions: missions.filter(m => m.status === 'In Progress').length,
        activeUnits: collectionUnits.filter(u => u.current_status === 'Active').length,
        zonesMonitored: zones.length,
        recyclingRate: 87, // Mocked external integration stat
        totalFacilities: recyclingFacilities.length,
    };

    const value = {
        collectionUnits,
        missions,
        zones,
        debrisBatches,
        maintenanceLogs,
        recyclingFacilities,
        plasticCategories,
        dashboardStats,
        loading,
        reportWaste,
        updateBatchStatus
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
};
