import { motion } from 'framer-motion';
import { Layers, Zap, Users, Code, Box, Wand2 } from 'lucide-react';

const features = [
    {
        icon: Users,
        title: "Role-Based Agents",
        desc: "Specialized agents for BA, Dev, and QA roles working together harmoniously."
    },
    {
        icon: Zap,
        title: "Rapid Prototyping",
        desc: "Go from text description to functional MVP in minutes, not days."
    },
    {
        icon: Layers,
        title: "Scalable Architecture",
        desc: "Built on a modular core that grows with your application complexities."
    },
    {
        icon: Code,
        title: "Clean Code",
        desc: "Generates maintainable, human-readable code that adheres to best practices."
    },
    {
        icon: Box,
        title: "Micro-Frontends",
        desc: "Support for distributed systems and micro-frontend architectures out of the box."
    },
    {
        icon: Wand2,
        title: "AI-Powered Diagrams",
        desc: "Automatically generate architecture diagrams and flowcharts from your code."
    }
];

import SpotlightCard from './SpotlightCard';

const FeatureCard = ({ feature, index }) => {
    const Icon = feature.icon;
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
        >
            <SpotlightCard className="h-full p-8 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                    <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
                    {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                    {feature.desc}
                </p>
            </SpotlightCard>
        </motion.div>
    );
};

export const FeaturesSection = () => {
    return (
        <section className="py-24 px-6 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Why <span className="text-gradient-primary">BMad Protocol?</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        The most advanced agentic framework designed for modern software engineering teams.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} feature={feature} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};
