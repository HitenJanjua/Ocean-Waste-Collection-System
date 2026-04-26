import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const protectedPaths = ['/dashboard', '/collection-units', '/missions', '/zones', '/debris-batches', '/maintenance', '/recycling'];

const allNavLinks = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/collection-units', label: 'Units' },
    { path: '/missions', label: 'Missions' },
    { path: '/zones', label: 'Zones' },
    { path: '/debris-batches', label: 'Debris' },
    { path: '/maintenance', label: 'Maintenance' },
    { path: '/recycling', label: 'Recycling' },
];

export default function Navbar() {
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);
    const { user, logout } = useAuth();

    // Filter links based on auth status
    const navLinks = allNavLinks.filter(link => {
        if (!user && protectedPaths.includes(link.path)) return false;
        return true;
    });

    return (
        <header className="glass fixed top-0 left-0 right-0 z-40">
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2.5 no-underline">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2 12C2 12 5 4 12 4s10 8 10 8-3 8-10 8S2 12 2 12z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                    </div>
                    <span className="text-lg font-semibold text-heading tracking-tight font-serif">OceanWaste</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`px-3 py-2 rounded-lg text-sm font-medium no-underline transition-colors ${location.pathname === link.path
                                ? 'text-primary bg-blue-50'
                                : 'text-body hover:text-heading hover:bg-gray-50'
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* CTA */}
                <div className="hidden lg:flex items-center gap-3">
                    {user ? (
                        <>
                            <span className="text-xs text-body font-medium mr-2">{user.email}</span>
                            <button onClick={logout} className="btn-pill btn-outline text-sm no-underline !py-1.5 !px-3">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-sm font-medium text-body hover:text-primary no-underline transition-colors mr-2">Login</Link>
                            <Link to="/signup" className="btn-pill btn-primary text-sm no-underline !py-1.5 !px-4">Sign Up</Link>
                        </>
                    )}
                </div>

                {/* Mobile toggle */}
                <button
                    className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round">
                        {mobileOpen ? (
                            <>
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </>
                        ) : (
                            <>
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </>
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="lg:hidden border-t border-gray-100 bg-white/95 backdrop-blur-lg px-6 pb-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setMobileOpen(false)}
                            className={`block px-3 py-2.5 rounded-lg text-sm font-medium no-underline transition-colors ${location.pathname === link.path
                                ? 'text-primary bg-blue-50'
                                : 'text-body hover:text-heading hover:bg-gray-50'
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        {user ? (
                            <button onClick={() => { logout(); setMobileOpen(false); }} className="w-full text-left px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg">
                                Logout ({user.email})
                            </button>
                        ) : (
                            <>
                                <Link to="/login" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium text-heading hover:bg-gray-50 rounded-lg">Login</Link>
                                <Link to="/signup" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium text-primary hover:bg-blue-50 rounded-lg mt-1">Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}
