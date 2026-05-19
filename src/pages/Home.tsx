import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BookOpen, Wand2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TemplateSelector from '../components/TemplateSelector';
import ReferenceTemplateUploader from '../components/ReferenceTemplateUploader';
import TargetDocumentUploader from '../components/TargetDocumentUploader';
import { useAppStore } from '../store/useAppStore';
import { parseDocument } from '../utils/documentParser';
import { extractStylesFromDocx } from '../utils/styleExtractor';
import { applyTemplateStyles } from '../utils/styleApplicator';
import { UploadedDocument, ReferenceTemplate } from '../types';
import { ExtractedStyles } from '../utils/styleExtractor';

type FormatMode = 'preset' | 'reference';

export default function Home() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<FormatMode>('reference');
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [referenceTemplate, setReferenceTemplate] = useState<ReferenceTemplate | null>(null);
  const [extractedStyles, setExtractedStyles] = useState<ExtractedStyles | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    templates,
    selectedTemplateId,
    selectTemplate,
    formatRules,
    addDocument,
  } = useAppStore();

  const handleTemplateUpload = async (template: ReferenceTemplate) => {
    try {
      const styles = await extractStylesFromDocx(template.file);
      setReferenceTemplate(template);
      setExtractedStyles(styles);
    } catch (error) {
      console.error('样式提取失败:', error);
    }
  };

  const handleDocumentUpload = async (newDocs: UploadedDocument[]) => {
    setDocuments(prev => [...prev, ...newDocs]);
  };

  const handleRemoveDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  const handleFormat = async () => {
    if (documents.length === 0) return;

    setIsProcessing(true);

    try {
      for (let i = 0; i < documents.length; i++) {
        const doc = documents[i];
        
        const parsed = await parseDocument(doc.file);
        
        let formattedHtml: string;
        if (mode === 'reference' && extractedStyles) {
          formattedHtml = applyTemplateStyles(parsed, extractedStyles);
        } else {
          const formatted = applyPresetFormat(parsed.html, formatRules);
          formattedHtml = formatted;
        }
        
        const updatedDoc = { 
          ...doc, 
          originalHtml: parsed.html, 
          formattedHtml, 
          status: 'completed' as const 
        };
        
        setDocuments(prev => prev.map(d => d.id === doc.id ? updatedDoc : d));
        addDocument(updatedDoc);
      }

      setTimeout(() => {
        navigate('/editor');
      }, 500);
    } catch (error) {
      console.error('排版失败:', error);
      setDocuments(prev => prev.map(d => 
        d.status === 'pending' 
          ? { ...d, status: 'error' as const, error: '处理失败' }
          : d
      ));
    } finally {
      setIsProcessing(false);
    }
  };

  const canStartFormat = mode === 'preset' || (mode === 'reference' && referenceTemplate && documents.length > 0);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-primary-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <motion.div
          className="max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-10">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-5"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Sparkles className="w-4 h-4" />
              <span>智能排版 · 精准匹配</span>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Word文档自动排版
            </h1>
            <p className="text-lg text-slate-600 mb-2">
              支持参考模板智能匹配，让排版更精准
            </p>
          </div>

          <div className="mb-8">
            <div className="flex justify-center gap-4 mb-6">
              <button
                onClick={() => setMode('reference')}
                className={`
                  relative px-6 py-3 rounded-xl font-medium transition-all duration-300
                  ${mode === 'reference'
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                  }
                `}
              >
                <span className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  参考模板排版
                </span>
              </button>
              
              <button
                onClick={() => setMode('preset')}
                className={`
                  relative px-6 py-3 rounded-xl font-medium transition-all duration-300
                  ${mode === 'preset'
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                  }
                `}
              >
                <span className="flex items-center gap-2">
                  <Wand2 className="w-5 h-5" />
                  预设模板排版
                </span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {mode === 'reference' ? (
              <motion.div
                key="reference-mode"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
                  <h2 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                    第一步：上传参考模板
                  </h2>
                  <p className="text-slate-600 mb-4">
                    上传一个已经排版好的Word文档作为参考，系统会提取其排版样式
                  </p>
                  <ReferenceTemplateUploader
                    onUpload={handleTemplateUpload}
                    currentTemplate={referenceTemplate}
                    onRemove={() => {
                      setReferenceTemplate(null);
                      setExtractedStyles(null);
                    }}
                  />
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
                  <h2 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                    第二步：上传要排版的文档
                  </h2>
                  <p className="text-slate-600 mb-4">
                    上传需要排版的Word文档，将自动按照参考模板的样式进行排版
                  </p>
                  <TargetDocumentUploader
                    onUpload={handleDocumentUpload}
                    documents={documents}
                    onRemove={handleRemoveDocument}
                    disabled={!referenceTemplate}
                  />
                </div>

                <div className="text-center">
                  <button
                    onClick={handleFormat}
                    disabled={!canStartFormat || isProcessing}
                    className={`
                      inline-flex items-center gap-3 px-10 py-4 rounded-xl font-medium text-lg
                      transition-all duration-300
                      ${canStartFormat && !isProcessing
                        ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }
                    `}
                  >
                    {isProcessing ? (
                      <>
                        <motion.div
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        />
                        <span>正在排版...</span>
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-6 h-6" />
                        <span>开始智能排版</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="preset-mode"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
                  <h2 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                    选择预设模板
                  </h2>
                  <TemplateSelector
                    templates={templates}
                    selectedId={selectedTemplateId}
                    onSelect={selectTemplate}
                  />
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
                  <h2 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                    上传要排版的文档
                  </h2>
                  <TargetDocumentUploader
                    onUpload={handleDocumentUpload}
                    documents={documents}
                    onRemove={handleRemoveDocument}
                    disabled={false}
                  />
                </div>

                <div className="text-center">
                  <button
                    onClick={handleFormat}
                    disabled={documents.length === 0 || isProcessing}
                    className={`
                      inline-flex items-center gap-3 px-10 py-4 rounded-xl font-medium text-lg
                      transition-all duration-300
                      ${documents.length > 0 && !isProcessing
                        ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }
                    `}
                  >
                    {isProcessing ? (
                      <>
                        <motion.div
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        />
                        <span>正在排版...</span>
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-6 h-6" />
                        <span>开始排版</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {[
              { 
                title: '参考模板排版', 
                desc: '上传参考文档，精准复制排版样式',
                icon: BookOpen,
                color: 'from-blue-500 to-indigo-600'
              },
              { 
                title: '批量处理', 
                desc: '一次处理多个文档，效率翻倍',
                icon: Wand2,
                color: 'from-emerald-500 to-teal-600'
              },
              { 
                title: '实时预览', 
                desc: '排版效果即时呈现，所见即所得',
                icon: Sparkles,
                color: 'from-purple-500 to-pink-600'
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}

function applyPresetFormat(html: string, rules: any): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const body = doc.body;
  
  body.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((heading) => {
    const level = parseInt(heading.tagName.charAt(1));
    const size = level === 1 ? rules.titleFontSizes.h1 : level === 2 ? rules.titleFontSizes.h2 : rules.titleFontSizes.h3;
    (heading as HTMLElement).style.cssText = `
      font-family: ${rules.titleFontFamily}, sans-serif;
      font-size: ${size}px;
      font-weight: bold;
      margin-top: ${level === 1 ? '24px' : '16px'};
      margin-bottom: 12px;
    `;
  });
  
  body.querySelectorAll('p').forEach((paragraph) => {
    const element = paragraph as HTMLElement;
    element.style.cssText = `
      font-family: ${rules.fontFamily}, serif;
      font-size: ${rules.fontSize}pt;
      line-height: ${rules.lineSpacing};
      margin-bottom: ${rules.paragraphSpacing}px;
      text-indent: ${rules.firstLineIndent ? '2em' : '0'};
    `;
  });
  
  return body.innerHTML;
}
