import React from 'react'; 
import BallScroll from '../components/ballScroll';
const CHUNK_SIZE = 1024*1024*5;
const WORKER_SIZE = 10

const  BigFile = () => {


// 处理多文件
const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  // console.log(e.target.files)
  const files = e.target.files || []; // FileList 对象
  if (files) {
    // files 是一个类数组对象，包含所有选中的文件
    Array.from(files).forEach(file => {
      console.log('文件名:', file.name);
      console.log('文件大小:', file.size);
      console.log('文件类型:', file.type);
    });
  }
};

const handleBigFileChange =  async  (e: React.ChangeEvent<HTMLInputElement> )=>{
  console.log(e.target.files&&e.target.files[0])
   let bigFile = e.target.files&&e.target.files[0]
   console.time("xie")
   const BlobDatas =  await handleChunk(bigFile) 
   console.log(BlobDatas)
  /*
   主要的处理包括上传接口调用
        文件切片处理  -- 对内部的文件进行 hash值设置 
  */
 console.timeEnd('xie')
}

// 进行文件验证秒传的api调用 

const checkFile = (file: File | null)=>{

  // 一般会 执行 fetch- checkapi 
  if(!file)
  {
    console.log("文件不存在")
    return;
  }
  console.log("文件存在")
}




const handleChunk= async (file: File | null)=>{
 if(!file)
 {
  console.log("文件不存在")
  return;
 }
//   总的切片数量 
  let chunkCount = Math.ceil(file.size/CHUNK_SIZE); // 向上取整 - 排除小数
  let result =Array.from<any>([]);

// 开启 进程 
  let workCount= Math.ceil(chunkCount/WORKER_SIZE); //  4  个 //如果存在多余呢？ 
  
  for(let i=0;i<WORKER_SIZE;i++)
  {
       const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
       worker.postMessage({
        i,
        workCount,
        file,
        chunksize:CHUNK_SIZE,
        chunkCount
       });
  // 接收 时要按照位置放到 result 中 :
        worker.onmessage=(e)=>{
           console.log(e.data)
            const {arr,start,end}  = e.data
            for(let i=start;i<end;i++)
            {
              result[i] = arr[i - start];
            }   
             worker.terminate() 
          }
      }
     return result
}

  return <>
   <div>
    <BallScroll></BallScroll>
   </div>
     <p>
      多文件上传处理 
     </p>
    <input type="file" id='file'  multiple  onChange={handleFileChange} />;
     <p>
     大文件上传   
    </p> 
      <input type="file" id='bigFile' onChange={handleBigFileChange}  />
    </>
};  
export default BigFile;

//  大文件上传 -- 前提是可以服务器提供存储服务 -- 上传接口用于保存传入的文件内容并返回浏览URL 链接; 
/**
 * 
 * 几个阶段性的了解 ：
 *  了解文件的上传的本质是发生了什么 
 * 
*/


/**
 * 文件对象字段 ：
 *  lastModified : 1774884918912
    lastModifiedDate :  Mon Mar 30 2026 23:35:18 GMT+0800 (GMT+08:00)
    toTemporalInstant :  ƒ toTemporalInstant()
    [[Prototype]] :  Object
    name :  "每日一记录 .txt"
    size :  4530
    type : "text/plain"
 */

// 切片处理方法 ：

/**
 *  回顾 - array 的几种包含泛型的创建方式 
 *     const arr: Array<Blob>= []
 *     const arr: Blob[] = []
 *     const arr = Array.from<Blob>([])
 */

  /**
 * 切片应该包含的 
 *   fileName	原文件名
      totalChunks	总切片数
      fileHash	整个文件的哈希（秒传用）
      hash	当前切片的哈希（完整性校验）
      chunkSize 单个切片的大小
      start： 切片起始字节
      end ： 切片终止字节 
      Blob数据 
      index: 切片索引 
  */

/* 哈希值设置 
   1. 先初步实现
   2.之后 webWork-进行增量计算 
*/
