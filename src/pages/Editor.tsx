import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, RotateCcw, FileText } from 'lucide-react';
import Header from '../components/Header';
import DocumentPreview from '../components/DocumentPreview';
import ProcessingStatus from '../components/ProcessingStatus';
import { useAppStore } from '../store/useAppStore';
import { formatDocument } from '../utils/formatter';
import { generateDocx, downloadFile } from '../utils/downloadHelper';
import { UploadedDocument } from '../types';

export default function Editor() {
  const navigate = useNavigate();
  const {
    documents,
    currentDocumentId,
    formatRules,
    processingStatus,
    setCurrentDocument,
    removeDocument,
    reset,
  } = useAppStore();

  const [formattedHtml, setFormattedHtml] = useState<string>('');

  const currentDoc = documents.find(d => d.id === currentDocumentId) || documents[0];

  useEffect(() => {
    if (currentDoc?.originalHtml && !currentDoc.formattedHtml) {
      const formatted = formatDocument(
        { html: currentDoc.originalHtml, structure: [], metadata: { wordCount: 0, paragraphCount: 0, headingCount: 0 } },
        formatRules
      );
      setFormattedHtml(formatted);
    } else if (currentDoc?.formattedHtml) {
      setFormattedHtml(currentDoc.formattedHtml);
    }
  }, [currentDoc, formatRules]);

  const handleDownload = async () => {
    if (!currentDoc) return;

    const htmlToDownload = currentDoc.formattedHtml || formattedHtml;
    if (!htmlToDownload) return;

    try {
      const blob = await generateDocx(htmlToDownload, currentDoc.name, formatRules);
      const newName = currentDoc.name.replace('.docx', '_formatted.docx');
      downloadFile(blob, newName);
    } catch (error) {
      console.error('下载失败:', error);
    }
  };

  const handleReset = () => {
    if (window.confirm('确定要清空所有文档吗？')) {
      reset();
      navigate('/');
    }
  };

  if (documents.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600 mb-4">暂无文档，请先上传文档</p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              返回首页
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-primary-600 hover:bg-white rounded-lg transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>返回</span>
              </button>
              
              <div>
                <h1 className="text-xl font-semibold text-slate-800">
                  {currentDoc?.name || '文档预览'}
                </h1>
                <p className="text-sm text-slate-500">
                  {documents.length} 个文档已处理
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ProcessingStatus status={processingStatus} />
              
              <button
                onClick={handleDownload}
                disabled={!currentDoc}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>下载</span>
              </button>
              
              <button
                onClick={handleReset}
                className="p-2 text-slate-600 hover:text-red-600 hover:bg-white rounded-lg transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white rounded-xl border border-slate-200 p-4">
                <h3 className="text-sm font-semibold text-slate-700 mb-4">
                  文档列表
                </h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {documents.map((doc, index) => (
                    <motion.div
                      key={doc.id}
                      className={`
                        p-3 rounded-lg cursor-pointer transition-all
                        ${currentDocumentId === doc.id || (!currentDocumentId && index === 0)
                          ? 'bg-primary-50 border border-primary-200'
                          : 'bg-slate-50 hover:bg-slate-100'
                        }
                      `}
                      onClick={() => setCurrentDocument(doc.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <FileText className={`w-4 h-4 flex-shrink-0 ${doc.status === 'completed' ? 'text-emerald-500' : 'text-slate-400'}`} />
                          <span className="text-sm text-slate-700 truncate">{doc.name}</span>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeDocument(doc.id);
                          }}
                          className="p-1 text-slate-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ×
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <DocumentPreview
                originalHtml={currentDoc?.originalHtml || ''}
                formattedHtml={formattedHtml}
                showComparison={true}
              />
            </motion.div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
