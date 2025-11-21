import React, { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';

interface CommentGroupProps {
  title: string;
  description: string;
  comments: string[];
  colorClass: string;
  icon: React.ReactNode;
}

const CommentGroup: React.FC<CommentGroupProps> = ({ title, description, comments, colorClass, icon }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(comments.length <= 10);
  
  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const visibleComments = isExpanded ? comments : comments.slice(0, 10);

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6`}>
      <div className={`px-6 py-4 ${colorClass} bg-opacity-10 border-b border-slate-100 flex items-center justify-between`}>
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${colorClass} text-white shadow-sm`}>
            {icon}
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-lg">{title}</h3>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{description}</p>
          </div>
        </div>
        <span className="bg-white px-3 py-1 rounded-full text-xs font-bold text-slate-600 border border-slate-200 shadow-sm">
          {comments.length} Generated
        </span>
      </div>

      <div className="divide-y divide-slate-100">
        {visibleComments.map((comment, index) => (
          <div 
            key={index} 
            className="group flex items-start justify-between p-4 hover:bg-slate-50 transition-colors duration-150"
          >
            <p className="text-slate-700 text-sm md:text-base leading-relaxed pr-4 select-text font-medium">
              {comment}
            </p>
            <button
              onClick={() => handleCopy(comment, index)}
              className={`flex-shrink-0 p-2 rounded-md transition-all duration-200 ${
                copiedIndex === index 
                  ? 'bg-green-100 text-green-600' 
                  : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
              }`}
              title="Copy to clipboard"
            >
              {copiedIndex === index ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
        ))}
      </div>

      {comments.length > 10 && (
        <div className="bg-slate-50 px-4 py-3 border-t border-slate-100 flex justify-center">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            {isExpanded ? (
              <>
                Show Less <ChevronUp size={16} />
              </>
            ) : (
              <>
                Show All ({comments.length}) <ChevronDown size={16} />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default CommentGroup;