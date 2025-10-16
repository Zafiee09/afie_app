
import React from 'react';

interface DeploymentGuideProps {
  readmeContent: string;
}

const InfoIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-teal-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);


// Fix: Replaced JSX.Element with React.ReactElement to resolve namespace error and corrected newline parsing logic.
const parseMarkdown = (content: string): React.ReactElement[] => {
  const lines = content.split('\n');
  const elements: React.ReactElement[] = [];
  let inCodeBlock = false;
  let codeBlockContent = '';

  lines.forEach((line, index) => {
    if (line.startsWith('```')) {
      if (inCodeBlock) {
        elements.push(
          <pre key={`code-${index}`} className="bg-gray-800 text-white p-4 rounded-md my-4 overflow-x-auto">
            <code className="font-mono text-sm">{codeBlockContent.trim()}</code>
          </pre>
        );
        codeBlockContent = '';
      }
      inCodeBlock = !inCodeBlock;
      return;
    }

    if (inCodeBlock) {
      codeBlockContent += line + '\n';
      return;
    }

    if (line.startsWith('# ')) {
      elements.push(<h2 key={index} className="text-2xl font-bold mt-6 mb-3 border-b pb-2">{line.substring(2)}</h2>);
    } else if (line.startsWith('## ')) {
      elements.push(<h3 key={index} className="text-xl font-semibold mt-5 mb-2">{line.substring(3)}</h3>);
    } else if (line.startsWith('### ')) {
      elements.push(<h4 key={index} className="text-lg font-semibold mt-4 mb-2">{line.substring(4)}</h4>);
    } else if (line.startsWith('- ')) {
      elements.push(<li key={index} className="ml-5 list-disc">{line.substring(2)}</li>);
    } else if (line.trim() === '---') {
       elements.push(<hr key={index} className="my-6 border-gray-300" />);
    } else if (line.trim() !== '') {
      elements.push(<p key={index} className="my-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: line.replace(/`(.*?)`/g, '<code class="bg-gray-200 text-red-600 font-mono px-1 rounded text-sm">$1</code>') }} />);
    }
  });

  return elements;
};

export const DeploymentGuide: React.FC<DeploymentGuideProps> = ({ readmeContent }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div className="flex items-center mb-4 border-b pb-2">
        <InfoIcon />
        <h3 className="text-lg font-semibold">Deployment & Setup Guide</h3>
      </div>
      <div className="prose prose-sm max-w-none">
        {parseMarkdown(readmeContent)}
      </div>
    </div>
  );
};
