import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import CollectionUnits from './pages/CollectionUnits';
import Missions from './pages/Missions';
import Zones from './pages/Zones';
import DebrisBatches from './pages/DebrisBatches';
import MaintenanceLogs from './pages/MaintenanceLogs';
import RecyclingFacilities from './pages/RecyclingFacilities';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Protected Admin Routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/collection-units" element={<CollectionUnits />} />
                  <Route path="/missions" element={<Missions />} />
                  <Route path="/zones" element={<Zones />} />
                  <Route path="/debris-batches" element={<DebrisBatches />} />
                  <Route path="/maintenance" element={<MaintenanceLogs />} />
                  <Route path="/recycling" element={<RecyclingFacilities />} />
                </Route>
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}
