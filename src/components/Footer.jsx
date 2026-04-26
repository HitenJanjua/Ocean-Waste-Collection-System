import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-heading text-gray-400 mt-auto">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M2 12C2 12 5 4 12 4s10 8 10 8-3 8-10 8S2 12 2 12z" />
                                    <circle cx="12" cy="12" r="3" />
                                </svg>
                            </div>
                            <span className="text-white text-lg font-semibold font-serif">OceanWaste</span>
                        </div>
                        <p className="text-sm leading-relaxed">
                            A comprehensive ocean waste collection management system — tracking missions, debris, zones, and recycling operations worldwide.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white text-sm font-sans font-semibold mb-4 uppercase tracking-wider">Navigate</h4>
                        <ul className="space-y-2.5">
                            {['Home', 'Dashboard', 'Missions', 'Zones', 'Recycling'].map((item) => (
                                <li key={item}>
                                    <Link
                                        to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                                        className="text-sm hover:text-white transition-colors no-underline text-gray-400"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Operations */}
                    <div>
                        <h4 className="text-white text-sm font-sans font-semibold mb-4 uppercase tracking-wider">Operations</h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: 'Collection Units', path: '/collection-units' },
                                { label: 'Debris Batches', path: '/debris-batches' },
                                { label: 'Maintenance Logs', path: '/maintenance' },
                                { label: 'Plastic Categories', path: '/debris-batches' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link to={item.path} className="text-sm hover:text-white transition-colors no-underline text-gray-400">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white text-sm font-sans font-semibold mb-4 uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-2.5 text-sm">
                            <li className="flex items-center gap-2">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                                info@oceanwaste.org
                            </li>
                            <li className="flex items-center gap-2">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                                San Francisco, CA
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-gray-500">© 2026 OceanWaste Collection System. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                            <a key={item} href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors no-underline">{item}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
