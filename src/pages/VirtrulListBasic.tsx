// 虚拟列表学习框架
// 核心原理：只渲染可视区域内的元素，通过 transform 偏移来模拟滚动效果

import { useState, useRef, useMemo, useCallback } from 'react';
import './VirtrulList.css';

// ==================== 模拟数据类型定义 ====================
interface ListItem {
  id: number;
  title: string;
  content: string;
  height: number; // 支持不定高度
  color: string;
}

// ==================== 模拟数据生成器 ====================
const generateMockData = (count: number): ListItem[] => {
  const colors = ['#e3f2fd', '#f3e5f5', '#e8f5e9', '#fff3e0', '#fce4ec', '#f0f4c3'];

  return Array.from({ length: count }, (_, index) => ({
    id: index,
    title: `Item ${index + 1}`,
    content: `这是第 ${index + 1} 条数据的详细内容，用于展示虚拟列表的渲染效果。`,
    // 随机高度 80-150px，用于测试不定高度虚拟列表
    height: 80 + Math.floor(Math.random() * 70),
    color: colors[index % colors.length],
  }));
};

// ==================== 虚拟列表组件 ====================
export default function VirtualListBasic() {
  // -------------------- 配置参数 --------------------
  const ITEM_HEIGHT = 100; // 默认每项高度（固定高度模式）
  const BUFFER_SIZE = 5;   // 缓冲区大小（上下多渲染的项数，避免白屏）
  const CONTAINER_HEIGHT = 500; // 可视区域高度

  // -------------------- 状态管理 --------------------
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // 生成 10000 条模拟数据
  const listData = useMemo(() => generateMockData(10000), []);

  // -------------------- 核心计算逻辑 --------------------

  // 计算当前应该渲染哪些项目
  const { visibleData, totalHeight, offsetY, startIndex, endIndex } = useMemo(() => {
    // 1. 计算总高度（用于撑起滚动条）
    const totalHeight = listData.length * ITEM_HEIGHT;

    // 2. 计算当前可视区域的起始索引
    // Math.max 确保索引不小于 0
    const startIndex = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - BUFFER_SIZE);

    // 3. 计算当前可视区域的结束索引
    // Math.min 确保索引不超过数据长度
    const visibleCount = Math.ceil(CONTAINER_HEIGHT / ITEM_HEIGHT);
    const endIndex = Math.min(
      listData.length,
      startIndex + visibleCount + BUFFER_SIZE * 2
    );

    // 4. 截取需要渲染的数据
    const visibleData = listData.slice(startIndex, endIndex);

    // 5. 计算偏移量（让内容在正确的位置显示）
    const offsetY = startIndex * ITEM_HEIGHT;

    return {
      visibleData,
      totalHeight,
      offsetY,
      startIndex,
      endIndex,
    };
  }, [scrollTop, listData]);

  // -------------------- 事件处理 --------------------
  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  // -------------------- 调试信息 --------------------
  const debugInfo = {
    总数据量: listData.length,
    可视起始索引: startIndex,
    可视结束索引: endIndex,
    实际渲染数量: visibleData.length,
    当前滚动位置: Math.round(scrollTop),
    总高度: totalHeight,
    偏移量: offsetY,
    性能提升: `${((1 - visibleData.length / listData.length) * 100).toFixed(2)}%`,
  };

  // -------------------- 渲染 --------------------
  return (
    <div className="virtual-list-page">
      <h1>虚拟列表 (Virtual List) 学习框架</h1>

      {/* 调试信息面板 */}
      <div className="debug-panel">
        <h3>调试信息（帮助你理解虚拟列表原理）</h3>
        <div className="debug-grid">
          {Object.entries(debugInfo).map(([key, value]) => (
            <div key={key} className="debug-item">
              <span className="debug-label">{key}:</span>
              <span className="debug-value">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 虚拟列表容器 */}
      <div
        ref={containerRef}
        className="virtual-list-container"
        style={{ height: CONTAINER_HEIGHT }}
        onScroll={handleScroll}
      >
        {/* 占位元素：撑起滚动条 */}
        <div className="virtual-list-phantom" style={{ height: totalHeight }} />

        {/* 实际渲染的内容区域 */}
        <div
          className="virtual-list-content"
          style={{ transform: `translateY(${offsetY}px)` }}
        >
          {visibleData.map((item) => (
            <div
              key={item.id}
              className="virtual-list-item"
              style={{
                height: ITEM_HEIGHT,
                backgroundColor: item.color,
              }}
            >
              <div className="item-index">#{item.id}</div>
              <div className="item-body">
                <h4>{item.title}</h4>
                <p>{item.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 原理说明 */}
      <div className="principle-panel">
        <h3>虚拟列表核心原理</h3>
        <ol>
          <li>
            <strong>只渲染可视区域：</strong>
            不是渲染全部 10000 条数据，而是只渲染可视区域内的约 10-15 条
          </li>
          <li>
            <strong>占位元素 (Phantom)：</strong>
            一个高度等于「总数据量 × 单项高度」的空 div，用于撑起滚动条
          </li>
          <li>
            <strong>transform 偏移：</strong>
            通过 CSS transform 将实际内容偏移到正确的位置，模拟滚动效果
          </li>
          <li>
            <strong>缓冲区 (Buffer)：</strong>
            上下多渲染几条数据，避免快速滚动时出现白屏
          </li>
        </ol>
      </div>
    </div>
  );
}
