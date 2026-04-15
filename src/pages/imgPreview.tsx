import ImgPreviewCom, { useImagePreview } from '../components/Imgpreview';
import BaseImgPreview from '../components/baseImgPreview';
// 模拟图片数据
const mockImages = [
  {
    url: 'https://picsum.photos/800/600?random=1',
    alt: '示例图片 1',
  },
  {
    url: 'https://picsum.photos/800/600?random=2',
    alt: '示例图片 2',
  },
  {
    url: 'https://picsum.photos/800/600?random=3',
    alt: '示例图片 3',
  },
  {
    url: 'https://picsum.photos/800/600?random=4',
    alt: '示例图片 4',
  },
];

const ImgPreview = () => {
  const { visible, index, open, close } = useImagePreview(); //这个钩子用于控制图片预览组件的显示隐藏 ？ 

  const handleChange = (files:any) => {
    // console.log('上传的文件:', files.map(f=> f.file));
  };
  return (
    <div style={{ padding: '20px' }}>
      <h2>图片预览演示</h2>
      
      {/* 图片网格展示 */}
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '16px',
          marginTop: '20px'
        }}
      >
        {mockImages.map((img, idx) => (
          <div 
            key={idx}
            onClick={() => open(idx)}
            style={{
              cursor: 'pointer',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s',
            }}
          >
            <img
              src={img.url}
              alt={img.alt}
              style={{
                width: '100%',
                height: '150px',
                objectFit: 'cover',
              }}
            />
          </div>
        ))}
      </div>

      <p style={{ marginTop: '16px', color: '#666' }}>
        点击任意图片可打开预览
        
      </p>
    

        {/* 图片预览组件 */}
        <ImgPreviewCom
          images={mockImages}
          visible={visible}
          defaultIndex={index}
          onClose={close}
        />
     <div >
          <BaseImgPreview
          maxCount={9}        // 最多9张
          maxSize={5}         // 单张最大5MB
          accept="image/*"    // 接受图片类型
          onChange={handleChange}
        ></BaseImgPreview>
     </div>
    </div>
  );
};

export default ImgPreview;
