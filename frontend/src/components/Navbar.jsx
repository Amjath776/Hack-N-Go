import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiSearch, HiHome, HiCog, HiMenu, HiX } from 'react-icons/hi';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    const links = [
        { to: '/', label: 'Home', icon: HiHome },
        { to: '/search', label: 'Search', icon: HiSearch },
        { to: '/admin', label: 'Admin', icon: HiCog },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="glass sticky top-0 z-50 border-b border-primary-500/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center
                            shadow-lg shadow-primary-500/25 group-hover:shadow-primary-500/40 transition-shadow">
                            <HiSearch className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-lg hidden sm:block">
                            <span className="gradient-text">Semantic</span>
                            <span className="text-gray-300 ml-1">Search</span>
                        </span>
                    </Link>

                    {/* Desktop links */}
                    <div className="hidden md:flex items-center gap-1">
                        {links.map(({ to, label, icon: Icon }) => (
                            <Link
                                key={to}
                                to={to}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${isActive(to)
                                        ? 'bg-primary-500/15 text-primary-300 shadow-inner'
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <Icon className="w-4 h-4" />
                                {label}
                            </Link>
                        ))}
                    </div>

                    {/* Status badge */}
                    <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full glass-light">
                        <span className="pulse-dot" />
                        <span className="text-xs text-gray-400">AI Model Active</span>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-white/5 text-gray-400"
                    >
                        {menuOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile menu */}
                {menuOpen && (
                    <div className="md:hidden pb-4 animate-slide-up">
                        {links.map(({ to, label, icon: Icon }) => (
                            <Link
                                key={to}
                                to={to}
                                onClick={() => setMenuOpen(false)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all
                  ${isActive(to)
                                        ? 'bg-primary-500/15 text-primary-300'
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                {label}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
}
