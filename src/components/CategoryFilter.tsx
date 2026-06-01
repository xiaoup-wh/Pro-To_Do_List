/**
 * 分类筛选侧边栏组件（左侧栏下方）
 * 职责：
 *   1. 显示分类按钮列表（全部任务、工作、学习、生活）
 *   2. 每个分类旁边显示该分类的任务数量
 *   3. 点击分类按钮后，右侧任务列表只显示对应分类的任务
 */
import { useTodoStore, type Category } from '../store/todoStore'

/** 筛选按钮的配置列表 */
const FILTERS: { key: Category | 'all'; label: string }[] = [
  { key: 'all', label: '全部任务' },
  { key: 'work', label: '工作' },
  { key: 'study', label: '学习' },
  { key: 'personal', label: '生活' },
]

export default function CategoryFilter() {
  // 从 Store 中获取：当前选中的分类、切换分类的方法、所有任务
  const activeCategory = useTodoStore((s) => s.activeCategory)
  const setActiveCategory = useTodoStore((s) => s.setActiveCategory)
  const todos = useTodoStore((s) => s.todos)

  /**
   * 计算指定分类的任务数量
   * 'all' 返回总数，其他分类通过 filter 过滤
   */
  const getCount = (key: Category | 'all') => {
    if (key === 'all') return todos.length
    return todos.filter((t) => t.category === key).length
  }

  return (
    <div className="p-5 rounded-2xl bg-white border border-[#e8e0d4] shadow-sm">
      {/* 标题 */}
      <h3 className="text-sm font-semibold text-[#8b7355] mb-4 tracking-wide">分类筛选</h3>

      {/* 筛选按钮列表 */}
      <div className="flex flex-col gap-1">
        {FILTERS.map((f) => {
          // 判断当前按钮是否为选中状态
          const active = activeCategory === f.key
          return (
            <button
              key={f.key}
              onClick={() => setActiveCategory(f.key)}
              className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm
                         transition-all duration-200
                         ${active
                           ? 'bg-[#3d3427] text-white font-medium'  // 选中：深色背景 + 白色文字
                           : 'text-[#8b7355] hover:bg-[#f5f0e8]'     // 未选中：悬停时浅色背景
                         }`}
            >
              <span>{f.label}</span>
              {/* 显示该分类的任务数量 */}
              <span className={`text-xs ${active ? 'text-white/70' : 'text-[#c4b8a5]'}`}>
                {getCount(f.key)}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
