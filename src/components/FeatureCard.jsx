import { Link } from 'react-router-dom';

export default function FeatureCard({ icon, title, description, count, link }) {
    return (
        <Link
            to={link}
            className="card-hover block bg-white rounded-2xl p-6 border border-border shadow-sm no-underline group"
        >
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                {icon}
            </div>
            <h3 className="text-lg mb-2 font-serif">{title}</h3>
            <p className="text-sm text-body leading-relaxed mb-3">{description}</p>
            {count !== undefined && (
                <div className="flex items-center gap-2 text-sm">
                    <span className="font-semibold text-primary">{count}</span>
                    <span className="text-body">records</span>
                </div>
            )}
            <div className="mt-4 flex items-center gap-1 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                View details
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                </svg>
            </div>
        </Link>
    );
}
