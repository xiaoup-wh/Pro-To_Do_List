/**
 * 应用入口文件
 * 职责：把 React 应用（App 组件）挂载到 HTML 页面中的 <div id="root"> 元素上
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'   // 引入全局样式（Tailwind CSS）
import App from './App'

// 找到 HTML 中 id 为 root 的 DOM 元素，用 React 渲染 App 组件进去
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
