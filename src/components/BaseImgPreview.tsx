import { useState, useRef, useCallback } from 'react';
import './baseImgPreview.css';

interface ImageFile {
  file: File;
  preview: string;
  name: string;
  size: number;
}

interface BaseImgPreviewProps {
  children?: React.ReactNode;  // 子元素
  maxCount?: number;       // 最大图片数量
  maxSize?: number;        // 单个文件最大大小（MB）
  accept?: string;         // 接受的图片类型
  onChange?: (files: ImageFile[]) => void;
}

const BaseImgPreview: React.FC<BaseImgPreviewProps> = ({
  maxCount = 9,
  maxSize = 5,
  accept = 'image/*',
  onChange,
}) => {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // 格式化文件大小
  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  // 创建预览 URL
  const createPreview = (file: File): string => {
    return URL.createObjectURL(file);
  };

  // 处理文件选择
  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      addFiles(files);
      // 清空 input 以便选择相同文件时能再次触发
      if (inputRef.current) inputRef.current.value = '';
    },
    [images, maxCount, maxSize]
  );

  // 添加文件
  const addFiles = (files: File[]) => {
    const validFiles = files.filter((file) => {
      // 检查是否是图片
      if (!file.type.startsWith('image/')) {
        console.warn(`${file.name} 不是图片文件`);
        return false;
      }
      // 检查大小
      if (file.size > maxSize * 1024 * 1024) {
        console.warn(`${file.name} 超过 ${maxSize}MB 限制`);
        return false;
      }
      return true;
    });

    // 检查数量限制
    const remainingSlots = maxCount - images.length;
    const filesToAdd = validFiles.slice(0, remainingSlots);

    const newImages: ImageFile[] = filesToAdd.map((file) => ({
      file,
      preview: createPreview(file),
      name: file.name,
      size: file.size,
    }));

    const updatedImages = [...images, ...newImages];
    setImages(updatedImages);
    onChange?.(updatedImages);
  };

  // 删除图片
  const handleRemove = useCallback(
    (index: number) => {
      // 释放预览 URL
      URL.revokeObjectURL(images[index].preview);
      
      const updatedImages = images.filter((_, i) => i !== index);
      setImages(updatedImages);
      onChange?.(updatedImages);
      
      // 关闭预览
      if (previewIndex === index) {
        setPreviewIndex(null);
      } else if (previewIndex !== null && previewIndex > index) {
        setPreviewIndex(previewIndex - 1);
      }
    },
    [images, previewIndex, onChange]
  );

  // 拖拽处理
  const handleDragOver = (e: React.DragEvent) => {
    console.log("元素移动")
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
      console.log("拖离目标元素")
    e.preventDefault();
    setIsDragging(false);

  };

  const handleDrop = (e: React.DragEvent) => { //  
    console.log("元素被拖动时持续触发")
    console.log(e.dataTransfer)
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    addFiles(files);
  };

  // 点击上传区域
  const handleClick = () => {
    inputRef.current?.click();
  };

  // 预览导航
  const goToPrev = () => {
    if (previewIndex !== null && previewIndex > 0) {
      setPreviewIndex(previewIndex - 1);
    }
  };

  const goToNext = () => {
    if (previewIndex !== null && previewIndex < images.length - 1) {
      setPreviewIndex(previewIndex + 1);
    }
  };

  // 键盘事件
  const handlePreviewKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setPreviewIndex(null);
    } else if (e.key === 'ArrowLeft') {
      goToPrev();
    } else if (e.key === 'ArrowRight') {
      goToNext();
    }
  };

  return (
    <div className="base-img-preview">
      {/* 上传区域 */}
      <div
        className={`upload-area ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
        <div className="upload-content">
          <span className="upload-icon">+</span>
          <span className="upload-text">
            点击或拖拽上传图片
            <br />
            <small>最多 {maxCount} 张，单张不超过 {maxSize}MB</small>
          </span>
        </div>
      </div>

      {/* 图片预览网格 */}
      {images.length > 0 && (
        <div className="image-grid">
          {images.map((img, index) => (
            <div key={img.preview} className="image-item">
              <img src={img.preview} alt={img.name} />
              <div className="image-overlay">
                <button
                  className="preview-btn"
                  onClick={() => setPreviewIndex(index)}
                >
                  预览
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleRemove(index)}
                >
                  删除
                </button>
              </div>
              <div className="image-info">
                <span className="image-name">{img.name}</span>
                <span className="image-size">{formatSize(img.size)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 全屏预览 */}
      {previewIndex !== null && images[previewIndex] && (
        <div
          className="preview-modal"
          onKeyDown={handlePreviewKeyDown}
          tabIndex={0}
          onClick={() => setPreviewIndex(null)}
        >
          <div className="preview-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="preview-close"
              onClick={() => setPreviewIndex(null)}
            >
              ✕
            </button>
            
            {images.length > 1 && (
              <>
                <button
                  className="preview-nav prev"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToPrev();
                  }}
                  disabled={previewIndex === 0}
                >
                  ‹
                </button>
                <button
                  className="preview-nav next"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToNext();
                  }}
                  disabled={previewIndex === images.length - 1}
                >
                  ›
                </button>
              </>
            )}

            <img
              src={images[previewIndex].preview}
              alt={images[previewIndex].name}
              className="preview-image"
            />
            
            <div className="preview-info">
              <span>{images[previewIndex].name}</span>
              <span>
                {previewIndex + 1} / {images.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BaseImgPreview;
