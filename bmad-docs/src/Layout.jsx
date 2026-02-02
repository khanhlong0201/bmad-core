import { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { BookOpen, Command, Terminal, Users, Cpu, Star } from 'lucide-react';
import clsx from 'clsx';
import TopNavbar from './components/TopNavbar';
import TableOfContents from './components/TableOfContents';

const SidebarItem = ({ to, icon: Icon, children }) => (
    <NavLink to={to}>
        {({ isActive }) => (
            <div
                className={clsx(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group text-sm font-medium border relative overflow-hidden",
                    isActive
                        ? "bg-primary/10 text-primary border-primary/20 shadow-md shadow-primary/5"
                        : "text-gray-400 border-transparent hover:bg-white/5 hover:text-white hover:border-white/5"
                )}
            >
                <Icon className={clsx("w-4 h-4 transition-colors z-10", isActive ? "text-primary" : "group-hover:text-white")} />
                <span className="z-10">{children}</span>
                {isActive && (
                    <motion.div
                        layoutId="sidebar-active"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-primary"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    />
                )}
            </div>
        )}
    </NavLink>
);

import Breadcrumbs from './components/Breadcrumbs';
import { AnimatePresence, motion } from 'framer-motion';

const Layout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();

    // Check if we are on the home page to conditionally render layout elements if desired
    const isHome = location.pathname === '/';

    // Close mobile sidebar on route change
    useEffect(() => {
        setIsSidebarOpen(false);
    }, [location]);

    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 font-sans">
            {/* Background Gradient Mesh - Enhanced */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[150px] animate-pulse-slow opacity-60" />
                <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[150px] animate-float opacity-50" />
                <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[150px] animate-pulse-slow opacity-40" style={{ animationDelay: '2s' }} />
                <div className="absolute inset-0 bg-grid-pattern opacity-[0.15]" />
            </div>

            <TopNavbar onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />

            <div className="pt-16 max-w-[1600px] mx-auto flex items-start">
                {/* Left Sidebar - Navigation */}
                <aside
                    className={clsx(
                        "fixed inset-y-0 left-0 z-40 w-72 bg-background/80 backdrop-blur-xl border-r border-white/5 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:bg-transparent lg:border-r-0 overflow-y-auto scrollbar-hide",
                        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
                    )}
                >
                    <nav className="p-4 space-y-1">
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 px-4 mt-6 font-mono opacity-70">Start</div>
                        <SidebarItem to="/" icon={Star}>Introduction</SidebarItem>
                        <SidebarItem to="/quick-start" icon={Terminal}>Quick Start</SidebarItem>
                        <SidebarItem to="/structure" icon={Cpu}>Structure Deep Dive</SidebarItem>

                        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 px-4 mt-10 font-mono opacity-70">Guides</div>
                        <SidebarItem to="/role/ba" icon={BookOpen}>For Business Analysts</SidebarItem>
                        <SidebarItem to="/role/solo" icon={Terminal}>For Solo Devs</SidebarItem>
                        <SidebarItem to="/role/team" icon={Users}>For Teams</SidebarItem>

                        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 px-4 mt-10 font-mono opacity-70">Reference</div>
                        <SidebarItem to="/commands" icon={Command}>Command List</SidebarItem>
                        <SidebarItem to="/anatomy" icon={Cpu}>Source Code Anatomy</SidebarItem>
                        <SidebarItem to="/ecosystem" icon={BookOpen}>File Ecosystem</SidebarItem>
                        <SidebarItem to="/features" icon={Star}>Cool Features</SidebarItem>
                    </nav>
                </aside>

                {/* Overlay for mobile sidebar */}
                {isSidebarOpen && (
                    <div
                        className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}

                {/* Main Content Area */}
                <main className={clsx("flex-1 min-w-0 px-4 py-8 lg:px-10 lg:py-12 relative z-10", isHome ? "lg:pr-8" : "")}>
                    <div className="max-w-4xl mx-auto">
                        {!isHome && <Breadcrumbs />}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={location.pathname}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Outlet />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </main>

                {/* Right Sidebar - Table of Contents (Only on Docs pages, not necessarily Home) */}
                {!isHome && <TableOfContents />}
            </div>
        </div>
    );
};

export default Layout;
