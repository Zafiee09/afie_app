
export interface CodeFile {
  name: string;
  path: string;
  language: 'php' | 'sql' | 'css' | 'markdown';
  content: string;
}

export interface StructureNode {
  name: string;
  type: 'folder' | 'file';
  children?: StructureNode[];
}
