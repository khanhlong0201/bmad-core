import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumbs = () => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    if (pathnames.length === 0) return null;

    return (
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 font-medium">
            <Link to="/" className="hover:text-primary transition-colors flex items-center">
                <Home size={14} />
            </Link>
            {pathnames.map((value, index) => {
                const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                const isLast = index === pathnames.length - 1;

                return (
                    <div key={to} className="flex items-center gap-2">
                        <ChevronRight size={14} className="text-gray-600" />
                        {isLast ? (
                            <span className="text-gray-300 capitalize">{value.replace(/-/g, ' ')}</span>
                        ) : (
                            <Link to={to} className="hover:text-primary transition-colors capitalize">
                                {value.replace(/-/g, ' ')}
                            </Link>
                        )}
                    </div>
                );
            })}
        </nav>
    );
};

export default Breadcrumbs;
