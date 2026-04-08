// 虚拟列表学习入口
// 提供三个版本供学习：基础版、进阶版、性能对比版

import { useState } from 'react';
import VirtualListBasic from './VirtrulListBasic';
import VirtualListAdvanced from './VirtrulListAdvanced';
import VirtualListCompare from './VirtrulListCompare';
import './VirtrulList.css';

type DemoType = 'basic' | 'advanced' | 'compare';

export default function VirtrulList() {
  const [activeDemo, setActiveDemo] = useState<DemoType>('basic');

  const demos = [
    {
      key: 'basic' as DemoType,
      title: '基础版',
      desc: '固定高度虚拟列表，适合入门学习核心原理',
    },
    {
      key: 'advanced' as DemoType,
      title: '进阶版',
      desc: '不定高度虚拟列表，二分查找优化，贴近实际场景',
    },
    {
      key: 'compare' as DemoType,
      title: '性能对比',
      desc: '普通列表 vs 虚拟列表的性能对比演示',
    },
  ];

  return (
    <div className="virtual-list-wrapper">
      {/* 导航栏 */}
      <nav className="demo-nav">
        {demos.map((demo) => (
          <button
            key={demo.key}
            className={`demo-nav-btn ${activeDemo === demo.key ? 'active' : ''}`}
            onClick={() => setActiveDemo(demo.key)}
          >
            <div className="demo-nav-title">{demo.title}</div>
            <div className="demo-nav-desc">{demo.desc}</div>
          </button>
        ))}
      </nav>

      {/* 内容区域 */}
      <div className="demo-content">
        {activeDemo === 'basic' && <VirtualListBasic />}
        {activeDemo === 'advanced' && <VirtualListAdvanced />}
        {activeDemo === 'compare' && <VirtualListCompare />}
      </div>
    </div>
  );
}
