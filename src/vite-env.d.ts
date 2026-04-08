/// <reference types="vite/client" />


//  针对 css Module的 类型声明文件  -- Vite 的补充环境类型 
declare module '*.module.css' {
  const classes: Record<string, string>
  export default classes
}

declare module '*.css' {
  const content: string
  export default content
}
