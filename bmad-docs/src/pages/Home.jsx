import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Terminal, ArrowRight } from 'lucide-react';

const Card = ({ title, desc, to }) => (
    <Link to={to} className="group p-6 bg-surface/30 border border-white/5 rounded-2xl hover:bg-surface/50 hover:border-primary/30 transition-all duration-300">
        <h3 className="text-lg font-bold text-white group-hover:text-primary mb-2 transition-colors">{title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
    </Link>
);

import { HeroSection } from '../components/HeroSection';
import { FeaturesSection } from '../components/FeaturesSection';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <HeroSection />
            <FeaturesSection />

            {/* Footer / Call to Action at the bottom */}
            <section className="py-20 text-center relative z-10">
                <div className="absolute inset-0 bg-primary/5 blur-[100px] pointer-events-none" />
                <h2 className="text-3xl font-bold mb-4">Ready to revolutionize your workflow?</h2>
                <p className="text-gray-400 mb-8">Join the community of developers building with BMad Protocol.</p>
                <a href="https://github.com/bmad-core" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-3 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-colors">
                    View on GitHub
                </a>
            </section>
        </div>
    );
};

export default Home;
