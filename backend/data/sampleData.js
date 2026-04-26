export const collectionUnits = [
    { unit_id: 'CU-001', model_type: 'AquaDrone X1', current_status: 'Active', storage_capacity: 120, deployment_date: '2025-03-15' },
    { unit_id: 'CU-002', model_type: 'SeaSweeper Pro', current_status: 'Active', storage_capacity: 250, deployment_date: '2025-01-22' },
    { unit_id: 'CU-003', model_type: 'OceanBot Mini', current_status: 'Maintenance', storage_capacity: 80, deployment_date: '2024-11-08' },
    { unit_id: 'CU-004', model_type: 'TidalCollector V2', current_status: 'Active', storage_capacity: 300, deployment_date: '2025-06-01' },
    { unit_id: 'CU-005', model_type: 'ReefGuard S1', current_status: 'Inactive', storage_capacity: 150, deployment_date: '2024-08-20' },
    { unit_id: 'CU-006', model_type: 'AquaDrone X2', current_status: 'Active', storage_capacity: 180, deployment_date: '2025-09-10' },
];

export const missions = [
    { mission_id: 'MSN-001', start_time: '2026-04-20 06:00', end_time: '2026-04-20 14:00', status: 'Completed', zone: 'Pacific Gyre North' },
    { mission_id: 'MSN-002', start_time: '2026-04-22 07:30', end_time: '2026-04-22 15:30', status: 'Completed', zone: 'Indian Ocean Patch' },
    { mission_id: 'MSN-003', start_time: '2026-04-24 05:00', end_time: '2026-04-24 13:00', status: 'In Progress', zone: 'Atlantic Current Zone' },
    { mission_id: 'MSN-004', start_time: '2026-04-26 08:00', end_time: '—', status: 'Scheduled', zone: 'Mediterranean Belt' },
    { mission_id: 'MSN-005', start_time: '2026-04-28 06:00', end_time: '—', status: 'Scheduled', zone: 'Pacific Gyre South' },
];

export const zones = [
    { zone_id: 'ZN-001', name: 'Pacific Gyre North', coordinates_polygon: '35.0°N, 140.0°W', pollution_density_level: 'Critical' },
    { zone_id: 'ZN-002', name: 'Indian Ocean Patch', coordinates_polygon: '15.0°S, 75.0°E', pollution_density_level: 'High' },
    { zone_id: 'ZN-003', name: 'Atlantic Current Zone', coordinates_polygon: '25.0°N, 45.0°W', pollution_density_level: 'Moderate' },
    { zone_id: 'ZN-004', name: 'Mediterranean Belt', coordinates_polygon: '36.0°N, 15.0°E', pollution_density_level: 'High' },
    { zone_id: 'ZN-005', name: 'Pacific Gyre South', coordinates_polygon: '30.0°S, 130.0°W', pollution_density_level: 'Moderate' },
    { zone_id: 'ZN-006', name: 'Arctic Drift Region', coordinates_polygon: '72.0°N, 30.0°E', pollution_density_level: 'Low' },
];

export const debrisBatches = [
    { batch_id: 'DB-001', collection_timestamp: '2026-04-20 10:23', weight_kg: 45.2, gps_coordinates: '35.2°N, 139.8°W', plastic_category: 'PET', facility: 'EcoRecycle Pacific' },
    { batch_id: 'DB-002', collection_timestamp: '2026-04-20 12:15', weight_kg: 72.8, gps_coordinates: '35.1°N, 140.1°W', plastic_category: 'HDPE', facility: 'OceanClean Hub' },
    { batch_id: 'DB-003', collection_timestamp: '2026-04-22 09:45', weight_kg: 33.5, gps_coordinates: '14.8°S, 75.3°E', plastic_category: 'PVC', facility: 'GreenWave Center' },
    { batch_id: 'DB-004', collection_timestamp: '2026-04-22 14:00', weight_kg: 91.0, gps_coordinates: '15.2°S, 74.9°E', plastic_category: 'LDPE', facility: 'EcoRecycle Pacific' },
    { batch_id: 'DB-005', collection_timestamp: '2026-04-24 08:30', weight_kg: 58.3, gps_coordinates: '25.1°N, 45.2°W', plastic_category: 'PP', facility: 'Atlantic Recyclers' },
];

export const maintenanceLogs = [
    { log_id: 'ML-001', service_date: '2026-04-18', technician_id: 'TECH-12', issue_description: 'Replaced propeller motor on AquaDrone X1', unit: 'CU-001' },
    { log_id: 'ML-002', service_date: '2026-04-15', technician_id: 'TECH-07', issue_description: 'Sensor calibration for OceanBot Mini', unit: 'CU-003' },
    { log_id: 'ML-003', service_date: '2026-04-10', technician_id: 'TECH-03', issue_description: 'Debris filter cleaning and replacement', unit: 'CU-002' },
    { log_id: 'ML-004', service_date: '2026-04-05', technician_id: 'TECH-12', issue_description: 'Battery pack replacement for ReefGuard S1', unit: 'CU-005' },
    { log_id: 'ML-005', service_date: '2026-04-01', technician_id: 'TECH-09', issue_description: 'GPS module firmware update on TidalCollector V2', unit: 'CU-004' },
];

export const recyclingFacilities = [
    { facility_id: 'RF-001', name: 'EcoRecycle Pacific', location: 'San Francisco, CA', processing_type: 'Mechanical Recycling' },
    { facility_id: 'RF-002', name: 'OceanClean Hub', location: 'Tokyo, Japan', processing_type: 'Chemical Recycling' },
    { facility_id: 'RF-003', name: 'GreenWave Center', location: 'Mumbai, India', processing_type: 'Thermal Processing' },
    { facility_id: 'RF-004', name: 'Atlantic Recyclers', location: 'Lisbon, Portugal', processing_type: 'Mechanical Recycling' },
    { facility_id: 'RF-005', name: 'Nordic Clean Facility', location: 'Oslo, Norway', processing_type: 'Chemical Recycling' },
];
