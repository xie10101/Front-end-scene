import { useState, useEffect, useCallback } from 'react';
import './httpCache.css';

interface CacheLog {
  time: string;
  type: 'request' | 'response' | 'cache' | 'error';
  message: string;
  details?: Record<string, string>;
}

const HttpCacheDemo = () => {
  const [logs, setLogs] = useState<CacheLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [responseData, setResponseData] = useState<unknown>(null);
  const [requestCount, setRequestCount] = useState(0);

  // 添加日志
  const addLog = useCallback((type: CacheLog['type'], message: string, details?: Record<string, string>) => {
    const now = new Date();
    const time = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit', fractionalSecondDigits: 3 });
    setLogs(prev => [...prev, { time, type, message, details }]);
  }, []);

  // 发送请求
  const fetchWithCache = async () => {
    setLoading(true);
    setRequestCount(prev => prev + 1);
    addLog('request', '发送请求到 /api/countries/strong-cache');
    try {
      const startTime = performance.now();
      const response = await fetch('http://localhost:3001/api/countries/negotiate-cache', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
       console.log(response)
      const endTime = performance.now();
      const duration = (endTime - startTime).toFixed(2);

      // 获取响应头信息
      const headers: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        headers[key] = value;
      });

      addLog('response', `响应状态: ${response.status} (${duration}ms)`, headers);

      // 判断是否命中缓存（通过响应头或状态）
      const xCacheStatus = headers['x-cache'] || headers['x-cache-status'];
      if (xCacheStatus === 'HIT' || xCacheStatus === 'Cache') {
        addLog('cache', '✅ 命中缓存！', { status: xCacheStatus });
      } else {
        addLog('cache', '📦 未命中缓存，从服务器获取', { status: xCacheStatus || 'MISS' });
      }

      const data = await response.json();
      setResponseData(data);
      addLog('response', `数据大小: ${JSON.stringify(data).length} 字符`);

    } catch (error) {
      addLog('error', `请求失败: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  // 带缓存控制的请求
  const fetchWithNoCache = async () => {
    setLoading(true);
    setRequestCount(prev => prev + 1);

    addLog('request', '发送 no-cache 请求（禁用缓存）');

    try {
      const response = await fetch('http://localhost:3000/api/countries/strong-cache', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache',
        },
      });

      const headers: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        headers[key] = value;
      });

      addLog('response', `响应状态: ${response.status}`, headers);
      const data = await response.json();
      setResponseData(data);

    } catch (error) {
      addLog('error', `请求失败: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  // 清理日志
  const clearLogs = () => {
    setLogs([]);
    setResponseData(null);
    setRequestCount(0);
  };

  // 组件挂载时自动请求一次
  useEffect(() => {
    fetchWithCache();
  }, []);

  // 刷新数据
  const refresh = () => fetchWithCache();
  const refreshNoCache = () => fetchWithNoCache();

  return (
    <div className="http-cache-demo">
      <h1>HTTP 缓存演示</h1>
      <p className="subtitle">测试 API: http://localhost:3000/api/countries/strong-cache</p>

      <div className="control-panel">
        <div className="button-group">
          <button onClick={refresh} disabled={loading} className="btn-primary">
            {loading ? '加载中...' : '发送请求'}
          </button>
          <button onClick={refreshNoCache} disabled={loading} className="btn-secondary">
            禁用缓存请求
          </button>
          <button onClick={clearLogs} className="btn-outline">
            清理日志
          </button>
        </div>

        <div className="stats">
          <span>请求次数: <strong>{requestCount}</strong></span>
        </div>
      </div>

      
      {responseData ? (
        <div className="response-section">
          <h3>响应数据</h3>
          <pre className="response-json">
            {JSON.stringify(responseData, null, 2)}
          </pre>
         {/* JSX 会自动处理 标签包裹的文字-删除空格和换行  */}
        </div>
      ): null}

      {/* 日志区域 */}
      <div className="log-section">
        <h3>请求日志</h3>
        <div className="log-list">
          {logs.length === 0 ? (
            <p className="no-logs">暂无日志</p>
          ) : (
            logs.map((log, index) => (
              <div key={index} className={`log-item log-${log.type}`}>
                <span className="log-time">{log.time}</span>
                <span className="log-type">{log.type.toUpperCase()}</span>
                <span className="log-message">{log.message}</span>
                {log.details && (
                  <div className="log-details">
                    {Object.entries(log.details).map(([key, value]) => (
                      <span key={key} className="detail-item">
                        <strong>{key}:</strong> {value}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* 缓存说明 */}
      <div className="cache-info">
        <h3>HTTP 缓存机制说明</h3>
        <div className="info-grid">
          <div className="info-card">
            <h4>Cache-Control</h4>
            <p>控制缓存行为的指令</p>
            <ul>
              <li><code>max-age=3600</code> - 缓存有效期</li>
              <li><code>no-cache</code> - 每次需验证</li>
              <li><code>no-store</code> - 不缓存</li>
            </ul>
          </div>
          <div className="info-card">
            <h4>ETag</h4>
            <p>资源版本标识</p>
            <ul>
              <li>服务器生成的内容哈希</li>
              <li>变更时 ETag 变化</li>
              <li>用于条件请求验证</li>
            </ul>
          </div>
          <div className="info-card">
            <h4>Last-Modified</h4>
            <p>资源最后修改时间</p>
            <ul>
              <li>服务端返回修改时间</li>
              <li>可配合 If-Modified-Since</li>
              <li>304 响应表示未修改</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HttpCacheDemo;
