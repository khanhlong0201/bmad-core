import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TableOfContents = () => {
    const [activeId, setActiveId] = useState('');
    const [headings, setHeadings] = useState([]);

    useEffect(() => {
        // Function to find headings
        const updateHeadings = () => {
            const elements = Array.from(document.querySelectorAll('h2, h3'));
            const items = elements.map((elem) => ({
                id: elem.id,
                text: elem.innerText,
                level: Number(elem.tagName.substring(1)),
            }));
            setHeadings(items);
        };

        // Needs a small delay for content to render
        const timeout = setTimeout(updateHeadings, 500);

        // Observer for active section
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: '-100px 0px -66%' }
        );

        const elements = document.querySelectorAll('h2, h3');
        elements.forEach((elem) => observer.observe(elem));

        return () => {
            clearTimeout(timeout);
            observer.disconnect();
        };
    }, []); // Triggers once on mount, but realistically needs to trigger on route change. 
    // Ideally this component should receive content or a key prop to re-run.

    if (headings.length === 0) return null;

    return (
        <div className="hidden xl:block w-64 shrink-0 order-2">
            <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto px-4 py-2">
                <h4 className="text-sm font-semibold text-white mb-4">On this page</h4>
                <nav className="space-y-1">
                    {headings.map((heading, index) => (
                        <a
                            key={index}
                            href={`#${heading.id}`}
                            className={`block text-sm py-1 transition-colors border-l-2 pl-4 ${activeId === heading.id
                                    ? 'border-primary text-primary font-medium'
                                    : 'border-transparent text-gray-500 hover:text-gray-300'
                                }`}
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById(heading.id)?.scrollIntoView({
                                    behavior: 'smooth'
                                });
                                setActiveId(heading.id);
                            }}
                        >
                            {heading.text}
                        </a>
                    ))}
                </nav>
            </div>
        </div>
    );
};

export default TableOfContents;
