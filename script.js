import React, { useMemo, useState } from 'https://esm.sh/react@18.3.1';
import { createRoot } from 'https://esm.sh/react-dom@18.3.1/client';
import { motion, AnimatePresence } from 'https://esm.sh/framer-motion@11.3.19';

const data = [
  { id: 1, date: '2018.03', year: 2018, title: '概念起航', desc: '项目从创意草图开始，明确了产品愿景和视觉语言。', image: 'https://picsum.photos/seed/start/800/450', tags: ['Vision', 'Brand'] },
  { id: 2, date: '2019.11', year: 2019, title: '设计系统建立', desc: '沉淀颜色、字体、组件规范，形成统一的设计系统。', image: 'https://picsum.photos/seed/system/800/450', tags: ['Design System', 'UX'] },
  { id: 3, date: '2021.06', year: 2021, title: '核心功能上线', desc: '首批核心场景上线，交互和性能进行重点优化。', image: 'https://picsum.photos/seed/launch/800/450', tags: ['Launch', 'Performance'] },
  { id: 4, date: '2024.01', year: 2024, title: '体验升级', desc: '引入玻璃态与柔和渐变，支持暗黑优先与主题切换。', image: 'https://picsum.photos/seed/ui/800/450', tags: ['Dark Mode', 'Motion'] },
  { id: 5, date: '2026.05', year: 2026, title: '智能化阶段', desc: '时间线模块支持视差滚动、年份快速导航及移动端优化。', image: 'https://picsum.photos/seed/now/800/450', tags: ['AI', 'Responsive'] }
];

function App() {
  const [openId, setOpenId] = useState(data[0].id);
  const [theme, setTheme] = useState('dark');

  const years = useMemo(() => [...new Set(data.map(i => i.year))], []);
  React.useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);

  return (
    <main className="app">
      <header className="header">
        <div>
          <h1 className="title">Elegant Milestone Timeline</h1>
          <p className="subtitle">极致现代 · 柔和渐变 · 玻璃态与 Neumorphism 轻融合。滚动触发动画，年份快速跳转，移动端自动适配。</p>
        </div>
        <button className="theme-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? '切换到浅色' : '切换到深色'}
        </button>
      </header>

      <nav className="year-nav">
        {years.map(y => (
          <button key={y} onClick={() => document.getElementById(`year-${y}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{y}</button>
        ))}
      </nav>

      <section className="timeline">
        {data.map((item, idx) => (
          <motion.article
            id={`year-${item.year}`}
            key={item.id}
            className={`item-wrap ${idx % 2 === 0 ? 'left' : 'right'}`}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50, y: 24 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span className="dot" />
            <motion.div className="card" whileHover={{ y: -4 }}>
              <div className="card-head" onClick={() => setOpenId(openId === item.id ? -1 : item.id)}>
                <div>
                  <div className="card-date">{item.date}</div>
                  <h3 className="card-title">{item.title}</h3>
                </div>
                <strong>{openId === item.id ? '−' : '+'}</strong>
              </div>
              <AnimatePresence>
                {openId === item.id && (
                  <motion.div
                    className="card-body"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <p>{item.desc}</p>
                    <motion.img className="card-img" src={item.image} alt={item.title} whileInView={{ y: [-10, 0] }} transition={{ duration: 0.8 }} />
                    <div className="tags">{item.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.article>
        ))}
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
