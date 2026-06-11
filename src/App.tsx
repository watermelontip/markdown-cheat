import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { cheats, categories } from './lib/cheatsheet';

function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [copied, setCopied] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const filtered = cheats.filter(c => {
    if (activeCategory !== 'all' && c.category !== activeCategory) return false;
    if (search.trim() && !c.syntax.toLowerCase().includes(search.toLowerCase()) && !c.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleCopy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(null), 1500);
    } catch {}
  }, []);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">Markdown 速查表</h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">常用 Markdown 语法参考，点击复制</p>
        </div>

        {/* Search and filter */}
        <div className="glass-card p-4 sm:p-6 mb-6 animate-fade-in">
          <div className="flex flex-wrap items-center gap-3">
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索语法..."
              className="flex-1 min-w-[200px] px-3 py-2 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 outline-none text-sm text-dark-800 dark:text-dark-200 transition-all" />
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setActiveCategory('all')}
                className={`px-3 py-1.5 text-xs rounded-full transition-all ${activeCategory === 'all' ? 'bg-primary-500 text-white' : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300'}`}>
                全部
              </button>
              {categories.map(cat => (
                <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs rounded-full transition-all ${activeCategory === cat.id ? 'bg-primary-500 text-white' : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300'}`}>
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cheat items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {filtered.map((item, i) => (
            <button key={i} onClick={() => handleCopy(item.syntax)}
              className="glass-card p-4 text-left animate-fade-in hover:ring-2 hover:ring-primary-500/50 transition-all">
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs text-dark-400">{categories.find(c => c.id === item.category)?.icon}</span>
                <span className={`text-xs ${copied === item.syntax ? 'text-green-500' : 'text-dark-400'}`}>
                  {copied === item.syntax ? '✓ 已复制' : '点击复制'}
                </span>
              </div>
              <code className="block text-sm font-mono text-primary-600 dark:text-primary-400 mb-2 break-all">{item.syntax}</code>
              <p className="text-xs text-dark-600 dark:text-dark-300">{item.description}</p>
              {item.example && (
                <p className="mt-2 text-xs text-dark-400 italic">示例: {item.example}</p>
              )}
            </button>
          ))}
        </div>

        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            MarkdownCheat — Markdown 速查表 · 点击复制语法 ·{' '}
            <a href="https://github.com/watermelontip/markdown-cheat" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:text-primary-400 transition-colors">GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
export default App;