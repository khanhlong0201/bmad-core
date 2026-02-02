import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';
import { Check, Copy, Info, AlertTriangle, AlertOctagon, Lightbulb } from 'lucide-react';
import clsx from 'clsx';
import remarkGfm from 'remark-gfm';

const CopyButton = ({ text }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            onClick={handleCopy}
            className="absolute right-3 top-3 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all opacity-0 group-hover:opacity-100 z-10"
            title="Copy code"
        >
            {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
        </button>
    );
};

const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]+/g, '')
        .replace(/--+/g, '-');
};

const Alert = ({ type, children }) => {
    const config = {
        NOTE: { icon: Info, color: "text-blue-400", border: "border-blue-500/20", bg: "bg-blue-500/5" },
        TIP: { icon: Lightbulb, color: "text-emerald-400", border: "border-emerald-500/20", bg: "bg-emerald-500/5" },
        WARNING: { icon: AlertTriangle, color: "text-amber-400", border: "border-amber-500/20", bg: "bg-amber-500/5" },
        CAUTION: { icon: AlertOctagon, color: "text-rose-400", border: "border-rose-500/20", bg: "bg-rose-500/5" },
        IMPORTANT: { icon: Info, color: "text-violet-400", border: "border-violet-500/20", bg: "bg-violet-500/5" },
    };

    const style = config[type] || config.NOTE;
    const Icon = style.icon;

    return (
        <div className={clsx("flex gap-4 p-5 rounded-xl border my-8 items-start shadow-sm", style.bg, style.border)}>
            <div className={clsx("p-2 rounded-lg bg-white/5 shrink-0", style.color)}>
                <Icon size={20} />
            </div>
            <div className="prose prose-sm prose-invert max-w-none text-gray-300 leading-relaxed">
                {children}
            </div>
        </div>
    );
};

const MarkdownRenderer = ({ filePath }) => {
    const [content, setContent] = useState('');

    useEffect(() => {
        fetch(filePath)
            .then(res => res.text())
            .then(text => setContent(text))
            .catch(err => console.error(err));
    }, [filePath]);

    const components = {
        h1: ({ children }) => <h1 id={slugify(children)} className="font-display">{children}</h1>,
        h2: ({ children }) => <h2 id={slugify(children)} className="font-display group flex items-center gap-2">{children}</h2>,
        h3: ({ children }) => <h3 id={slugify(children)} className="font-display">{children}</h3>,
        blockquote: ({ children }) => {
            const text = children?.[1]?.props?.children?.[0];
            if (typeof text === 'string') {
                const match = text.match(/^\[!(NOTE|TIP|WARNING|CAUTION|IMPORTANT)\]/);
                if (match) {
                    const type = match[1];
                    const newChildren = [...children];
                    const firstPConfig = { ...newChildren[1].props };
                    if (firstPConfig.children && firstPConfig.children[0]) {
                        firstPConfig.children = [
                            firstPConfig.children[0].replace(/^\[!(NOTE|TIP|WARNING|CAUTION|IMPORTANT)\]\s*/, ''),
                            ...firstPConfig.children.slice(1)
                        ];
                        newChildren[1] = <p {...firstPConfig}>{firstPConfig.children}</p>;
                    }

                    return <Alert type={type}>{newChildren.slice(1)}</Alert>;
                }
            }
            return <blockquote>{children}</blockquote>;
        },
        pre: ({ children }) => (
            <div className="relative group my-8">
                {/* Mac Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#0f111a] rounded-t-xl border-t border-x border-white/5">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                </div>
                <div className="overflow-x-auto bg-[#0f111a] rounded-b-xl border-b border-x border-white/5 shadow-2xl p-1">
                    {children}
                </div>
            </div>
        ),
        code: ({ node, inline, className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
                <>
                    <CopyButton text={String(children).replace(/\n$/, '')} />
                    <code className={clsx(className, "block p-6 text-[0.9rem] font-mono leading-relaxed !bg-transparent")} {...props}>
                        {children}
                    </code>
                </>
            ) : (
                <code className={clsx(className, "text-primary bg-primary/10 px-1.5 py-0.5 rounded font-mono text-[0.9em]")} {...props}>
                    {children}
                </code>
            );
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="prose prose-invert prose-lg max-w-none 
                 prose-headings:scroll-mt-28
                 prose-h1:text-5xl prose-h1:font-bold prose-h1:tracking-tight prose-h1:mb-12 prose-h1:text-transparent prose-h1:bg-clip-text prose-h1:bg-gradient-to-r prose-h1:from-white prose-h1:via-gray-100 prose-h1:to-gray-400
                 prose-h2:text-3xl prose-h2:font-semibold prose-h2:tracking-tight prose-h2:mt-16 prose-h2:mb-8 prose-h2:text-white prose-h2:pb-4 prose-h2:border-b prose-h2:border-white/5
                 prose-h3:text-2xl prose-h3:font-medium prose-h3:mt-12 prose-h3:mb-6 prose-h3:text-primary/90
                 prose-p:text-gray-300 prose-p:leading-8 prose-p:mb-8
                 prose-a:text-primary prose-a:font-medium prose-a:no-underline prose-a:border-b prose-a:border-primary/30 hover:prose-a:border-primary transition-all
                 prose-strong:text-white prose-strong:font-semibold
                 prose-img:rounded-2xl prose-img:shadow-2xl prose-img:border prose-img:border-white/10 prose-img:my-12
                 prose-ul:list-disc prose-ul:marker:text-primary/50 prose-li:mb-3 prose-li:pl-2
                 prose-blockquote:border-l-4 prose-blockquote:border-primary/50 prose-blockquote:bg-surface/50 prose-blockquote:py-6 prose-blockquote:px-8 prose-blockquote:rounded-r-xl prose-blockquote:not-italic prose-blockquote:text-gray-300 prose-blockquote:my-10"
        >
            <ReactMarkdown components={components} remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
        </motion.div>
    );
};

export default MarkdownRenderer;
