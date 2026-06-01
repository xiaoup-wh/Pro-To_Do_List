/**
 * 统计数据面板组件（左侧栏上方）
 * 职责：从 Store 中读取任务列表，计算并展示统计数据
 * - 总任务数
 * - 待完成数
 * - 已完成数
 * - 完成率（百分比）
 */
import { useTodoStore } from '../store/todoStore'

export default function TodoStats() {
  // 从 Store 中获取所有任务
  const todos = useTodoStore((state) => state.todos)

  // 计算各项统计数据
  const total = todos.length                                    // 总任务数
  const completedCount = todos.filter((t) => t.completed).length // 已完成数
  const pendingCount = total - completedCount                   // 待完成数 = 总数 - 已完成
  const rate = total > 0 ? Math.round((completedCount / total) * 100) : 0  // 完成率（四舍五入取整）

  return (
    <div className="p-5 rounded-2xl bg-white border border-[#e8e0d4] shadow-sm">
      {/* 标题 */}
      <h3 className="text-sm font-semibold text-[#8b7355] mb-4 tracking-wide">统计数据</h3>

      {/* 统计项列表 */}
      <div className="flex flex-col gap-3">
        {/* 总任务 */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#8b7355]">总任务</span>
          <span className="text-lg font-bold text-[#5c4a32]">{total}</span>
        </div>
        <div className="h-px bg-[#f0ebe3]" />

        {/* 待完成 */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#8b7355]">待完成</span>
          <span className="text-lg font-bold text-amber-600">{pendingCount}</span>
        </div>
        <div className="h-px bg-[#f0ebe3]" />

        {/* 已完成 */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#8b7355]">已完成</span>
          <span className="text-lg font-bold text-emerald-600">{completedCount}</span>
        </div>
        <div className="h-px bg-[#f0ebe3]" />

        {/* 完成率 */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#8b7355]">完成率</span>
          <span className="text-lg font-bold text-[#5c4a32]">{rate}%</span>
        </div>
      </div>
    </div>
  )
}
