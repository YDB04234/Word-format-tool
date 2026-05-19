export interface UploadedDocument {
  id: string;
  name: string;
  file: File;
  originalHtml: string;
  formattedHtml?: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  error?: string;
}

export interface ReferenceTemplate {
  id: string;
  name: string;
  file: File;
  previewHtml?: string;
  styleInfo?: {
    fontFamily: string;
    fontSize: number;
    lineSpacing: number;
    paragraphSpacing: number;
    headingStyles: string;
  };
}

export interface FormatRules {
  fontFamily: string;
  fontSize: number;
  titleFontFamily: string;
  titleFontSizes: {
    h1: number;
    h2: number;
    h3: number;
  };
  lineSpacing: number;
  paragraphSpacing: number;
  firstLineIndent: boolean;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  rules: FormatRules;
  preview?: string;
}

export type ProcessingStatus = 'idle' | 'processing' | 'success' | 'error';
export type FormatMode = 'preset' | 'reference';

export interface AppState {
  documents: UploadedDocument[];
  currentDocumentId: string | null;
  formatRules: FormatRules;
  templates: Template[];
  processingStatus: ProcessingStatus;
  selectedTemplateId: string | null;
  referenceTemplate: ReferenceTemplate | null;
  formatMode: FormatMode;
  
  addDocument: (doc: UploadedDocument) => void;
  removeDocument: (id: string) => void;
  updateDocument: (id: string, updates: Partial<UploadedDocument>) => void;
  setCurrentDocument: (id: string | null) => void;
  setFormatRules: (rules: Partial<FormatRules>) => void;
  setProcessingStatus: (status: ProcessingStatus) => void;
  selectTemplate: (id: string) => void;
  setReferenceTemplate: (template: ReferenceTemplate | null) => void;
  setFormatMode: (mode: FormatMode) => void;
  reset: () => void;
}

export interface DocumentStructure {
  type: 'heading' | 'paragraph' | 'list' | 'table' | 'image';
  level?: number;
  content: string;
  html: string;
}

export interface ParsedDocument {
  html: string;
  structure: DocumentStructure[];
  metadata: {
    wordCount: number;
    paragraphCount: number;
    headingCount: number;
  };
}
