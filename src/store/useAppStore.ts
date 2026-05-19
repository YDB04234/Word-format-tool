import { create } from 'zustand';
import { AppState, FormatRules, Template, UploadedDocument, ReferenceTemplate, FormatMode, ProcessingStatus } from '../types';

const defaultFormatRules: FormatRules = {
  fontFamily: '思源黑体',
  fontSize: 12,
  titleFontFamily: '思源黑体',
  titleFontSizes: {
    h1: 22,
    h2: 18,
    h3: 16,
  },
  lineSpacing: 1.5,
  paragraphSpacing: 8,
  firstLineIndent: true,
};

const defaultTemplates: Template[] = [
  {
    id: 'academic',
    name: '学术论文',
    description: '适合学术论文和专业文档',
    rules: {
      fontFamily: 'Times New Roman',
      fontSize: 12,
      titleFontFamily: '黑体',
      titleFontSizes: { h1: 22, h2: 18, h3: 16 },
      lineSpacing: 2.0,
      paragraphSpacing: 12,
      firstLineIndent: true,
    },
  },
  {
    id: 'official',
    name: '正式公文',
    description: '适合政府和企业正式文档',
    rules: {
      fontFamily: '仿宋',
      fontSize: 14,
      titleFontFamily: '方正小标宋简体',
      titleFontSizes: { h1: 22, h2: 18, h3: 16 },
      lineSpacing: 1.5,
      paragraphSpacing: 8,
      firstLineIndent: true,
    },
  },
  {
    id: 'modern',
    name: '现代简约',
    description: '简洁现代，适合日常办公',
    rules: {
      fontFamily: '思源黑体',
      fontSize: 12,
      titleFontFamily: '思源黑体',
      titleFontSizes: { h1: 24, h2: 20, h3: 16 },
      lineSpacing: 1.8,
      paragraphSpacing: 10,
      firstLineIndent: false,
    },
  },
];

export const useAppStore = create<AppState>((set) => ({
  documents: [],
  currentDocumentId: null,
  formatRules: defaultFormatRules,
  templates: defaultTemplates,
  processingStatus: 'idle' as ProcessingStatus,
  selectedTemplateId: null,
  referenceTemplate: null,
  formatMode: 'preset' as FormatMode,
  
  addDocument: (doc: UploadedDocument) => 
    set((state) => ({ 
      documents: [...state.documents, doc],
      currentDocumentId: doc.id 
    })),
  
  removeDocument: (id: string) => 
    set((state) => ({
      documents: state.documents.filter(d => d.id !== id),
      currentDocumentId: state.currentDocumentId === id 
        ? (state.documents[0]?.id || null)
        : state.currentDocumentId
    })),
  
  updateDocument: (id: string, updates: Partial<UploadedDocument>) => 
    set((state) => ({
      documents: state.documents.map(d => 
        d.id === id ? { ...d, ...updates } : d
      )
    })),
  
  setCurrentDocument: (id: string | null) => 
    set({ currentDocumentId: id }),
  
  setFormatRules: (rules: Partial<FormatRules>) => 
    set((state) => ({
      formatRules: { ...state.formatRules, ...rules }
    })),
  
  setProcessingStatus: (status: ProcessingStatus) => 
    set({ processingStatus: status }),
  
  selectTemplate: (id: string) => 
    set((state) => {
      const template = state.templates.find(t => t.id === id);
      return {
        selectedTemplateId: id,
        formatRules: template ? template.rules : state.formatRules
      };
    }),
  
  setReferenceTemplate: (template: ReferenceTemplate | null) => 
    set({ referenceTemplate: template }),
  
  setFormatMode: (mode: FormatMode) => 
    set({ formatMode: mode }),
  
  reset: () => 
    set({
      documents: [],
      currentDocumentId: null,
      formatRules: defaultFormatRules,
      processingStatus: 'idle' as ProcessingStatus,
      selectedTemplateId: null,
      referenceTemplate: null,
      formatMode: 'preset' as FormatMode,
    }),
}));
