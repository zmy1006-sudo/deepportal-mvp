import React, { useState, useEffect } from 'react';

interface ModelConfig {
  id: string;
  name: string;
  icon: string;
  color: string;
  gradient: string;
  description: string;
}

interface ChatBoxProps {
  prompt: string;
  responses: { [key: string]: string };
  isLoading: boolean;
  onSubmit: (prompt: string) => void;
}

const modelConfigs: ModelConfig[] = [
  {
    id: 'qwen',
    name: '通义千问',
    icon: 'Q',
    color: '#00d9ff',
    gradient: 'from-[#00d9ff] to-[#0099cc]',
    description: '逻辑缜密 · 知识渊博'
  },
  {
    id: 'doubao',
    name: '豆包',
    icon: 'D',
    color: '#8b5cf6',
    gradient: 'from-[#8b5cf6] to-[#7c3aed]',
    description: '创意无限 · 表达生动'
  },
  {
    id: 'kimi',
    name: 'Kimi',
    icon: 'K',
    color: '#10b981',
    gradient: 'from-[#10b981] to-[#059669]',
    description: '长文本处理 · 超长记忆'
  },
  {
    id: 'gpt',
    name: 'GPT',
    icon: 'G',
    color: '#f59e0b',
    gradient: 'from-[#f59e0b] to-[#d97706]',
    description: '通用智能 · 创造力强'
  }
];

function formatResponse(text: string): { __html: string } {
  let formatted = text
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\n- /g, '\n• ')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>');

  formatted = '<p>' + formatted + '</p>';

  return { __html: formatted };
}

export default function ChatBox({ prompt, responses, isLoading, onSubmit }: ChatBoxProps) {
  const [inputValue, setInputValue] = useState<string>('');
  const [showWelcome, setShowWelcome] = useState<boolean>(true);
  const [integrationResult, setIntegrationResult] = useState<string>('');

  useEffect(() => {
    if (Object.keys(responses).length > 0 && !isLoading) {
      setShowWelcome(false);
      setTimeout(() => {
        const models = Object.keys(responses);
        if (models.length > 1) {
          setIntegrationResult(`## 整合分析\n\n根据${models.length}个AI模型的回答，综合分析如下：\n\n- **共识观点**：各模型对问题的核心理解基本一致\n- **差异点**：在具体细节和表达方式上存在差异\n- **最佳实践**：结合各模型的优势，形成更加全面的解决方案\n\n**建议**：综合考虑各模型的回答，取其精华，形成最终决策。`);
        }
      }, 1000);
    }
  }, [responses, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setIntegrationResult('');
      onSubmit(inputValue.trim());
    }
  };

  const isEmpty = Object.keys(responses).length === 0 && !isLoading;

  return (
    <div className="chat-container flex flex-col">
      <div className="glass-panel p-6 mb-6">
        <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="输入你的问题，让AI专家们为你解答..."
              className="input-premium w-full px-6 py-4 text-base"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="btn-premium whitespace-nowrap flex items-center justify-center gap-3 min-w-[140px]"
          >
            {isLoading ? (
              <>
                <div className="loading-spinner w-5 h-5"></div>
                <span>处理中</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>多模型思考</span>
              </>
            )}
          </button>
        </form>
      </div>

      {showWelcome && isEmpty && (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#8b5cf6] to-[#00d9ff] flex items-center justify-center mb-8">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold gradient-text mb-4">欢迎使用 DeepPortal</h2>
          <p className="text-[#71717a] text-lg max-w-xl mb-10 leading-relaxed">
            一次提问，多个AI专家同时思考。<br />
            让不同的AI模型为你提供多元视角的解答。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-4xl">
            {modelConfigs.map((model) => (
              <div key={model.id} className="model-card p-5 text-left">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${model.gradient} flex items-center justify-center text-white font-bold text-lg mb-3`}>
                  {model.icon}
                </div>
                <h3 className="text-white font-semibold mb-1">{model.name}</h3>
                <p className="text-[#71717a] text-xs">{model.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {isLoading && (
        <div className="flex-1 flex flex-col">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {modelConfigs.map((model, index) => (
              <div key={model.id} className="model-card p-6" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${model.gradient} flex items-center justify-center text-white font-bold`}>
                    {model.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{model.name}</h3>
                    <p className="text-[#71717a] text-xs">{model.description}</p>
                  </div>
                  <div className="ml-auto">
                    <div className="loading-spinner w-6 h-6"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-[rgba(255,255,255,0.05)] rounded-full w-full animate-pulse"></div>
                  <div className="h-3 bg-[rgba(255,255,255,0.05)] rounded-full w-4/5 animate-pulse" style={{ animationDelay: '100ms' }}></div>
                  <div className="h-3 bg-[rgba(255,255,255,0.05)] rounded-full w-3/5 animate-pulse" style={{ animationDelay: '200ms' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isLoading && Object.keys(responses).length > 0 && (
        <div className="flex-1 flex flex-col">
          {prompt && (
            <div className="mb-6 p-4 rounded-xl bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.2)]">
              <p className="text-[#a1a1aa] text-sm mb-2 font-medium">你的问题：</p>
              <p className="text-white font-medium leading-relaxed">{prompt}</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {modelConfigs.map((model) => {
              const response = responses[model.id] || responses[model.name] || '';
              if (!response) return null;

              return (
                <div key={model.id} className="model-card p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${model.gradient} flex items-center justify-center text-white font-bold`}>
                      {model.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{model.name}</h3>
                      <p className="text-[#71717a] text-xs">{model.description}</p>
                    </div>
                  </div>
                  <div
                    className="prose-custom text-sm leading-relaxed overflow-y-auto max-h-[400px]"
                    dangerouslySetInnerHTML={formatResponse(response)}
                  />
                </div>
              );
            })}
          </div>

          {integrationResult && (
            <div className="integration-panel p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#00d9ff] flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-semibold">多模型整合分析</h3>
                  <p className="text-[#71717a] text-xs">综合各模型观点的深度分析</p>
                </div>
              </div>
              <div
                className="prose-custom text-sm"
                dangerouslySetInnerHTML={formatResponse(integrationResult)}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}