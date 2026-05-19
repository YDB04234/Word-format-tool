import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, Eye, CheckCircle } from 'lucide-react';
import { ReferenceTemplate } from '../types';
import { parseDocument } from '../utils/documentParser';
import { extractStylesFromDocx } from '../utils/styleExtractor';

interface ReferenceTemplateUploaderProps {
  onUpload: (template: ReferenceTemplate) => void;
  currentTemplate: ReferenceTemplate | null;
  onRemove: () => void;
}

export default function ReferenceTemplateUploader({ 
  onUpload, 
  currentTemplate,
  onRemove 
}: ReferenceTemplateUploaderProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    
    const file = acceptedFiles[0];
    setIsLoading(true);
    setError(null);

    try {
      const [parsed, extractedStyles] = await Promise.all([
        parseDocument(file),
        extractStylesFromDocx(file),
      ]);

      const template: ReferenceTemplate = {
        id: `ref-${Date.now()}`,
        name: file.name,
        file,
        previewHtml: parsed.html,
        styleInfo: {
          fontFamily: extractedStyles.defaultParagraphStyle.fontFamily,
          fontSize: extractedStyles.defaultParagraphStyle.fontSize,
          lineSpacing: extractedStyles.defaultParagraphStyle.lineSpacing,
          paragraphSpacing: extractedStyles.defaultParagraphStyle.paragraphSpacing,
          headingStyles: `H1: ${extractedStyles.headingStyles[1]?.fontSize || 22}pt / H2: ${extractedStyles.headingStyles[2]?.fontSize || 18}pt / H3: ${extractedStyles.headingStyles[3]?.fontSize || 16}pt`,
        },
      };

      onUpload(template);
    } catch (err) {
      console.error('模板解析失败:', err);
      setError(err instanceof Error ? err.message : '模板解析失败');
    } finally {
      setIsLoading(false);
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    multiple: false,
  });

  if (currentTemplate) {
    return (
      <motion.div
        className="bg-gradient-to-br from-primary-50 to-blue-50 border-2 border-primary-200 rounded-xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary-600" />
              参考模板已上传
            </h3>
            <p className="text-sm text-slate-600 mt-1">{currentTemplate.name}</p>
          </div>
          <button
            onClick={onRemove}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {currentTemplate.styleInfo && (
          <div className="bg-white rounded-lg p-4 mb-4">
            <h4 className="text-sm font-medium text-slate-700 mb-3">提取的样式信息</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-slate-500">正文字体:</span>
                <span className="font-medium text-slate-800">{currentTemplate.styleInfo.fontFamily}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500">字号:</span>
                <span className="font-medium text-slate-800">{currentTemplate.styleInfo.fontSize}pt</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500">行距:</span>
                <span className="font-medium text-slate-800">{currentTemplate.styleInfo.lineSpacing}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500">段距:</span>
                <span className="font-medium text-slate-800">{currentTemplate.styleInfo.paragraphSpacing}px</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100">
              <span className="text-sm text-slate-500">标题样式:</span>
              <p className="text-sm font-medium text-slate-700 mt-1">{currentTemplate.styleInfo.headingStyles}</p>
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Eye className="w-4 h-4 text-slate-500" />
            <h4 className="text-sm font-medium text-slate-700">模板预览</h4>
          </div>
          <div 
            className="prose prose-sm max-w-none p-4 bg-slate-50 rounded-lg max-h-64 overflow-y-auto"
            dangerouslySetInnerHTML={{ __html: currentTemplate.previewHtml || '' }}
          />
        </div>
      </motion.div>
    );
  }

  return (
    <div>
      <div
        {...getRootProps()}
        onClick={(e) => e.stopPropagation()}
        className={`
          border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
          transition-all duration-300 ease-out
          ${isDragActive 
            ? 'border-primary-500 bg-primary-50' 
            : 'border-slate-300 hover:border-primary-400 hover:bg-slate-50'
          }
          ${isLoading ? 'pointer-events-none opacity-60' : ''}
        `}
      >
        <input {...getInputProps()} onClick={(e) => e.stopPropagation()} />
        
        <div className="flex flex-col items-center gap-3">
          <div
            className={`
              w-16 h-16 rounded-full flex items-center justify-center
              ${isDragActive ? 'bg-primary-500' : 'bg-slate-200'}
              transition-colors duration-300
            `}
          >
            <Upload className={`w-8 h-8 ${isDragActive ? 'text-white' : 'text-slate-500'}`} />
          </div>
          
          <div>
            <p className="text-base font-medium text-slate-700">
              {isLoading ? '正在提取样式...' : isDragActive ? '释放以上传参考模板' : '上传参考模板文档'}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              将从此文档提取排版样式并应用到目标文档
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
