// 虚拟列表进阶版 - 不定高度实现
// 实际场景中，列表项高度往往不固定，需要动态计算

import { useState, useRef, useMemo, useCallback, useEffect } from 'react';
import './VirtrulList.css';

// ==================== 模拟数据类型定义 ====================
interface ListItem {
  id: number;
  title: string;
  content: string;
  height: number;
  color: string;
}

// ==================== 模拟数据生成器（随机高度）====================
const generateMockData = (count: number): ListItem[] => {
  const colors = ['#e3f2fd', '#f3e5f5', '#e8f5e9', '#fff3e0', '#fce4ec', '#f0f4c3'];
  const contents = [
    '这是一条简短的内容。',
    '这是一条中等长度的内容，用于展示不同高度的列表项效果。虚拟列表需要处理这种不定高度的情况。',
    '这是一条很长的内容。在真实场景中，列表项的内容长度往往不一致，导致每个列表项的高度也不同。虚拟列表需要能够处理这种不定高度的情况，通过动态计算每个项的位置来实现正确的滚动效果。这种情况下，我们需要预先知道或动态测量每个项的高度。',
    '标准长度内容示例。',
  ];

  return Array.from({ length: count }, (_, index) => {
    const content = contents[index % contents.length];
    // 根据内容长度估算高度（实际项目中可以通过 ref 测量）
    const baseHeight = 60;
    const height = baseHeight + Math.ceil(content.length / 20) * 20 + Math.floor(Math.random() * 30);

    return {
      id: index,
      title: `Item ${index + 1}`,
      content,
      height,
      color: colors[index % colors.length],
    };
  });
};

// ==================== 不定高度虚拟列表组件 ====================
export default function VirtualListAdvanced() {
  const BUFFER_SIZE = 3;
  const CONTAINER_HEIGHT = 500;

  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  // 生成模拟数据
  const listData = useMemo(() => generateMockData(1000), []);

  // ==================== 核心：位置缓存系统 ====================
  // 预先计算每个 item 的位置信息（top 和 bottom）
  const positions = useMemo(() => {
    const pos: { top: number; bottom: number; height: number }[] = [];
    let currentTop = 0;

    listData.forEach((item, index) => {
      pos.push({
        top: currentTop,
        height: item.height,
        bottom: currentTop + item.height,
      });
      currentTop += item.height;
    });

    return pos;
  }, [listData]);

  // 总高度
  const totalHeight = useMemo(() => {
    return positions.length > 0
      ? positions[positions.length - 1].bottom
      : 0;
  }, [positions]);

  // ==================== 核心：二分查找确定起始索引 ====================
  const findStartIndex = useCallback((scrollTop: number): number => {
    let left = 0;
    let right = positions.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const midVal = positions[mid].bottom;

      if (midVal < scrollTop) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return left;
  }, [positions]);

  // ==================== 计算可视区域 ====================
  const { visibleData, offsetY, startIndex, endIndex } = useMemo(() => {
    // 找到起始索引
    const startIdx = Math.max(0, findStartIndex(scrollTop) - BUFFER_SIZE);

    // 找到结束索引
    let endIdx = startIdx;
    const visibleBottom = scrollTop + CONTAINER_HEIGHT;

    while (
      endIdx < listData.length &&
      positions[endIdx].top < visibleBottom + BUFFER_SIZE * 100
    ) {
      endIdx++;
    }

    const visibleItems = listData.slice(startIdx, endIdx);
    const offset = positions[startIdx]?.top || 0;

    return {
      visibleData: visibleItems,
      offsetY: offset,
      startIndex: startIdx,
      endIndex: endIdx,
    };
  }, [scrollTop, listData, positions, findStartIndex]);

  // ==================== 事件处理 ====================
  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  // ==================== 调试信息 ====================
  const debugInfo = {
    总数据量: listData.length,
    可视起始索引: startIndex,
    可视结束索引: endIndex,
    实际渲染数量: visibleData.length,
    当前滚动位置: Math.round(scrollTop),
    总高度: Math.round(totalHeight),
    偏移量: Math.round(offsetY),
    性能提升: `${((1 - visibleData.length / listData.length) * 100).toFixed(2)}%`,
  };

  // ==================== 渲染 ====================
  return (
    <div className="virtual-list-page">
      <h1>虚拟列表进阶版 - 不定高度实现</h1>

      {/* 调试信息面板 */}
      <div className="debug-panel">
        <h3>调试信息</h3>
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
        {/* 占位元素 */}
        <div className="virtual-list-phantom" style={{ height: totalHeight }} />

        {/* 实际渲染的内容区域 */}
        <div
          className="virtual-list-content"
          style={{ transform: `translateY(${offsetY}px)` }}
        >
          {visibleData.map((item) => (
            <div
              key={item.id}
              ref={(el) => {
                if (el) itemRefs.current.set(item.id, el);
              }}
              className="virtual-list-item"
              style={{
                height: item.height,
                backgroundColor: item.color,
              }}
            >
              <div className="item-index">#{item.id}</div>
              <div className="item-body">
                <h4>{item.title}</h4>
                <p>{item.content}</p>
                <small style={{ color: '#999' }}>
                  高度: {item.height}px
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 原理说明 */}
      <div className="principle-panel">
        <h3>不定高度虚拟列表的核心改进</h3>
        <ol>
          <li>
            <strong>位置缓存 (Position Cache):</strong>
            预先计算每个 item 的 top、bottom、height，避免运行时重复计算
          </li>
          <li>
            <strong>二分查找定位:</strong>
            使用二分查找快速确定可视区域的起始索引，时间复杂度 O(log n)
          </li>
          <li>
            <strong>动态高度测量:</strong>
            实际项目中可以通过 ResizeObserver 或 ref 动态测量真实高度
          </li>
          <li>
            <strong>预估高度优化:</strong>
            如果高度未知，可以先使用预估高度，渲染后再修正
          </li>
        </ol>
      </div>
    </div>
  );
}
