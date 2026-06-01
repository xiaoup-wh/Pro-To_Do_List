/**
 * 根组件 — 整个页面的布局容器
 * 职责：
 *   1. 定义页面整体结构：顶部标题 + 左右分栏主体
 *   2. 左侧栏：统计数据面板 + 分类筛选
 *   3. 右侧主区域：任务输入表单 + 任务列表
 *   4. 响应式适配：桌面端左右分栏，移动端自动堆叠为单列
 */
import TodoInput from './components/TodoInput'
import TodoStats from './components/TodoStats'
import CategoryFilter from './components/CategoryFilter'
import TodoList from './components/TodoList'

function App() {
  return (
    // 页面最外层容器：米色背景，最小高度占满屏幕
    <div className="min-h-screen bg-[#f5f0e8]">

      {/* ========== 顶部标题栏 ========== */}
      <div className="px-6 py-6 sm:py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#3d3427]">王鸿的待办清单</h1>
          <p className="text-sm text-[#c4b8a5] mt-1">高效管理每日任务</p>
        </div>
      </div>

      {/* ========== 主体内容区（左右分栏） ========== */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        {/* flex-col：移动端上下堆叠；lg:flex-row：桌面端左右并排 */}
        <div className="flex flex-col lg:flex-row gap-6">

          {/* ----- 左侧栏（固定宽度 256px） ----- */}
          <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-5">
            <TodoStats />
            <CategoryFilter />
          </aside>

          {/* ----- 右侧主区域（自适应宽度，占据剩余空间） ----- */}
          <main className="flex-1 min-w-0 flex flex-col gap-5">
            <TodoInput />
            <TodoList />
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
