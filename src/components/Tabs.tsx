import React, { 
  useState, 
  createContext, 
  useContext, 
  ReactNode, 
  FC, 
  Context,
  Dispatch,
  SetStateAction,
  CSSProperties
} from 'react'
import classes from './Tabs.module.css'

// 1. 创建 Context 用于在组件间共享状态
interface TabsContextType {
  activeKey: string | number
  setActiveKey: Dispatch<SetStateAction<string | number>>
}

interface TabsProps {
  children?: ReactNode
  defaultActiveKey?: string | number
}

interface TabListProps {
  children?: ReactNode
}

interface TabProps {
  children?: ReactNode
  eventKey: string | number
}

interface TabPanelsProps {
  children?: React.ReactElement<TabPanelProps>[]
}

interface TabPanelProps {
  children?: ReactNode
  eventKey: string | number
}

type TabsComponent = FC<TabsProps> & {
  TabList: FC<TabListProps>
  Tab: FC<TabProps>
  TabPanels: FC<TabPanelsProps>
  TabPanel: FC<TabPanelProps>
}

const TabsContext: Context<TabsContextType | undefined> = createContext<TabsContextType | undefined>(undefined)

/**
 * 自定义 Hook 用于访问 TabsContext
 */
const useTabsContext = (): TabsContextType => {
  const context = useContext(TabsContext)
  if (!context) {
    throw new Error('useTabsContext must be used within <Tabs>')
  }
  return context
}

/**
 * 主 Tabs 组件 (容器)
 * - 使用 Context.Provider 将 activeKey 和 setActiveKey 传递给所有子组件
 */
const Tabs: TabsComponent = ({ 
  children, 
  defaultActiveKey = 0 
}: TabsProps = { defaultActiveKey: 0 }) => {
  const [activeKey, setActiveKey] = useState<string | number>(defaultActiveKey)

  // 将状态和状态更新函数放入 context
  const value: TabsContextType = { activeKey, setActiveKey }

  return (
    <TabsContext.Provider value={value}>
      <div className={classes.tabs}>
        {children}
      </div>
    </TabsContext.Provider>
  )
}

/**
 * Tab 列表容器
 */
const TabList: FC<TabListProps> = ({ children }) => {
  return <div className={classes.tabList}>{children}</div>
}

/**
 * 单个 Tab 按钮
 * - 从 Context 中消费 activeKey 和 setActiveKey
 * - 点击时更新 activeKey
 */
const Tab: FC<TabProps> = ({ children, eventKey }) => {
  const { activeKey, setActiveKey } = useTabsContext()
  const isActive = activeKey === eventKey

  const handleClick = (): void => {
    setActiveKey(eventKey)
  }

  const tabClassName: string = `${classes.tab} ${isActive ? classes.active : ''}`

  return (
    <button
      onClick={handleClick}
      className={tabClassName}
    >
      {children}
    </button>
  )
}

/**
 * 所有 Tab 内容面板的容器
 * - 从 Context 中消费 activeKey
 * - 仅渲染与 activeKey 匹配的那个 TabPanel
 */
const TabPanels: FC<TabPanelsProps> = ({ children }) => {
  const { activeKey } = useTabsContext()

  // 查找并只渲染激活的 Panel
  const activePanel = React.Children.toArray(children).find(
    (child): child is React.ReactElement<TabPanelProps> => 
      React.isValidElement(child) && child.props.eventKey === activeKey
  )

  return <div className={classes.tabPanel}>{activePanel}</div>
}

/**
 * 单个 Tab 内容面板
 * - 它本身只是一个带有 props 的容器，真正的显示逻辑在 TabPanels 中
 */
const TabPanel: FC<TabPanelProps> = ({ children }) => {
  return <>{children}</>
}

// 2. 将子组件作为主组件的属性附加，形成复合组件
Tabs.TabList = TabList
Tabs.Tab = Tab
Tabs.TabPanels = TabPanels
Tabs.TabPanel = TabPanel

export default Tabs
