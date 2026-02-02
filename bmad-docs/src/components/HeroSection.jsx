import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal, Sparkles, Zap, Layers } from 'lucide-react';

export const HeroSection = () => {
    return (
        <section className="relative pt-32 pb-32 overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-50" />
            
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] mix-blend-screen animate-pulse-slow" />
                <div className="absolute top-[20%] right-[5%] w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[90px] mix-blend-screen animate-float" />
                <div className="absolute bottom-[-10%] left-[30%] w-[600px] h-[300px] bg-accent/10 rounded-full blur-[120px] mix-blend-screen" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/30 bg-primary/5 text-primary-foreground text-sm font-medium mb-8 shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all cursor-default">
                        <Sparkles className="w-4 h-4 text-accent animate-pulse" />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 to-white">The Future of Agentic Development</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-8 leading-tight">
                        <span className="text-white drop-shadow-2xl">
                            Build with
                        </span>
                        <br />
                        <span className="text-gradient-primary drop-shadow-lg">
                            Superintelligence
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
                        BMad Protocol transforms vague ideas into <span className="text-gray-200 font-medium">production-ready code</span> using a swarm of autonomous agents.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                        <Link
                            to="/quick-start"
                            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white rounded-full font-semibold transition-all shadow-[0_0_30px_-5px_rgba(99,102,241,0.6)] hover:shadow-[0_0_50px_-10px_rgba(168,85,247,0.7)] hover:-translate-y-1 flex items-center justify-center gap-3 group"
                        >
                            <Zap className="w-5 h-5 fill-current" />
                            Start Building
                        </Link>

                        <Link
                            to="/commands"
                            className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/10 text-white rounded-full font-medium transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3 hover:-translate-y-1"
                        >
                            <Terminal className="w-5 h-5 text-gray-300" />
                            Documentation
                        </Link>
                    </div>
                </motion.div>

                {/* Features Highlights */}
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20"
                >
                    {[
                        { icon: Layers, title: "Modular Architecture", desc: "Pluggable agent workflows" },
                        { icon: Zap, title: "Lightning Fast", desc: "From idea to code in minutes" },
                        { icon: Terminal, title: "CLI Native", desc: "Seamless developer experience" }
                    ].map((feature, idx) => (
                        <div key={idx} className="glass-card hover:glass-card-hover p-6 rounded-2xl text-left">
                            <feature.icon className="w-8 h-8 text-primary mb-4" />
                            <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                            <p className="text-gray-400 text-sm">{feature.desc}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Code Preview Placeholder */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="mt-20 glass rounded-xl border-white/10 p-2 max-w-4xl mx-auto shadow-2xl relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="bg-[#0B0C15] rounded-lg p-6 font-mono text-left text-sm md:text-base overflow-x-auto relative">
                        <div className="flex gap-2 mb-4">
                            <div className="w-3 h-3 rounded-full bg-red-500/80" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                            <div className="w-3 h-3 rounded-full bg-green-500/80" />
                        </div>
                        <div className="space-y-3">
                            <div className="flex gap-2">
                                <span className="text-pink-500">➜</span>
                                <span className="text-cyan-300">~</span>
                                <span className="text-gray-400">$ bmad create my-app</span>
                            </div>
                            <div className="text-emerald-400 pl-4">✔ Initializing project structure...</div>
                            <div className="text-emerald-400 pl-4">✔ Spawning agent swarm...</div>
                            <div className="text-blue-400 pl-4 flex gap-2">
                                <span>➜</span>
                                <span className="underline decoration-blue-500/30">App is ready at http://localhost:3000</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
