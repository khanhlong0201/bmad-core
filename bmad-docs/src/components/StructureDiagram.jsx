import { motion } from 'framer-motion';

const Node = ({ label, type = 'default', children }) => (
    <div className={`
        flex flex-col items-center bg-surface border border-white/10 rounded-lg p-3 min-w-[120px] relative z-10
        ${type === 'root' ? 'border-primary/50 bg-primary/10 shadow-lg shadow-primary/10' : ''}
    `}>
        <span className="text-sm font-mono font-medium">{label}</span>
        {children}
    </div>
);

const Connection = () => (
    <div className="h-8 w-px bg-white/10 my-1"></div>
);

const StructureDiagram = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 bg-black/20 rounded-xl border border-white/5 my-8 flex justify-center overflow-x-auto"
        >
            <div className="flex flex-col items-center">
                <Node label="bmad-core" type="root" />
                <Connection />

                <div className="flex gap-8 items-start relative px-10">
                    {/* Horizontal Connector Line */}
                    <div className="absolute top-0 left-20 right-20 h-px bg-white/10 -translate-y-[1px]" />

                    {/* Branch 1 */}
                    <div className="flex flex-col items-center">
                        <div className="h-4 w-px bg-white/10" />
                        <Node label=".agent/">
                            <div className="text-[10px] text-gray-500 mt-1">Workflows</div>
                        </Node>
                    </div>

                    {/* Branch 2 */}
                    <div className="flex flex-col items-center">
                        <div className="h-4 w-px bg-white/10" />
                        <Node label="skills/">
                            <div className="text-[10px] text-gray-500 mt-1">Tools</div>
                        </Node>
                    </div>

                    {/* Branch 3 */}
                    <div className="flex flex-col items-center">
                        <div className="h-4 w-px bg-white/10" />
                        <Node label="brain/">
                            <div className="text-[10px] text-gray-500 mt-1">Memory</div>
                        </Node>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default StructureDiagram;
