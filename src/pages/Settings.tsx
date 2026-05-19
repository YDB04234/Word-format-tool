import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import FormatSettings from '../components/FormatSettings';
import { useAppStore } from '../store/useAppStore';

export default function Settings() {
  const { formatRules, setFormatRules } = useAppStore();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-slate-600 hover:text-primary-600 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回首页</span>
            </Link>
            
            <h1 className="text-2xl font-bold text-slate-800 mb-2">
              排版规则设置
            </h1>
            <p className="text-slate-600">
              自定义默认的排版规则，这些设置将应用于所有新文档
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <FormatSettings
              rules={formatRules}
              onChange={setFormatRules}
              isCollapsed={false}
            />
          </motion.div>

          <motion.div
            className="mt-8 bg-white rounded-xl border border-slate-200 p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-base font-semibold text-slate-800 mb-4">
              提示
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• 排版规则会自动保存到本地</li>
              <li>• 在编辑页面也可以随时调整排版规则</li>
              <li>• 选择模板时会自动应用对应的排版规则</li>
            </ul>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
