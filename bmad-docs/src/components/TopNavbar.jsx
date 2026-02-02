import { useState, useRef, useEffect } from 'react';
import { Search, Github, Menu, FileText, Hash, Loader2 } from 'lucide-react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { useSearch } from '../hooks/useSearch';
import { Link, useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const TopNavbar = ({ onMenuClick }) => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const { search, isLoading } = useSearch();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isFocused, setIsFocused] = useState(false);
    const wrapperRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        setResults(search(query));
    }, [query]);

    // Close search on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsFocused(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [wrapperRef]);

    const handleResultClick = (url) => {
        setIsFocused(false);
        setQuery('');
        navigate(url);
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-white/5 bg-background/80 backdrop-blur-xl flex items-center justify-between px-4 lg:px-8">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="p-2 -ml-2 text-gray-400 hover:text-white lg:hidden"
                >
                    <Menu size={20} />
                </button>
                <Link to="/" className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20">
                        <span className="font-bold text-white">B</span>
                    </div>
                    <span className="font-bold text-lg tracking-tight hidden sm:block">BMad Core</span>
                </Link>
            </div>

            <div className="flex-1 max-w-md mx-4 hidden md:block" ref={wrapperRef}>
                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        placeholder={isLoading ? "Indexing content..." : "Search documentation..."}
                        disabled={isLoading}
                        className="w-full bg-surface/50 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-gray-300 focus:outline-none focus:bg-surface focus:boder-primary/50 transition-all placeholder:text-gray-600"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                        {isLoading ? (
                            <Loader2 className="w-4 h-4 text-primary animate-spin" />
                        ) : (
                            <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5 font-mono text-[10px] font-medium text-gray-400 opacity-100">
                                <span className="text-xs">⌘</span>K
                            </kbd>
                        )}
                    </div>

                    {/* Search Results Dropdown */}
                    <AnimatePresence>
                        {isFocused && query.length > 1 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute top-full left-0 right-0 mt-2 bg-[#1e1e1e] border border-white/10 rounded-xl shadow-2xl overflow-hidden max-h-[60vh] overflow-y-auto"
                            >
                                {results.length > 0 ? (
                                    <div className="p-2">
                                        <div className="text-[10px] uppercase font-bold text-gray-500 px-3 py-2">Documentation</div>
                                        {results.map((result, idx) => (
                                            <button
                                                key={`${result.id}-${idx}`}
                                                onClick={() => handleResultClick(result.url)}
                                                className="w-full text-left p-3 rounded-lg hover:bg-white/5 flex items-start gap-3 group transition-colors"
                                            >
                                                <div className="mt-0.5 text-gray-400 group-hover:text-primary">
                                                    {result.type === 'heading' ? <Hash size={14} /> : <FileText size={14} />}
                                                </div>
                                                <div>
                                                    <div className="text-sm font-medium text-gray-200 group-hover:text-white">
                                                        {result.title}
                                                    </div>
                                                    <div className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                                                        <span className="text-primary/70">{result.section}</span> • {result.content}
                                                    </div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-8 text-center text-gray-500 text-sm">
                                        No results found for "{query}"
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <ThemeToggle />
                <a
                    href="https://github.com/bmad-core"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                    <Github size={20} />
                </a>
            </div>

            {/* Scroll Progress Bar */}
            <motion.div
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-secondary origin-left"
                style={{ scaleX }}
            />
        </header>
    );
};

export default TopNavbar;
