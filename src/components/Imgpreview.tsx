import { useState, useCallback } from 'react';
import './imgPreview.css';

interface ImageItem {
  url: string;
  alt?: string;
}

interface ImgPreviewProps {
  images: ImageItem[];
  visible?: boolean;
  defaultIndex?: number;
  onClose?: () => void;
}

const ImgPreviewCom: React.FC<ImgPreviewProps> = ({
  images=[],
  visible = false,
  defaultIndex = 0,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(defaultIndex);
  const [isZoomed, setIsZoomed] = useState(false);

  const currentImage = images[currentIndex];

  // 上一张
  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    setIsZoomed(false);
  }, [images.length]);

  // 下一张
  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    setIsZoomed(false);
  }, [images.length]);

  // 键盘事件
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          prev();
          break;
        case 'ArrowRight':
          next();
          break;
        case 'Escape':
          onClose?.();
          break;
      }
    },
    [prev, next, onClose]
  );

  if (!visible) return null;

  return (
    <div className="img-preview-overlay" onKeyDown={handleKeyDown} tabIndex={0}>
      {/* 工具栏 */}
      <div className="img-preview-toolbar">
        <span className="img-preview-counter">
          {currentIndex + 1} / {images.length}
        </span>
        <div className="img-preview-actions">
          <button onClick={() => setIsZoomed(!isZoomed)} title="缩放">
            {isZoomed ? '缩小' : '放大'}
          </button>
          <button onClick={onClose} title="关闭">
            ✕
          </button>
        </div>
      </div>

      {/* 关闭按钮 */}
      <button className="img-preview-close" onClick={onClose}>
        ✕
      </button>

      {/* 图片区域 */}
      <div className="img-preview-content">
        {/* 左侧导航 */}
        {images.length > 1 && (
          <button className="img-preview-nav img-preview-nav-left" onClick={prev}>
            ‹
          </button>
        )}

        <img
          src={currentImage?.url}
          alt={currentImage?.alt || `图片 ${currentIndex + 1}`}
          className={`img-preview-image ${isZoomed ? 'zoomed' : ''}`}
          onClick={() => setIsZoomed(!isZoomed)}
        />

        {/* 右侧导航 */}
        {images.length > 1 && (
          <button className="img-preview-nav img-preview-nav-right" onClick={next}>
            ›
          </button>
        )}
      </div>

      {/* 缩略图列表 */}
      {images.length > 1 && (
        <div className="img-preview-thumbnails">
          {images.map((img, index) => (
            <img
              key={index}
              src={img.url}
              alt={img.alt || `缩略图 ${index + 1}`}
              className={`img-preview-thumb ${index === currentIndex ? 'active' : ''}`}
              onClick={() => {
                setCurrentIndex(index);
                setIsZoomed(false);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// 简单的单图预览 Hook
export const useImagePreview = () => {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  const open = (imgIndex: number = 0) => {
    setIndex(imgIndex);
    setVisible(true);
  };

  const close = () => setVisible(false);

  return { visible, index, open, close };
};


export default ImgPreviewCom