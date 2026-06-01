/**
 * 编辑弹窗模态框组件
 * 职责：
 *   1. 弹出一个覆盖全屏的半透明遮罩层，中间显示编辑表单
 *   2. 表单中可以修改任务的所有字段（标题、描述、截止日期、优先级、分类）
 *   3. 保存后调用 Store 的 updateTodo 方法更新数据
 *   4. 支持按 Esc 键或点击遮罩层关闭弹窗
 *   5. 打开时禁止背景页面滚动
 */
import { useState, useEffect } from 'react'
import { useTodoStore, type Todo, type Priority, type Category, type TodoFormData } from '../store/todoStore'

/** 组件接收的属性：要编辑的任务对象 + 关闭弹窗的回调函数 */
interface Props {
  todo: Todo
  onClose: () => void
}

export default function TodoEditModal({ todo, onClose }: Props) {
  // 从 Store 中获取更新任务的方法
  const updateTodo = useTodoStore((state) => state.updateTodo)

  // 用当前任务的值初始化表单状态（用户修改前显示原始值）
  const [form, setForm] = useState<TodoFormData>({
    title: todo.title,
    description: todo.description,
    dueDate: todo.dueDate,
    priority: todo.priority,
    category: todo.category,
  })

  // 监听键盘事件：按 Esc 键关闭弹窗
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    // 清理：组件卸载时移除事件监听
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  // 打开弹窗时禁止背景滚动，关闭时恢复
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  /** 通用的表单字段更新方法 */
  const updateField = <K extends keyof TodoFormData>(key: K, value: TodoFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  /** 处理保存按钮点击 */
  const handleSave = () => {
    if (!form.title.trim()) return  // 标题不能为空
    updateTodo(todo.id, form)       // 调用 Store 更新任务
    onClose()                       // 关闭弹窗
  }

  return (
    // 遮罩层：点击关闭弹窗
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4
                 bg-black/30 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* 弹窗主体：点击时阻止事件冒泡（防止点击弹窗内部也关闭） */}
      <div
        className="w-full max-w-md bg-[#faf8f4] rounded-2xl shadow-2xl border border-[#e8e0d4]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 弹窗头部：标题 + 关闭按钮 */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e8e0d4]">
          <h2 className="text-lg font-semibold text-[#3d3427]">编辑待办</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#c4b8a5] hover:text-[#8b7355] hover:bg-[#f0ebe3]
                       transition-all duration-200"
          >
            {/* 关闭图标（X） */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* 表单内容区域 */}
        <div className="px-6 py-5 flex flex-col gap-4">
          {/* 标题输入框 */}
          <div>
            <label className="block text-sm font-medium text-[#8b7355] mb-1.5">标题</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => updateField('title', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#e8e0d4] bg-white
                         text-[#5c4a32] shadow-sm focus:outline-none focus:ring-2
                         focus:ring-[#c9a96e] focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* 描述文本框 */}
          <div>
            <label className="block text-sm font-medium text-[#8b7355] mb-1.5">描述</label>
            <textarea
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="添加详细描述..."
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl border border-[#e8e0d4] bg-white
                         text-[#5c4a32] placeholder-[#c4b8a5] resize-none
                         shadow-sm focus:outline-none focus:ring-2
                         focus:ring-[#c9a96e] focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* 截止日期 + 优先级（并排显示） */}
          <div className="grid grid-cols-2 gap-4">
            {/* 截止日期选择器 */}
            <div>
              <label className="block text-sm font-medium text-[#8b7355] mb-1.5">截止日期</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => updateField('dueDate', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#e8e0d4] bg-white
                           text-[#5c4a32] shadow-sm focus:outline-none focus:ring-2
                           focus:ring-[#c9a96e] focus:border-transparent transition-all duration-200"
              />
            </div>
            {/* 优先级下拉选择 */}
            <div>
              <label className="block text-sm font-medium text-[#8b7355] mb-1.5">优先级</label>
              <select
                value={form.priority}
                onChange={(e) => updateField('priority', e.target.value as Priority)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#e8e0d4] bg-white
                           text-[#5c4a32] shadow-sm focus:outline-none focus:ring-2
                           focus:ring-[#c9a96e] focus:border-transparent transition-all duration-200"
              >
                <option value="high">高</option>
                <option value="medium">中</option>
                <option value="low">低</option>
              </select>
            </div>
          </div>

          {/* 分类下拉选择 */}
          <div>
            <label className="block text-sm font-medium text-[#8b7355] mb-1.5">分类</label>
            <select
              value={form.category}
              onChange={(e) => updateField('category', e.target.value as Category)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#e8e0d4] bg-white
                         text-[#5c4a32] shadow-sm focus:outline-none focus:ring-2
                         focus:ring-[#c9a96e] focus:border-transparent transition-all duration-200"
            >
              <option value="work">工作</option>
              <option value="study">学习</option>
              <option value="personal">生活</option>
              <option value="other">其他</option>
            </select>
          </div>
        </div>

        {/* 底部按钮：取消 + 保存修改 */}
        <div className="flex gap-3 justify-end px-6 py-4 border-t border-[#e8e0d4]">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-[#8b7355]
                       border border-[#e8e0d4] hover:bg-[#f0ebe3]
                       transition-all duration-200"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-white
                       bg-[#3d3427] hover:bg-[#5c4a32] shadow-md hover:shadow-lg
                       active:scale-95 transition-all duration-200
                       disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!form.title.trim()}
          >
            保存修改
          </button>
        </div>
      </div>
    </div>
  )
}
