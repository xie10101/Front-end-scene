//做成异步的原因-- promise经常使用的原因 
import SparkMD5 from 'spark-md5';
const hashHandle = (chunk: Blob):Promise<string>=>{
  
 return new Promise((resolve) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const spark = new SparkMD5.ArrayBuffer();
      spark.append(e.target?.result as ArrayBuffer);
      const hash = spark.end(); // 获取最终 hash
      resolve(hash);
    };
    
    reader.readAsArrayBuffer(chunk);// 读取并生成Hash字符串 
  });
}

export default hashHandle


