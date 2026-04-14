// onmessage - 监听执行 

// self 代表 Worker 的全局对象 类似 -= windows 
import hashHandle from './hash.ts';
self.onmessage =  async function(e) {
  const {i,
        workCount,
        file,chunkSize,chunkCount} = e.data;

     // 计算 切分区间 ：
     let start = i * workCount;
     let end = Math.min(start + workCount, chunkCount); // 注意 
     let arr = []

     let chunkIndex, chunkStart, chunkEnd;
     for(let i= start;i<end;i++ )
     {
         // 切片中起始和终止字节数
        chunkIndex = i;
        chunkStart = i * chunkSize;
        let endchunk = chunkStart + chunkSize
        if(endchunk>file.size)
        {
          endchunk =file.size
        }
        chunkEnd = endchunk; // 此处的end 需要保证不超出
        let blobdata= file.slice(chunkStart, chunkEnd);     
        const hash = await hashHandle(blobdata) // 此处应该 处理为多个 promise all 执行 

      // 处理时需要保证 对应切片顺序一致 
        arr.push({
          Blod:blobdata,
          hash,
          chunkStart,
          chunkEnd,
          chunkCount,
          index:i,
          chunkSize:chunkEnd-chunkStart
        })
     }
        
      self.postMessage({
        arr,start,end
      })
};


     
  /*
  for(let i = 0; i < chunkCount; i++) {
    // 切片中起始和终止字节数
    chunkIndex = i;
    chunkStart = i * CHUNK_SIZE;
    let end = chunkStart + CHUNK_SIZE
    if(end>file.size)
    {
      end =file.size
    }
    chunkEnd = end; // 此处的end 需要保证不超出
    let blobdata= file.slice(chunkStart, chunkEnd);     
    const hash = await hashHandle(blobdata) // 此处应该 处理为多个 promise all 执行 

    // 处理时需要保证 对应切片顺序一致 
    result.push({
      Blod:blobdata,
      hash,
      chunkStart,
      chunkEnd,
      chunkCount,
      index:i,
      chunkSize:chunkEnd-chunkStart
    })
  }
*/
