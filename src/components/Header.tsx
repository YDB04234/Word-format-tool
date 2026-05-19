import { Link } from 'react-router-dom';
import { FileText, Settings } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-800">Word排版助手</h1>
              <p className="text-xs text-slate-500 hidden sm:block">智能文档格式化</p>
            </div>
          </Link>
          
          <nav className="flex items-center gap-4">
            <Link 
              to="/settings"
              className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">设置</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
