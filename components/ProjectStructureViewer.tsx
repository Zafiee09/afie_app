
import React from 'react';
import { StructureNode } from '../types';

interface ProjectStructureViewerProps {
  structure: StructureNode;
}

const FolderIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-sky-500 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
    <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
  </svg>
);

const FileIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-slate-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
  </svg>
);

const renderNode = (node: StructureNode, level: number = 0) => {
  const isFolder = node.type === 'folder';
  return (
    <div key={node.name} style={{ paddingLeft: `${level * 20}px` }}>
      <div className="flex items-center py-1">
        {isFolder ? <FolderIcon /> : <FileIcon />}
        <span className="font-inter text-sm">{node.name}</span>
      </div>
      {isFolder && node.children && (
        <div>
          {node.children.map(child => renderNode(child, level + 1))}
        </div>
      )}
    </div>
  );
};

export const ProjectStructureViewer: React.FC<ProjectStructureViewerProps> = ({ structure }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h3 className="text-lg font-semibold mb-4 border-b pb-2">Project Structure</h3>
      {renderNode(structure)}
    </div>
  );
};
