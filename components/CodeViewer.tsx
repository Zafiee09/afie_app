
import React, { useState } from 'react';
import { CodeFile } from '../types';

interface CodeViewerProps {
  phpFiles: CodeFile[];
  sqlFile: CodeFile;
  cssFile: CodeFile;
}

const getLanguageClass = (lang: string) => {
  switch(lang) {
    case 'php': return 'language-php';
    case 'sql': return 'language-sql';
    case 'css': return 'language-css';
    default: return '';
  }
};

export const CodeViewer: React.FC<CodeViewerProps> = ({ phpFiles, sqlFile, cssFile }) => {
  const allFiles = [...phpFiles, sqlFile, cssFile];
  const [activeFile, setActiveFile] = useState<CodeFile>(allFiles[0]);

  return (
    <div className="bg-gray-800 rounded-lg shadow-2xl overflow-hidden border border-gray-700 h-full flex flex-col">
      <div className="bg-gray-900 p-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="h-3 w-3 bg-red-500 rounded-full"></span>
          <span className="h-3 w-3 bg-yellow-400 rounded-full"></span>
          <span className="h-3 w-3 bg-green-500 rounded-full"></span>
        </div>
        <div className="text-gray-400 text-sm font-mono">{activeFile.path}</div>
        <div></div> {/* Spacer */}
      </div>

      <div className="flex-shrink-0 border-b border-gray-700 bg-gray-800">
        <div className="flex space-x-1 overflow-x-auto p-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
          {allFiles.map((file) => (
            <button
              key={file.name}
              onClick={() => setActiveFile(file)}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeFile.name === file.name
                  ? 'bg-teal-500 text-white'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              {file.name}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-grow overflow-auto p-1">
        <pre className="h-full w-full">
          <code className={`font-mono text-sm block p-4 h-full ${getLanguageClass(activeFile.language)}`}>
            {activeFile.content.trim()}
          </code>
        </pre>
      </div>
    </div>
  );
};
