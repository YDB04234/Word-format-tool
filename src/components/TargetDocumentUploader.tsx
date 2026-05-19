import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';
import { UploadedDocument } from '../types';

interface TargetDocumentUploaderProps {
  onUpload: (documents: UploadedDocument[]) => void;
  documents: UploadedDocument[];
  onRemove: (id: string) => void;
  disabled?: boolean;
}

export default function TargetDocumentUploader({ 
  onUpload, 
  documents,
  onRemove,
  disabled = false 
}: TargetDocumentUploaderProps) {
  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;

    const newDocuments: UploadedDocument[] = acceptedFiles.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: file.name,
      file,
      originalHtml: '',
      status: 'pending' as const,
    }));

    onUpload(newDocuments);
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    multiple: true,
    disabled,
  });

  return (
    <div>
      <div
        {...getRootProps()}
        onClick={(e) => e.stopPropagation()}
        className={`
          border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
          transition-all duration-300 ease-out
          ${isDragActive 
            ? 'border-emerald-500 bg-emerald-50' 
            : 'border-slate-300 hover:border-emerald-400 hover:bg-slate-50'
          }
          ${disabled ? 'pointer-events-none opacity-60' : ''}
        `}
      >
        <input {...getInputProps()} onClick={(e) => e.stopPropagation()} />
        
        <div className="flex flex-col items-center gap-3">
          <div
            className={`
              w-16 h-16 rounded-full flex items-center justify-center
              ${isDragActive ? 'bg-emerald-500' : 'bg-slate-200'}
              transition-colors duration-300
            `}
          >
            <Upload className={`w-8 h-8 ${isDragActive ? 'text-white' : 'text-slate-500'}`} />
          </div>
          
          <div>
            <p className="text-base font-medium text-slate-700">
              {isDragActive ? '释放以上传目标文档' : '上传要排版的Word文档'}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              {disabled ? '请先上传参考模板' : '将按照参考模板的样式进行排版'}
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {documents.length > 0 && (
          <motion.div
            className="mt-4 space-y-3"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <p className="text-sm font-medium text-slate-700">
              已选择 {documents.length} 个文档：
            </p>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {documents.map((doc, index) => (
                <motion.div
                  key={doc.id}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="flex items-center gap-3 flex-1">
                    {doc.status === 'completed' ? (
                      <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    ) : doc.status === 'error' ? (
                      <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                    ) : (
                      <FileText className="w-5 h-5 text-slate-400 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-700 truncate">{doc.name}</p>
                      <p className="text-xs text-slate-500">
                        {doc.status === 'pending' && '等待处理...'}
                        {doc.status === 'processing' && '处理中...'}
                        {doc.status === 'completed' && '已处理'}
                        {doc.status === 'error' && (doc.error || '处理失败')}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove(doc.id);
                    }}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
