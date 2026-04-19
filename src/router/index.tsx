// react - router 使用 

import { lazy, Suspense, ReactNode } from 'react'
import { createBrowserRouter, RouteObject } from 'react-router-dom'
import App from '../App'

// 动态导入组件以支持代码分割
const Tabs = lazy(() => import('../components/Tabs'))
const Card = lazy(() => import('../components/Card'))
const Modal = lazy(() => import('../components/Modal'))
const Test =  lazy(()=> import('../pages/Test') )
const VirtrulList = lazy(()=> import('../pages/VirtrulList'))
const CacheLog = lazy(()=> import('../pages/httpCache'))
const BigFile = lazy(()=>import("../pages/bigFile"))
/**
 * 动态导入 HookForm 页面组件的懒加载函数
 * 用于 React Router 的懒加载配置，实现代码分割和按需加载
 */
const HookForm = lazy(()=>import("../pages/HookForm"))
import ImgsUpload from '../pages/imgsUpload'
import ImgPreview from '../pages/ImgPreview'
// 加载中组件
const LoadingFallback = (): ReactNode => (
  <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>
)

// 包装组件以添加加载状态
const withSuspense = (Component: React.LazyExoticComponent<() => JSX.Element>): ReactNode => (
  <Suspense fallback={<LoadingFallback />}>
    <Component />
  </Suspense>
)

// 定义路由配置
const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
        {
            path: '/',
            element:   withSuspense(ImgsUpload) 
        },
      {
        path: '/tabs',
        element: withSuspense(Tabs),
      },
      {
        path: '/card',
        element: withSuspense(Card),
      },
      {
        path: '/modal',
        element: withSuspense(Modal),
      },
      {
        path:"Test",
        element: withSuspense(Test)
      },
      {
        path:"/VirtrulList",
        element: withSuspense( VirtrulList)
      },{
            path:"/fileLoad",
            element: withSuspense(BigFile)
      },{
           path:"/ImgPreview",
           element:<ImgPreview></ImgPreview>
      },{
         path:"/CacheLog",
         element:withSuspense(CacheLog)
      },{
        path:"/HookForm",
        element:withSuspense(HookForm)  
      }
    ],
  },
]

// 创建 router 实例
const router = createBrowserRouter(routes)

export default router
