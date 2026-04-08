//  大文件上传 ：

export const bigFile = () => { 

    // 1. 选文件拿到File
inp.onchange = e => {
  const file = e.target.files[0]

  // 2. 预览（用FileReader）
  const reader = new FileReader()
  reader.onload = ev => img.src = ev.target.result
  reader.readAsDataURL(file)

  // 3. 组装FormData上传
  const fd = new FormData()
  fd.append('file', file, file.name)

  // 4. 发请求
  fetch('/upload', {
    method: 'POST',
    body: fd // 无需手动加Content-Type，浏览器自动补
  })
}

    return (
        <>
             <input type="file" onChange={} /> 
        </>
    )
}; 


