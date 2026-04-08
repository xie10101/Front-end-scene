import  React from 'react'
import  {Upload ,message ,Button} from "antd"
import type { UploadProps } from 'antd';
// import { UploadOutlined } from '@ant-design/icons';


const props: UploadProps = {
  name: 'file',
  action: 'https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload',
  headers: {
    authorization: 'authorization-text',
  },
  onChange(info) {
    if (info.file.status !== 'uploading') {
      console.log(info.file, info.fileList);
    }
    if (info.file.status === 'done') {
      message.success(`${info.file.name} file uploaded successfully`);
    } else if (info.file.status === 'error') {
      message.error(`${info.file.name} file upload failed.`);
    }
  },
};

export  default function ImgsUpload() { 
    return ( 
        <div style={{ padding: '1rem' ,width:'100%' ,height:'100%' ,display:'flex' ,justifyContent:'center' ,alignItems:'center'}}>    
            2323423
            <Button>Upload</Button>
              {/* <Upload {...props}>
                <Button >Click to Upload</Button>
            </Upload> */}
            <Button>xiex</Button>
        </div> 
    )
} 