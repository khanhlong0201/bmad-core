import { useState, useEffect } from 'react';

// Centralize the file list to ensure it matches ContentPage.jsx
const FILE_MAP = {
    'intro': '/content/bmad_introduction.md',
    'quick-start': '/content/bmad_workspace_cheatsheet.md',
    'structure': '/content/bmad_structure_deepdive.md',
    'ba-guide': '/content/bmad_ba_guide.md',
    'solo-guide': '/content/bmad_solo_workflow.md',
    'team-guide': '/content/bmad_team_collaboration_guide.md',
    'commands': '/content/bmad_command_list.md',
    'anatomy': '/content/bmad_source_anatomy.md',
    'ecosystem': '/content/bmad_file_ecosystem.md',
    'features': '/content/bmad_cool_features.md',
};

// Map IDs to human-readable titles
const TITLES = {
    'intro': 'Introduction',
    'quick-start': 'Quick Start',
    'structure': 'Structure Deep Dive',
    'ba-guide': 'Business Analyst Guide',
    'solo-guide': 'Solo Developer Workflow',
    'team-guide': 'Team Collaboration Guide',
    'commands': 'Command Reference',
    'anatomy': 'Source Code Anatomy',
    'ecosystem': 'File Ecosystem',
    'features': 'Cool Features',
};

export const useSearch = () => {
    const [index, setIndex] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const buildIndex = async () => {
            const newIndex = [];

            const promises = Object.entries(FILE_MAP).map(async ([id, path]) => {
                try {
                    const response = await fetch(path);
                    const text = await response.text();

                    // Simple parsing: split by newlines, look for headings or content
                    // A proper search index might use FlexSearch or Fuse.js, 
                    // but for <20 files, a simple linear string match on sections is fine.

                    // Split content into chunks based on headings for better deep-linking
                    const lines = text.split('\n');
                    let currentSection = TITLES[id];

                    lines.forEach(line => {
                        const headingMatch = line.match(/^(#{1,3})\s+(.*)/);
                        if (headingMatch) {
                            currentSection = headingMatch[2];
                            // Add heading as a search result target
                            newIndex.push({
                                id,
                                title: TITLES[id],
                                section: currentSection,
                                content: currentSection,
                                type: 'heading',
                                url: id === 'intro' ? '/' : `/${id}` // Note: Routing logic might need adjustment
                            });
                        } else if (line.trim().length > 10) {
                            // Add content paragraphs
                            // Only add if it doesn't look like code or metadata
                            if (!line.trim().startsWith('```') && !line.trim().startsWith('import')) {
                                newIndex.push({
                                    id,
                                    title: TITLES[id],
                                    section: currentSection,
                                    content: line.trim(),
                                    type: 'content',
                                    url: id === 'intro' ? '/' : `/${id}`
                                });
                            }
                        }
                    });

                } catch (err) {
                    console.error(`Failed to index ${path}`, err);
                }
            });

            await Promise.all(promises);
            setIndex(newIndex);
            setIsLoading(false);
        };

        buildIndex();
    }, []);

    const search = (query) => {
        if (!query || query.length < 2) return [];

        const lowerQuery = query.toLowerCase();

        // Simple filter
        const results = index.filter(item =>
            item.content.toLowerCase().includes(lowerQuery)
        );

        // Deduplicate chunks from the same section to avoid clutter
        const seen = new Set();
        const uniqueResults = [];

        results.forEach(item => {
            const key = `${item.id}-${item.section}`;
            if (!seen.has(key)) {
                seen.add(key);
                uniqueResults.push(item);
            }
        });

        // Limit results
        return uniqueResults.slice(0, 8);
    };

    return { search, isLoading };
};
