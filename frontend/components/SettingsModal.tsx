import React, { useState, useEffect } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (keys: { alibabaBailian: string; volcArk: string }) => void;
}

export default function SettingsModal({ isOpen, onClose, onSave }: SettingsModalProps) {
  const [alibabaBailianKey, setAlibabaBailianKey] = useState<string>('');
  const [volcArkKey, setVolcArkKey] = useState<string>('');

  useEffect(() => {
    const savedAlibabaKey = localStorage.getItem('alibabaBailianApiKey');
    const savedVolcKey = localStorage.getItem('volcArkApiKey');

    if (savedAlibabaKey) {
      setAlibabaBailianKey(savedAlibabaKey);
    } else {
      setAlibabaBailianKey('sk-279e8fdb2b4846718ef5b6005e64591a');
    }

    if (savedVolcKey) {
      setVolcArkKey(savedVolcKey);
    } else {
      setVolcArkKey('ark-6ca300ca-1eaa-4c8a-8eac-1b8ecc7a0439-5b468');
    }
  }, [isOpen]);

  const handleSave = () => {
    localStorage.setItem('alibabaBailianApiKey', alibabaBailianKey);
    localStorage.setItem('volcArkApiKey', volcArkKey);

    onSave({ alibabaBailian: alibabaBailianKey, volcArk: volcArkKey });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="glass-panel p-8 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold gradient-text">API 设置</h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center hover:bg-[rgba(255,255,255,0.1)] transition-all duration-300"
          >
            <svg className="w-5 h-5 text-[#a1a1aa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-[#a1a1aa] mb-3 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00d9ff] to-[#0099cc] flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
              </div>
              阿里百炼 API Key
            </label>
            <input
              type="text"
              value={alibabaBailianKey}
              onChange={(e) => setAlibabaBailianKey(e.target.value)}
              className="input-premium w-full px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#a1a1aa] mb-3 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#7c3aed] flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
              </div>
              火山方舟 Access Key
            </label>
            <input
              type="text"
              value={volcArkKey}
              onChange={(e) => setVolcArkKey(e.target.value)}
              className="input-premium w-full px-4 py-3"
            />
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 glass-panel rounded-xl text-[#a1a1aa] hover:bg-[rgba(255,255,255,0.1)] transition-all duration-300"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="flex-1 btn-premium"
          >
            保存设置
          </button>
        </div>
      </div>
    </div>
  );
}