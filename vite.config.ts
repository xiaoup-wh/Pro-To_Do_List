/**
 * Vite 构建工具配置文件
 * - 引入 React 插件：支持 JSX/TSX 语法
 * - 引入 Tailwind CSS 插件：自动编译样式
 */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // 注册插件：React + Tailwind CSS
  plugins: [react(), tailwindcss()],
})
