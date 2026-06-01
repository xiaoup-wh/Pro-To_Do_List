/**
 * 任务列表容器组件（右侧主区域下方）
 * 职责：
 *   1. 从 Store 中获取所有任务，并根据分类筛选和搜索关键词进行过滤
 *   2. 显示"今日任务"标题和搜索框
 *   3. 渲染过滤后的任务列表，或显示空状态提示
 */
import { useTodoStore } from '../store/todoStore'
import TodoItem from './TodoItem'

export default function TodoList() {
  // 从 Store 中获取数据和筛选条件
  const todos = useTodoStore((state) => state.todos)
  const activeCategory = useTodoStore((state) => state.activeCategory)
  const searchQuery = useTodoStore((state) => state.searchQuery)
  const setSearchQuery = useTodoStore((state) => state.setSearchQuery)

  /**
   * 根据筛选条件过滤任务列表
   * - 分类筛选：如果选了具体分类，只显示该分类的任务
   * - 关键词搜索：在标题和描述中查找匹配的关键词（不区分大小写）
   */
  const filteredTodos = todos.filter((todo) => {
    // 分类过滤
    if (activeCategory !== 'all' && todo.category !== activeCategory) return false
    // 关键词过滤（如果搜索框有内容）
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      return (
        todo.title.toLowerCase().includes(q) ||
        todo.description.toLowerCase().includes(q)
      )
    }
    return true
  })

  return (
    <div className="p-5 rounded-2xl bg-white border border-[#e8e0d4] shadow-sm">
      {/* 头部：标题 + 搜索框 */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-[#5c4a32]">今日任务</h3>

        {/* 搜索框：输入关键词实时过滤任务 */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索任务..."
            className="pl-9 pr-4 py-2 rounded-xl border border-[#e8e0d4] bg-[#faf8f4]
                       text-sm text-[#5c4a32] placeholder-[#c4b8a5] w-48
                       focus:outline-none focus:ring-2 focus:ring-[#c9a96e] focus:border-transparent
                       focus:w-64 transition-all duration-300"
          />
          {/* 搜索图标（放大镜） */}
          <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c4b8a5]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* 任务列表：有任务时渲染列表，无任务时显示空状态提示 */}
      {filteredTodos.length === 0 ? (
        // 空状态：没有任务时显示友好提示
        <div className="text-center py-16 text-[#c4b8a5]">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mx-auto mb-4 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p className="text-lg">暂无待办事项</p>
          <p className="text-sm mt-1">在上方输入框添加一个新任务吧</p>
        </div>
      ) : (
        // 任务列表：遍历过滤后的任务，每个任务渲染一个 TodoItem 组件
        <div className="flex flex-col gap-3">
          {filteredTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  )
}
