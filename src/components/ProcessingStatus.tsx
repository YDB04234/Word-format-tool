import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Loader } from 'lucide-react';

interface ProcessingStatusProps {
  status: 'idle' | 'processing' | 'success' | 'error';
  error?: string;
  progress?: number;
}

export default function ProcessingStatus({ 
  status, 
  error,
  progress = 0 
}: ProcessingStatusProps) {
  if (status === 'idle') {
    return null;
  }

  const statusConfig = {
    processing: {
      icon: Loader,
      color: 'text-primary-500',
      bg: 'bg-primary-50',
      border: 'border-primary-200',
      text: '正在处理文档...',
    },
    success: {
      icon: CheckCircle,
      color: 'text-emerald-500',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      text: '文档处理完成！',
    },
    error: {
      icon: AlertCircle,
      color: 'text-red-500',
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: '处理失败',
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <motion.div
      className={`${config.bg} border ${config.border} rounded-xl p-4`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3">
        <motion.div
          animate={status === 'processing' ? { rotate: 360 } : {}}
          transition={{ duration: 1, repeat: status === 'processing' ? Infinity : 0, ease: 'linear' }}
        >
          <Icon className={`w-5 h-5 ${config.color}`} />
        </motion.div>
        
        <div className="flex-1">
          <p className={`text-sm font-medium ${config.color}`}>
            {config.text}
          </p>
          {status === 'processing' && progress > 0 && (
            <div className="mt-2">
              <div className="w-full h-2 bg-white rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          )}
          {status === 'error' && error && (
            <p className="text-xs text-red-600 mt-1">{error}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
