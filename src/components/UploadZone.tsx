import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { UploadedDocument } from '../types';

interface UploadZoneProps {
  onUpload: (documents: UploadedDocument[]) => void;
}

export default function UploadZone({ onUpload }: UploadZoneProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const documents: UploadedDocument[] = acceptedFiles.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: file.name,
      file,
      originalHtml: '',
      status: 'pending' as const,
    }));
    onUpload(documents);
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    multiple: true,
  });

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        onClick={(e) => e.stopPropagation()}
        className={`
          border-2 border-dashed rounded-xl p-12 text-center cursor-pointer
          transition-all duration-300 ease-out
          ${isDragActive 
            ? 'border-primary-500 bg-primary-50 scale-102' 
            : 'border-slate-300 hover:border-primary-400 hover:bg-slate-50'
          }
        `}
      >
        <input {...getInputProps()} onClick={(e) => e.stopPropagation()} />
        
        <motion.div
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className={`
              w-20 h-20 rounded-full flex items-center justify-center
              ${isDragActive ? 'bg-primary-500' : 'bg-slate-200'}
              transition-colors duration-300
            `}
            animate={isDragActive ? {
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            } : {}}
            transition={{ duration: 0.5, repeat: isDragActive ? Infinity : 0 }}
          >
            <Upload className={`w-10 h-10 ${isDragActive ? 'text-white' : 'text-slate-500'}`} />
          </motion.div>
          
          <div>
            <p className="text-xl font-medium text-slate-700 mb-2">
              {isDragActive ? '释放文件以上传' : '拖拽Word文档到此处'}
            </p>
            <p className="text-slate-500 mb-4">
              或点击选择文件（支持.docx格式）
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
              <FileText className="w-4 h-4" />
              <span>支持批量上传</span>
            </div>
          </div>
        </motion.div>
      </div>

      {acceptedFiles.length > 0 && (
        <motion.div
          className="mt-4 space-y-2"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-sm font-medium text-slate-700">
            已选择 {acceptedFiles.length} 个文件：
          </p>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {acceptedFiles.map((file, index) => (
              <motion.div
                key={file.name}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary-500" />
                  <span className="text-sm text-slate-700">{file.name}</span>
                </div>
                <span className="text-xs text-slate-400">
                  {(file.size / 1024).toFixed(1)} KB
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
