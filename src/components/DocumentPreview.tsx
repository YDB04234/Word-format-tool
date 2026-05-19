import { motion } from 'framer-motion';

interface DocumentPreviewProps {
  originalHtml: string;
  formattedHtml?: string;
  showComparison?: boolean;
}

export default function DocumentPreview({ 
  originalHtml, 
  formattedHtml, 
  showComparison = false 
}: DocumentPreviewProps) {
  if (!showComparison || !formattedHtml) {
    return (
      <div className="bg-slate-50 rounded-xl p-6 min-h-[600px] overflow-auto">
        <div 
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: originalHtml || '<p class="text-slate-400">暂无文档内容</p>' }}
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div
        className="bg-slate-50 rounded-xl p-6 min-h-[600px] overflow-auto"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-4 pb-3 border-b border-slate-200">
          <h3 className="text-sm font-semibold text-slate-600">原始文档</h3>
        </div>
        <div 
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: originalHtml }}
        />
      </motion.div>

      <motion.div
        className="bg-white rounded-xl p-6 min-h-[600px] overflow-auto border-2 border-primary-200 shadow-lg"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="mb-4 pb-3 border-b border-primary-200">
          <h3 className="text-sm font-semibold text-primary-600">排版后文档</h3>
        </div>
        <div 
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: formattedHtml }}
        />
      </motion.div>
    </div>
  );
}
