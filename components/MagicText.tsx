
import React, { useState, useContext, useEffect } from 'react';
import { EditContext } from '../App';
import { rewriteContent } from '../services/geminiService';
import { Wand2, Loader2, X, Save, RefreshCw } from 'lucide-react';
import { MagicTextProps } from '../types';

export const MagicText: React.FC<MagicTextProps> = ({ 
  initialText, 
  as: Tag = 'p', 
  className = '', 
  multiline = false 
}) => {
  const { isEditMode } = useContext(EditContext);
  const [text, setText] = useState(initialText);
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Modal State
  const [draftText, setDraftText] = useState(initialText);
  const [instruction, setInstruction] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Sync draft text when opening modal
  useEffect(() => {
    if (isModalOpen) {
      setDraftText(text);
      setInstruction('');
      setError('');
    }
  }, [isModalOpen, text]);

  const handleAiGenerate = async () => {
    if (!instruction.trim()) return;
    setIsLoading(true);
    setError('');
    
    try {
      // We send the *draftText* so the user can iterate (e.g. "Make it shorter" -> "Shorter again")
      const newText = await rewriteContent(draftText, instruction);
      setDraftText(newText);
    } catch (e) {
      setError('Failed to generate. Check API Key.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    setText(draftText);
    setIsModalOpen(false);
  };

  const handleKeyDownInInstruction = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAiGenerate();
    }
  };

  return (
    <>
      <Tag
        className={`relative transition-all duration-200 ${className} ${
          isEditMode 
            ? 'cursor-pointer border border-dashed border-slate-700/50 hover:border-primary-500 hover:bg-primary-500/10 rounded px-1 -mx-1' 
            : 'border border-transparent'
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => isEditMode && setIsModalOpen(true)}
      >
        {text}
        {isEditMode && isHovered && (
          <span className="absolute -top-3 -right-3 z-10 bg-primary-600 text-white p-1 rounded-full shadow-lg animate-bounce">
            <Wand2 size={12} />
          </span>
        )}
      </Tag>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-950">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Wand2 className="text-primary-400" size={18} />
                Editor
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-6 overflow-y-auto">
              
              {/* AI Section */}
              <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
                <label className="text-xs font-bold text-primary-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Wand2 size={12} />
                  AI Instruction (Optional)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={instruction}
                    onChange={(e) => setInstruction(e.target.value)}
                    onKeyDown={handleKeyDownInInstruction}
                    placeholder="e.g., 'Make it punchier', 'Fix grammar'..."
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-1 focus:ring-primary-500 outline-none text-sm placeholder:text-slate-600"
                    autoFocus
                  />
                  <button
                    onClick={handleAiGenerate}
                    disabled={isLoading || !instruction.trim()}
                    className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    title="Generate with AI"
                  >
                     {isLoading ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}
                  </button>
                </div>
                {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
              </div>

              {/* Manual Edit Section */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                  Manual Edit (Exact Wording)
                </label>
                <textarea
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-4 text-slate-200 focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none resize-none min-h-[150px] text-sm leading-relaxed"
                />
              </div>

            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary-900/20"
              >
                <Save size={16} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
