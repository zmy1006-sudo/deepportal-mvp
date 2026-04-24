import React, { useState, useEffect } from 'react';
import ChatBox from '../components/ChatBox';
import SettingsModal from '../components/SettingsModal';

interface ModelResponse {
  [key: string]: string;
}

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [responses, setResponses] = useState<ModelResponse>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [apiKeys, setApiKeys] = useState({
    alibabaBailian: 'sk-279e8fdb2b4846718ef5b6005e64591a',
    volcArk: 'ark-6ca300ca-1eaa-4c8a-8eac-1b8ecc7a0439-5b468'
  });

  useEffect(() => {
    const savedAlibabaKey = localStorage.getItem('alibabaBailianApiKey');
    const savedVolcKey = localStorage.getItem('volcArkApiKey');
    
    if (savedAlibabaKey) {
      setApiKeys(prev => ({ ...prev, alibabaBailian: savedAlibabaKey }));
    }
    if (savedVolcKey) {
      setApiKeys(prev => ({ ...prev, volcArk: savedVolcKey }));
    }
  }, []);

  const handleSubmit = async (userPrompt: string) => {
    setPrompt(userPrompt);
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/chat/parallel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Alibaba-Bailian-API-Key': apiKeys.alibabaBailian,
          'X-Volc-Ark-API-Key': apiKeys.volcArk
        },
        body: JSON.stringify({ prompt: userPrompt })
      });
      
      if (!response.ok) {
        throw new Error('API request failed');
      }
      
      const data = await response.json();
      setResponses(data.responses || {});
    } catch (error) {
      console.error('Error:', error);
      setResponses({
        error: '请求失败，请检查API密钥是否正确'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveApiKeys = (keys: { alibabaBailian: string; volcArk: string }) => {
    setApiKeys(keys);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* 背景 */}
      <div className="fixed inset-0 -z-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f1a] via-[#1a1a2e] to-[#0f0f1a]"></div>
      </div>
      
      {/* 顶部导航 */}
      <header className="glass-panel mx-6 mt-4">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#00d9ff] flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">DeepPortal</h1>
              <p className="text-xs text-[#71717a]">Multi-LLM Decision System</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(16,185,129,0.1)] border border-[rgba(16,185,129,0.3)]">
                <div className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></div>
                <span className="text-xs text-[#10b981]">System Ready</span>
              </div>
            </div>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-3 rounded-xl glass-panel hover:bg-[rgba(139,92,246,0.2)] transition-all duration-300 group"
            >
              <svg className="w-5 h-5 text-[#a1a1aa] group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-6">
        <ChatBox
          prompt={prompt}
          responses={responses}
          isLoading={isLoading}
          onSubmit={handleSubmit}
        />
      </main>

      {/* 底部 */}
      <footer className="glass-panel mx-6 mb-4">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-sm text-[#71717a]">
              DeepPortal MVP v1.0 © 2026
            </p>
            <div className="flex items-center gap-6 text-xs text-[#71717a]">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00d9ff]"></span>
                一次输入
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6]"></span>
                多模型协同
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
                智能决策
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* 设置模态框 */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveApiKeys}
      />
    </div>
  );
}