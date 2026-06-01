/**
 * 任务输入表单组件（右侧主区域顶部）
 * 职责：
 *   1. 提供输入框让用户填写任务信息（标题、分类、优先级）
 *   2. 点击"添加"按钮或按回车键，将新任务添加到 Store 中
 *   3. 添加成功后自动清空表单
 */
import { useState } from 'react'
import { useTodoStore, type Priority, type Category, type TodoFormData } from '../store/todoStore'

/** 表单的初始空值 */
const INITIAL_FORM: TodoFormData = {
  title: '',
  description: '',
  dueDate: '',
  priority: 'medium',
  category: 'work',
}

export default function TodoInput() {
  // 表单状态：用 useState 管理输入框的值
  const [form, setForm] = useState<TodoFormData>(INITIAL_FORM)
  // 从 Store 中获取添加任务的方法
  const addTodo = useTodoStore((state) => state.addTodo)

  /**
   * 通用的表单字段更新方法
   * 利用 TypeScript 泛型，可以安全地更新任意字段
   */
  const updateField = <K extends keyof TodoFormData>(key: K, value: TodoFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  /**
   * 处理添加按钮点击
   * - 标题不能为空（去空格后判断）
   * - 调用 Store 的 addTodo 方法添加任务
   * - 添加后重置表单为空值
   */
  const handleAdd = () => {
    if (!form.title.trim()) return
    addTodo(form)
    setForm(INITIAL_FORM)
  }

  /**
   * 处理键盘回车键
   * 按下 Enter（不按 Shift）时触发添加
   */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) handleAdd()
  }

  return (
    <div className="p-5 rounded-2xl bg-white border border-[#e8e0d4] shadow-sm">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* 任务标题输入框（占据剩余宽度） */}
        <div className="flex-1">
          <label className="block text-xs text-[#8b7355] mb-1.5 font-medium">任务标题</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => updateField('title', e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入任务内容..."
            className="w-full px-4 py-2.5 rounded-xl border border-[#e8e0d4] bg-[#faf8f4]
                       text-[#5c4a32] placeholder-[#c4b8a5]
                       focus:outline-none focus:ring-2 focus:ring-[#c9a96e] focus:border-transparent
                       transition-all duration-200"
          />
        </div>

        {/* 分类下拉选择框 */}
        <div className="w-full sm:w-32">
          <label className="block text-xs text-[#8b7355] mb-1.5 font-medium">分类</label>
          <select
            value={form.category}
            onChange={(e) => updateField('category', e.target.value as Category)}
            className="w-full px-4 py-2.5 rounded-xl border border-[#e8e0d4] bg-[#faf8f4]
                       text-[#5c4a32] focus:outline-none focus:ring-2 focus:ring-[#c9a96e]
                       focus:border-transparent transition-all duration-200"
          >
            <option value="work">工作</option>
            <option value="study">学习</option>
            <option value="personal">生活</option>
            <option value="other">其他</option>
          </select>
        </div>

        {/* 优先级下拉选择框 */}
        <div className="w-full sm:w-32">
          <label className="block text-xs text-[#8b7355] mb-1.5 font-medium">优先级</label>
          <select
            value={form.priority}
            onChange={(e) => updateField('priority', e.target.value as Priority)}
            className="w-full px-4 py-2.5 rounded-xl border border-[#e8e0d4] bg-[#faf8f4]
                       text-[#5c4a32] focus:outline-none focus:ring-2 focus:ring-[#c9a96e]
                       focus:border-transparent transition-all duration-200"
          >
            <option value="high">高</option>
            <option value="medium">中</option>
            <option value="low">低</option>
          </select>
        </div>

        {/* 添加按钮（标题为空时禁用） */}
        <div className="flex items-end">
          <button
            onClick={handleAdd}
            className="w-full sm:w-auto px-8 py-2.5 rounded-xl bg-[#3d3427] text-white font-medium
                       hover:bg-[#5c4a32] shadow-md hover:shadow-lg
                       active:scale-95 transition-all duration-200
                       disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!form.title.trim()}
          >
            添加
          </button>
        </div>
      </div>
    </div>
  )
}
