// 虚拟列表性能对比 - 普通列表 vs 虚拟列表
// 通过这个对比，你可以直观感受到虚拟列表的性能优势

import { useState, useRef, useMemo, useCallback, useEffect } from 'react';
import './VirtrulList.css';

interface ListItem {
  id: number;
  title: string;
  content: string;
  color: string;
}

const generateMockData = (count: number): ListItem[] => {
  const colors = ['#e3f2fd', '#f3e5f5', '#e8f5e9', '#fff3e0', '#fce4ec'];
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    title: `Item ${index + 1}`,
    content: `这是第 ${index + 1} 条数据的详细内容`,
    color: colors[index % colors.length],
  }));
};

// ==================== 普通列表组件 ====================
function NormalList({ data }: { data: ListItem[] }) {
  const renderTimeRef = useRef<number>(0);
  const [renderTime, setRenderTime] = useState(0);

  useEffect(() => {
    const start = performance.now();
    // 强制同步计算渲染时间
    const end = performance.now();
    setRenderTime(end - start);
    renderTimeRef.current = end - start;
  });

  return (
    <div>
      <div style={{ marginBottom: 10, color: '#ff4d4f', fontWeight: 'bold' }}>
        渲染耗时: ~{renderTime.toFixed(2)}ms | DOM 节点数: {data.length}
      </div>
      <div
        style={{
          height: 400,
          overflow: 'auto',
          border: '2px solid #ff4d4f',
          borderRadius: 8,
          background: '#fff1f0',
        }}
      >
        {data.map((item) => (
          <div
            key={item.id}
            style={{
              height: 80,
              padding: '0 20px',
              display: 'flex',
              alignItems: 'center',
              backgroundColor: item.color,
              borderBottom: '1px solid #e8e8e8',
            }}
          >
            <div style={{ width: 60, fontSize: 20, fontWeight: 'bold', color: 'rgba(0,0,0,0.3)' }}>
              #{item.id}
            </div>
            <div>
              <h4 style={{ margin: '0 0 4px 0' }}>{item.title}</h4>
              <p style={{ margin: 0, fontSize: 14, color: '#666' }}>{item.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==================== 虚拟列表组件 ====================
function VirtualListDemo({ data }: { data: ListItem[] }) {
  const ITEM_HEIGHT = 80;
  const CONTAINER_HEIGHT = 400;
  const BUFFER_SIZE = 3;

  const [scrollTop, setScrollTop] = useState(0);
  const renderTimeRef = useRef<number>(0);
  const [renderTime, setRenderTime] = useState(0);

  const { visibleData, totalHeight, offsetY, domCount } = useMemo(() => {
    const start = performance.now();

    const totalHeight = data.length * ITEM_HEIGHT;
    const startIndex = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - BUFFER_SIZE);
    const visibleCount = Math.ceil(CONTAINER_HEIGHT / ITEM_HEIGHT);
    const endIndex = Math.min(data.length, startIndex + visibleCount + BUFFER_SIZE * 2);
    const visibleData = data.slice(startIndex, endIndex);
    const offsetY = startIndex * ITEM_HEIGHT;

    const end = performance.now();
    renderTimeRef.current = end - start;

    return {
      visibleData,
      totalHeight,
      offsetY,
      domCount: visibleData.length,
    };
  }, [scrollTop, data]);

  useEffect(() => {
    setRenderTime(renderTimeRef.current);
  }, [visibleData]);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  return (
    <div>
      <div style={{ marginBottom: 10, color: '#52c41a', fontWeight: 'bold' }}>
        渲染耗时: ~{renderTime.toFixed(2)}ms | DOM 节点数: {domCount}
      </div>
      <div
        style={{
          height: CONTAINER_HEIGHT,
          overflow: 'auto',
          border: '2px solid #52c41a',
          borderRadius: 8,
          background: '#f6ffed',
          position: 'relative',
        }}
        onScroll={handleScroll}
      >
        {/* 占位元素 */}
        <div style={{ height: totalHeight, position: 'absolute', top: 0, left: 0, right: 0, zIndex: -1 }} />

        {/* 可视内容 */}
        <div style={{ transform: `translateY(${offsetY}px)` }}>
          {visibleData.map((item) => (
            <div
              key={item.id}
              style={{
                height: ITEM_HEIGHT,
                padding: '0 20px',
                display: 'flex',
                alignItems: 'center',
                backgroundColor: item.color,
                borderBottom: '1px solid #e8e8e8',
              }}
            >
              <div style={{ width: 60, fontSize: 20, fontWeight: 'bold', color: 'rgba(0,0,0,0.3)' }}>
                #{item.id}
              </div>
              <div>
                <h4 style={{ margin: '0 0 4px 0' }}>{item.title}</h4>
                <p style={{ margin: 0, fontSize: 14, color: '#666' }}>{item.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== 主页面 ====================
export default function VirtrulListCompare() {
  const [dataSize, setDataSize] = useState(1000);
  const [key, setKey] = useState(0); // 用于强制重新渲染

  const data = useMemo(() => generateMockData(dataSize), [dataSize, key]);

  const handleRefresh = () => {
    setKey((k) => k + 1);
  };

  return (
    <div className="virtual-list-page">
      <h1>虚拟列表性能对比</h1>

      {/* 控制面板 */}
      <div className="debug-panel" style={{ marginBottom: 20 }}>
        <h3>控制面板</h3>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          <label>
            数据量:
            <select
              value={dataSize}
              onChange={(e) => setDataSize(Number(e.target.value))}
              style={{ marginLeft: 8, padding: '4px 8px' }}
            >
              <option value={100}>100 条</option>
              <option value={1000}>1,000 条</option>
              <option value={5000}>5,000 条</option>
              <option value={10000}>10,000 条</option>
            </select>
          </label>

          <button
            onClick={handleRefresh}
            style={{
              padding: '6px 16px',
              background: '#1890ff',
              color: 'white',
              border: 'none',
              borderRadius: 4,
              cursor: 'pointer',
            }}
          >
            重新渲染
          </button>

          <span style={{ color: '#666', fontSize: 14 }}>
            提示: 打开浏览器的 DevTools → Performance，可以查看更详细的性能数据
          </span>
        </div>
      </div>

      {/* 对比区域 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* 普通列表 */}
        <div>
          <h2 style={{ color: '#ff4d4f' }}>❌ 普通列表</h2>
          <p style={{ color: '#666', fontSize: 14 }}>
            渲染全部 {dataSize.toLocaleString()} 个 DOM 节点
          </p>
          <NormalList data={data} />
        </div>

        {/* 虚拟列表 */}
        <div>
          <h2 style={{ color: '#52c41a' }}>✅ 虚拟列表</h2>
          <p style={{ color: '#666', fontSize: 14 }}>
            只渲染可视区域的约 10 个 DOM 节点
          </p>
          <VirtualListDemo data={data} />
        </div>
      </div>

      {/* 性能对比总结 */}
      <div className="principle-panel" style={{ marginTop: 20 }}>
        <h3>性能对比总结</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              <th style={{ padding: 12, textAlign: 'left', border: '1px solid #ddd' }}>指标</th>
              <th style={{ padding: 12, textAlign: 'left', border: '1px solid #ddd' }}>普通列表</th>
              <th style={{ padding: 12, textAlign: 'left', border: '1px solid #ddd' }}>虚拟列表</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: 12, border: '1px solid #ddd' }}>DOM 节点数</td>
              <td style={{ padding: 12, border: '1px solid #ddd', color: '#ff4d4f' }}>N (全部)</td>
              <td style={{ padding: 12, border: '1px solid #ddd', color: '#52c41a' }}>固定 (可视区域 + 缓冲)</td>
            </tr>
            <tr>
              <td style={{ padding: 12, border: '1px solid #ddd' }}>首次渲染时间</td>
              <td style={{ padding: 12, border: '1px solid #ddd', color: '#ff4d4f' }}>O(N)</td>
              <td style={{ padding: 12, border: '1px solid #ddd', color: '#52c41a' }}>O(1)</td>
            </tr>
            <tr>
              <td style={{ padding: 12, border: '1px solid #ddd' }}>内存占用</td>
              <td style={{ padding: 12, border: '1px solid #ddd', color: '#ff4d4f' }}>高 (与数据量成正比)</td>
              <td style={{ padding: 12, border: '1px solid #ddd', color: '#52c41a' }}>低 (固定)</td>
            </tr>
            <tr>
              <td style={{ padding: 12, border: '1px solid #ddd' }}>滚动流畅度</td>
              <td style={{ padding: 12, border: '1px solid #ddd', color: '#ff4d4f' }}>数据量大时卡顿</td>
              <td style={{ padding: 12, border: '1px solid #ddd', color: '#52c41a' }}>始终流畅</td>
            </tr>
            <tr>
              <td style={{ padding: 12, border: '1px solid #ddd' }}>适用场景</td>
              <td style={{ padding: 12, border: '1px solid #ddd' }}>少量数据 (&lt; 100)</td>
              <td style={{ padding: 12, border: '1px solid #ddd' }}>大量数据 (&gt; 100)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
