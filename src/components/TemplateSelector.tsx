import { motion } from 'framer-motion';
import { Template } from '../types';
import { Check } from 'lucide-react';

interface TemplateSelectorProps {
  templates: Template[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function TemplateSelector({ templates, selectedId, onSelect }: TemplateSelectorProps) {
  return (
    <div className="w-full">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">选择排版模板</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            className={`
              relative p-6 rounded-xl border-2 cursor-pointer
              transition-all duration-300
              ${selectedId === template.id
                ? 'border-primary-500 bg-primary-50 shadow-lg'
                : 'border-slate-200 bg-white hover:border-primary-300 hover:shadow-md'
              }
            `}
            onClick={() => onSelect(template.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
          >
            {selectedId === template.id && (
              <motion.div
                className="absolute top-3 right-3 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              >
                <Check className="w-4 h-4 text-white" />
              </motion.div>
            )}
            
            <h3 className="text-base font-semibold text-slate-800 mb-2">
              {template.name}
            </h3>
            <p className="text-sm text-slate-600 mb-3">
              {template.description}
            </p>
            
            <div className="space-y-1 text-xs text-slate-500">
              <div>字体: {template.rules.fontFamily}</div>
              <div>字号: {template.rules.fontSize}pt</div>
              <div>行距: {template.rules.lineSpacing}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
