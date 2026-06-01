/**
 * 全局状态管理（Zustand Store）
 * 职责：
 *   1. 定义任务（Todo）的数据结构
 *   2. 管理所有任务的增删改查操作
 *   3. 管理分类筛选和搜索关键词
 *   4. 数据持久化：每次变更自动保存到 localStorage
 */
import { create } from 'zustand'
import { format } from 'date-fns'

// ==================== 类型定义 ====================

/** 优先级类型：高 / 中 / 低 */
export type Priority = 'high' | 'medium' | 'low'

/** 分类类型：工作 / 学习 / 生活 / 其他 */
export type Category = 'work' | 'study' | 'personal' | 'other'

/** 分类的中文标签映射，用于界面上显示中文名称 */
export const CATEGORY_LABELS: Record<Category, string> = {
  work: '工作',
  study: '学习',
  personal: '生活',
  other: '其他',
}

/** 任务的完整数据结构 */
export interface Todo {
  id: string           // 唯一标识（使用时间戳字符串生成）
  title: string        // 任务标题
  description: string  // 任务描述（可选）
  dueDate: string      // 截止日期（格式：YYYY-MM-DD）
  priority: Priority   // 优先级
  category: Category   // 分类
  completed: boolean   // 是否已完成
  createdAt: string    // 创建时间（格式：YYYY-MM-DD）
}

/** 表单数据类型：排除了 id、completed、createdAt（这些由系统自动生成） */
export type TodoFormData = Omit<Todo, 'id' | 'completed' | 'createdAt'>

// ==================== Store 接口定义 ====================

interface TodoStore {
  // ---- 状态 ----
  todos: Todo[]                      // 所有任务列表
  activeCategory: Category | 'all'   // 当前选中的分类筛选（'all' 表示显示全部）
  searchQuery: string                // 搜索关键词

  // ---- 操作方法 ----
  addTodo: (data: TodoFormData) => void                           // 添加任务
  updateTodo: (id: string, data: TodoFormData) => void            // 更新任务
  toggleTodo: (id: string) => void                                // 切换任务完成状态
  deleteTodo: (id: string) => void                                // 删除任务
  setActiveCategory: (category: Category | 'all') => void         // 设置分类筛选
  setSearchQuery: (query: string) => void                         // 设置搜索关键词
}

// ==================== 持久化工具函数 ====================

/** localStorage 的存储键名 */
const STORAGE_KEY = 'todo-app-data'

/**
 * 从 localStorage 读取任务列表
 * 页面启动时调用一次，用于恢复上次保存的数据
 */
function loadTodos(): Todo[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    // 如果数据损坏或解析失败，返回空数组
    return []
  }
}

/**
 * 将任务列表保存到 localStorage
 * 每次数据变更后调用，确保数据不丢失
 */
function saveTodos(todos: Todo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

// ==================== 创建 Store ====================

export const useTodoStore = create<TodoStore>((set) => ({
  // 初始化：从 localStorage 加载数据，默认筛选"全部"，搜索词为空
  todos: loadTodos(),
  activeCategory: 'all',
  searchQuery: '',

  /**
   * 添加新任务
   * - 用当前时间戳生成唯一 id
   * - 新任务默认未完成
   * - 新任务插入到列表最前面（最新的在上面）
   */
  addTodo: (data: TodoFormData) => {
    set((state) => {
      const newTodo: Todo = {
        id: Date.now().toString(),
        ...data,
        completed: false,
        createdAt: format(new Date(), 'yyyy-MM-dd'),
      }
      const updated = [newTodo, ...state.todos]
      saveTodos(updated)
      return { todos: updated }
    })
  },

  /**
   * 更新指定任务的所有字段
   * 通过 id 匹配，用新数据覆盖旧数据
   */
  updateTodo: (id: string, data: TodoFormData) => {
    set((state) => {
      const updated = state.todos.map((todo) =>
        todo.id === id ? { ...todo, ...data } : todo
      )
      saveTodos(updated)
      return { todos: updated }
    })
  },

  /**
   * 切换任务的完成状态
   * 已完成 → 未完成，未完成 → 已完成
   */
  toggleTodo: (id: string) => {
    set((state) => {
      const updated = state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
      saveTodos(updated)
      return { todos: updated }
    })
  },

  /**
   * 删除指定任务
   * 通过 filter 过滤掉 id 匹配的任务
   */
  deleteTodo: (id: string) => {
    set((state) => {
      const updated = state.todos.filter((todo) => todo.id !== id)
      saveTodos(updated)
      return { todos: updated }
    })
  },

  /** 设置当前分类筛选条件 */
  setActiveCategory: (category) => set({ activeCategory: category }),

  /** 设置搜索关键词 */
  setSearchQuery: (query) => set({ searchQuery: query }),
}))
