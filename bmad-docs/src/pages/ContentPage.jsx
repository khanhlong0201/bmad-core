import MarkdownRenderer from '../components/MarkdownRenderer';

// Mapping of routes to file paths
// NOTE: Files must be in /public/content/
const fileMap = {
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

import StructureDiagram from '../components/StructureDiagram';

const ContentPage = ({ docId }) => {
    const filePath = fileMap[docId];

    if (!filePath) {
        return <div className="text-red-500">Document not found: {docId}</div>;
    }

    return (
        <div className="space-y-8">
            {docId === 'structure' && <StructureDiagram />}
            <MarkdownRenderer filePath={filePath} />
        </div>
    );
};

export default ContentPage;
