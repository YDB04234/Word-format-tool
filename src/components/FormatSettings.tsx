import { FormatRules } from '../types';

interface FormatSettingsProps {
  rules: FormatRules;
  onChange: (rules: Partial<FormatRules>) => void;
  isCollapsed?: boolean;
  onToggle?: () => void;
}

export default function FormatSettings({ 
  rules, 
  onChange,
  isCollapsed = false,
  onToggle 
}: FormatSettingsProps) {
  if (isCollapsed) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <button
          onClick={onToggle}
          className="flex items-center justify-between w-full text-left"
        >
          <h3 className="text-sm font-semibold text-slate-700">排版设置</h3>
          <span className="text-slate-400">▶</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <h3 className="text-base font-semibold text-slate-800">排版设置</h3>
        {onToggle && (
          <button
            onClick={onToggle}
            className="text-slate-400 hover:text-slate-600 text-sm"
          >
            收起
          </button>
        )}
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            正文字体
          </label>
          <select
            value={rules.fontFamily}
            onChange={(e) => onChange({ fontFamily: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
          >
            <option value="思源黑体">思源黑体</option>
            <option value="Times New Roman">Times New Roman</option>
            <option value="仿宋">仿宋</option>
            <option value="宋体">宋体</option>
            <option value="微软雅黑">微软雅黑</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            正文字号: {rules.fontSize}pt
          </label>
          <input
            type="range"
            min="10"
            max="16"
            value={rules.fontSize}
            onChange={(e) => onChange({ fontSize: parseInt(e.target.value) })}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            行间距: {rules.lineSpacing}
          </label>
          <input
            type="range"
            min="1.0"
            max="2.5"
            step="0.1"
            value={rules.lineSpacing}
            onChange={(e) => onChange({ lineSpacing: parseFloat(e.target.value) })}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
          />
        </div>

        <div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={rules.firstLineIndent}
              onChange={(e) => onChange({ firstLineIndent: e.target.checked })}
              className="w-4 h-4 text-primary-500 border-slate-300 rounded focus:ring-primary-500"
            />
            <span className="text-sm text-slate-700">首行缩进</span>
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">
            标题字号
          </label>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 w-12">H1</span>
              <input
                type="range"
                min="18"
                max="28"
                value={rules.titleFontSizes.h1}
                onChange={(e) => onChange({ 
                  titleFontSizes: { ...rules.titleFontSizes, h1: parseInt(e.target.value) }
                })}
                className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
              />
              <span className="text-xs text-slate-600 w-8">{rules.titleFontSizes.h1}pt</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 w-12">H2</span>
              <input
                type="range"
                min="16"
                max="24"
                value={rules.titleFontSizes.h2}
                onChange={(e) => onChange({ 
                  titleFontSizes: { ...rules.titleFontSizes, h2: parseInt(e.target.value) }
                })}
                className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
              />
              <span className="text-xs text-slate-600 w-8">{rules.titleFontSizes.h2}pt</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 w-12">H3</span>
              <input
                type="range"
                min="14"
                max="20"
                value={rules.titleFontSizes.h3}
                onChange={(e) => onChange({ 
                  titleFontSizes: { ...rules.titleFontSizes, h3: parseInt(e.target.value) }
                })}
                className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
              />
              <span className="text-xs text-slate-600 w-8">{rules.titleFontSizes.h3}pt</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
