/**
 * 单个任务卡片组件
 * 职责：
 *   1. 展示一条任务的完整信息（标题、描述、分类标签、优先级标签、截止日期）
 *   2. 提供复选框切换完成状态
 *   3. 提供编辑按钮（点击打开编辑弹窗）和删除按钮
 *   4. 点击任务标题也可以触发编辑
 */
import { useState } from 'react'
import { useTodoStore, type Todo, type Priority, type Category, CATEGORY_LABELS } from '../store/todoStore'
import TodoEditModal from './TodoEditModal'

/** 组件接收的属性：一个 Todo 对象 */
interface Props {
  todo: Todo
}

/** 优先级的显示配置：标签文字、文字颜色、背景色、边框色 */
const PRIORITY_CONFIG: Record<Priority, { label: string; text: string; bg: string; border: string }> = {
  high: { label: '高', text: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
  medium: { label: '中', text: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
  low: { label: '低', text: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' },
}

/** 分类的显示配置：文字颜色、背景色、边框色 */
const CATEGORY_STYLES: Record<Category, { text: string; bg: string; border: string }> = {
  work: { text: 'text-[#8b7355]', bg: 'bg-[#f5f0e8]', border: 'border-[#e8e0d4]' },
  study: { text: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200' },
  personal: { text: 'text-purple-700', bg: 'bg-purple-50', border: 'border-purple-200' },
  other: { text: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-200' },
}

export default function TodoItem({ todo }: Props) {
  // 从 Store 中获取切换完成状态和删除任务的方法
  const toggleTodo = useTodoStore((state) => state.toggleTodo)
  const deleteTodo = useTodoStore((state) => state.deleteTodo)
  // 控制编辑弹窗是否显示
  const [showEdit, setShowEdit] = useState(false)

  // 根据当前任务的优先级和分类，获取对应的显示配置
  const priority = PRIORITY_CONFIG[todo.priority]
  const category = CATEGORY_STYLES[todo.category]

  return (
    <>
      {/* 任务卡片主体 */}
      <div className="flex items-start gap-3 p-4 rounded-xl border border-[#e8e0d4]
                      hover:shadow-sm transition-all duration-200 group bg-[#faf8f4]">

        {/* 复选框：点击切换完成/未完成状态 */}
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="w-5 h-5 mt-0.5 rounded-md border-2 border-[#c9a96e] accent-[#3d3427]
                     cursor-pointer transition-colors duration-200 shrink-0"
        />

        {/* 任务内容区域 */}
        <div className="flex-1 min-w-0">
          {/* 任务标题：点击可触发编辑 */}
          <p
            onClick={() => setShowEdit(true)}
            className={`text-sm font-medium leading-relaxed transition-all duration-200 cursor-pointer
              ${todo.completed ? 'line-through text-[#c4b8a5]' : 'text-[#5c4a32] hover:text-[#8b7355]'}`}
          >
            {todo.title}
          </p>

          {/* 任务描述（如果有） */}
          {todo.description && (
            <p className={`text-xs mt-0.5 leading-relaxed
              ${todo.completed ? 'text-[#d5cdbf]' : 'text-[#8b7355]'}`}>
              {todo.description}
            </p>
          )}

          {/* 标签行：分类标签 + 优先级标签 + 截止日期 */}
          <div className="flex items-center gap-2 mt-2">
            {/* 分类标签 */}
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium border ${category.bg} ${category.text} ${category.border}`}>
              {CATEGORY_LABELS[todo.category]}
            </span>
            {/* 优先级标签 */}
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium border ${priority.bg} ${priority.text} ${priority.border}`}>
              {priority.label}
            </span>
            {/* 截止日期（如果有） */}
            {todo.dueDate && (
              <span className="text-[10px] text-[#c4b8a5]">{todo.dueDate}</span>
            )}
          </div>
        </div>

        {/* 操作按钮区域：鼠标悬停时显示 */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200 shrink-0">
          {/* 编辑按钮 */}
          <button
            onClick={() => setShowEdit(true)}
            className="p-1.5 rounded-lg text-[#c4b8a5] hover:text-[#8b7355] hover:bg-[#f0ebe3]
                       transition-all duration-200"
            title="编辑"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>

          {/* 删除按钮 */}
          <button
            onClick={() => deleteTodo(todo.id)}
            className="p-1.5 rounded-lg text-[#c4b8a5] hover:text-red-500 hover:bg-red-50
                       transition-all duration-200"
            title="删除"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* 编辑弹窗：点击编辑按钮或标题时显示 */}
      {showEdit && (
        <TodoEditModal todo={todo} onClose={() => setShowEdit(false)} />
      )}
    </>
  )
}
