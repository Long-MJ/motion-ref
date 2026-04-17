"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { animations, categories, AnimationEffect } from "@/data/animations";
import { AnimationPreview } from "@/components/AnimationPreview";

function DetailPanel({ animation, onClose }: { animation: AnimationEffect; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const category = categories.find((c) => c.id === animation.category);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        document.body.removeChild(textarea);
        return true;
      } catch {
        document.body.removeChild(textarea);
        return false;
      }
    }
  };

  const copyName = async () => {
    const ok = await copyToClipboard(animation.id);
    if (ok) { setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  const copyCode = async () => {
    const ok = await copyToClipboard(animation.code);
    if (ok) { setCodeCopied(true); setTimeout(() => setCodeCopied(false), 2000); }
  };

  const handleReplay = () => { setReplayKey((k) => k + 1); };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 flex items-center justify-between rounded-t-2xl z-10">
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div>
              <h2 className="font-bold text-gray-800 text-lg">{animation.name.zh}</h2>
              <p className="text-sm text-gray-500">{animation.name.en}</p>
            </div>
          </div>
          {category && (
            <span className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full hidden sm:inline-block">
              {category.icon} {category.name}
            </span>
          )}
        </div>

        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Preview */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-700 text-sm">动画预览</h3>
                <button onClick={handleReplay}
                  className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-medium transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  重播动画
                </button>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 aspect-[4/3]">
                <AnimationPreview key={replayKey} animation={animation} />
              </div>
              <div className="mt-4">
                <h3 className="font-bold text-gray-700 text-sm mb-2">效果说明</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{animation.description}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {animation.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-gray-50 rounded-lg p-2">
                    <span className="text-gray-500">时长</span>
                    <p className="font-mono font-bold text-gray-700">{animation.duration}ms</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2">
                    <span className="text-gray-500">技术栈</span>
                    <p className="font-mono font-bold text-gray-700">{animation.tech}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Name & Code */}
            <div>
              <div className="mb-4">
                <h3 className="font-bold text-gray-700 text-sm mb-1">AI友好名称</h3>
                <p className="text-xs text-gray-400 mb-2">将此名称告诉AI，即可精准实现该效果</p>
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-3 flex items-center justify-between gap-2">
                  <code className="text-blue-700 font-mono text-xs font-bold break-all flex-1">{animation.id}</code>
                  <button onClick={copyName}
                    className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${copied ? "bg-green-500 text-white" : "bg-blue-600 text-white hover:bg-blue-700"}`}>
                    {copied ? "已复制 ✓" : "复制名称"}
                  </button>
                </div>
                <div className="mt-2 bg-amber-50 border border-amber-200 rounded-lg p-2">
                  <p className="text-xs text-amber-700">
                    <strong>使用：</strong>&quot;请使用 <code className="text-amber-800">{animation.id}</code> 效果&quot;
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="font-bold text-gray-700 text-sm mb-2">名称解析</h3>
                <div className="space-y-1">
                  {animation.id.split("_").map((part, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                      <code className="font-mono text-gray-700 font-bold">{part}</code>
                      <span className="text-gray-400">{["场景", "动作", "方向", "缓动", "变体"][i] || ""}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-gray-700 text-sm">参考代码</h3>
                    <p className="text-xs text-gray-400">粘贴给AI作为实现参考</p>
                  </div>
                  <button onClick={copyCode}
                    className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${codeCopied ? "bg-green-500 text-white" : "bg-gray-800 text-white hover:bg-gray-900"}`}>
                    {codeCopied ? "已复制 ✓" : "复制代码"}
                  </button>
                </div>
                <pre className="bg-gray-900 text-gray-100 rounded-xl p-3 overflow-x-auto text-xs leading-relaxed">
                  <code>{animation.code}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedAnimation, setSelectedAnimation] = useState<AnimationEffect | null>(null);

  const filteredAnimations =
    selectedCategory === "all"
      ? animations
      : animations.filter((a) => a.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MotionRef
              </h1>
              <p className="text-sm text-gray-500">AI友好动画效果参考平台</p>
            </div>
            <div className="text-xs text-gray-400 hidden sm:block">{animations.length} 个动画效果</div>
          </div>
        </div>
      </header>

      {/* Category Navigation */}
      <nav className="bg-white border-b border-gray-200 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 py-3 min-w-max">
            {categories.map((cat) => (
              <button key={cat.id} onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat.id ? "bg-blue-600 text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}>
                <span className="mr-1">{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAnimations.map((animation, index) => (
            <motion.div key={animation.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}>
              <div onClick={() => setSelectedAnimation(animation)}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer group">
                <div className="aspect-[4/3] bg-gray-50 p-4">
                  <AnimationPreview animation={animation} />
                </div>
                <div className="p-4 border-t border-gray-100">
                  <h3 className="font-bold text-gray-800 text-sm mb-1 group-hover:text-blue-600 transition-colors">
                    {animation.name.zh}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">{animation.name.en}</p>
                  <div className="bg-blue-50 rounded-lg p-2 mb-2">
                    <code className="text-xs text-blue-700 font-mono break-all">{animation.id}</code>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {animation.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredAnimations.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <p className="text-lg">该分类下暂无动画效果</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">MotionRef · AI友好动画效果参考平台 · 版本 v1.0</p>
        </div>
      </footer>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedAnimation && (
          <DetailPanel animation={selectedAnimation} onClose={() => setSelectedAnimation(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
