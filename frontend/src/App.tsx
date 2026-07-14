import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { getDashboardData, type DashboardData } from './mocks/dashboard'

const navItems = [
  { icon: '总', label: '工作台' },
  { icon: '人', label: '用户管理' },
  { icon: '订', label: '订单中心' },
  { icon: '仓', label: '商品管理' },
  { icon: '数', label: '数据分析' },
  { icon: '设', label: '系统设置' },
]

const statIcons = ['访', '单', '收', '转']
const statTones = ['cyan', 'blue', 'indigo', 'jade']

function App() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [collapsed, setCollapsed] = useState(false)
  const [activeNav, setActiveNav] = useState('工作台')
  const [noticeOpen, setNoticeOpen] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    getDashboardData().then(setData)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const today = useMemo(
    () =>
      new Intl.DateTimeFormat('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        weekday: 'long',
      }).format(new Date()),
    [],
  )

  const handleAction = (label: string) => setToast(`${label}功能已通过 Mock 接口唤起`)

  return (
    <div className={`admin-shell ${collapsed ? 'is-collapsed' : ''}`}>
      <aside className="sidebar" aria-label="主导航">
        <button className="brand" aria-label="如意管理系统首页" onClick={() => setActiveNav('工作台')}>
          <span>如</span>
        </button>
        <nav className="side-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={activeNav === item.label ? 'nav-item active' : 'nav-item'}
              aria-label={item.label}
              title={item.label}
              onClick={() => {
                setActiveNav(item.label)
                if (item.label !== '工作台') setToast(`${item.label}模块即将接入`)
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          <span className="ai-dot" />
          <span className="nav-label">AI 在线</span>
        </div>
      </aside>

      <header className="topbar">
        <div className="topbar-left">
          <button className="icon-button menu-button" aria-label="折叠菜单" onClick={() => setCollapsed((v) => !v)}>
            <i />
            <i />
            <i />
          </button>
          <div className="date-block">
            <span className="date-kicker">今日 · 顺遂</span>
            <strong>{today}</strong>
          </div>
        </div>

        <div className="topbar-right">
          <span className="version-pill"><b>AI</b> v0.1.0 · 驱动版</span>
          <div className="notice-wrap">
            <button className="icon-button notice-button" aria-label="通知" onClick={() => setNoticeOpen((v) => !v)}>
              <span>铃</span><em>3</em>
            </button>
            {noticeOpen && (
              <div className="notice-panel">
                <div><strong>通知中心</strong><span>3 条未读</span></div>
                <p>AI 日报已生成</p>
                <p>订单异常检测完成</p>
                <p>系统运行状态良好</p>
              </div>
            )}
          </div>
          <button className="user-chip" onClick={() => setToast('个人中心即将接入')}>
            <span className="avatar">R</span>
            <span className="user-copy"><strong>Ricarla</strong><small>超级管理员</small></span>
            <span className="chevron">⌄</span>
          </button>
        </div>
      </header>

      <main className="content-scroll">
        <div className="dashboard">
          <section className="hero-card">
            <div className="ruyi-mark" aria-hidden="true">如意</div>
            <div className="hero-content">
              <div className="hero-pills">
                <span className="pill ai"><b>✦</b> AI 驱动版</span>
                <span className="pill">如意 · 科技蓝</span>
              </div>
              <p className="hero-overline">RUYI INTELLIGENT CONSOLE</p>
              <h1>欢迎回来，Ricarla <span>◐</span></h1>
              <p className="hero-subtitle">今日宜：专注、创新、突破 · 让智能洞察为每一次决策引路</p>
            </div>
            <div className="hero-action">
              <span className="system-state"><i /> 系统运行正常</span>
              <button onClick={() => handleAction('新工作流')}><span>✦</span> 开始新工作流</button>
            </div>
          </section>

          {!data ? (
            <DashboardSkeleton />
          ) : (
            <>
              <section className="stats-grid" aria-label="核心指标">
                {data.stats.map((stat, index) => (
                  <article className="stat-card" key={stat.label}>
                    <div className={`stat-icon ${statTones[index]}`}>{statIcons[index]}</div>
                    <div className="stat-main">
                      <p>{stat.label}</p>
                      <strong>{stat.value}</strong>
                      <span className={stat.trend.startsWith('+') ? 'trend up' : 'trend'}>{stat.trend} <small>较昨日</small></span>
                    </div>
                    <div className="spark-bars" aria-hidden="true">
                      {stat.spark.map((value, barIndex) => <i key={barIndex} style={{ height: `${value}%` }} />)}
                    </div>
                  </article>
                ))}
              </section>

              <section className="main-grid">
                <article className="panel quick-panel">
                  <PanelTitle icon="⚡" title="快捷入口" action="查看全部" onAction={() => handleAction('全部入口')} />
                  <div className="quick-grid">
                    {data.quickActions.map((action) => (
                      <button key={action.label} onClick={() => handleAction(action.label)}>
                        <span style={{ background: action.color }}>{action.icon}</span>
                        <strong>{action.label}</strong>
                        <small>{action.description}</small>
                      </button>
                    ))}
                  </div>
                </article>

                <article className="panel activity-panel">
                  <PanelTitle icon="时" title="最近活动" action="查看日志" onAction={() => handleAction('系统日志')} />
                  <div className="activity-list">
                    {data.activities.map((activity) => (
                      <div className="activity-item" key={activity.id}>
                        <span className={`activity-dot ${activity.tone}`} />
                        <div>
                          <p><strong>{activity.title}</strong><span>{activity.badge}</span></p>
                          <small>{activity.description}</small>
                        </div>
                        <time>{activity.time}</time>
                      </div>
                    ))}
                  </div>
                </article>
              </section>

              <section className="health-grid">
                {data.health.map((item, index) => (
                  <article className="panel health-card" key={item.label}>
                    <div className="health-head">
                      <span className={`health-symbol tone-${index}`}>{item.icon}</span>
                      <div><p>{item.label}</p><small>{item.detail}</small></div>
                      <strong>{item.value}</strong>
                    </div>
                    <div className="progress-track"><i className={`progress-${index}`} style={{ width: item.value }} /></div>
                    <div className="health-meta"><span>实时监控</span><b>{item.status}</b></div>
                  </article>
                ))}
              </section>
            </>
          )}

          <footer>如意智能管理系统 © 2026 · 科技赋能 · Powered by AI</footer>
        </div>
      </main>
      {toast && <div className="toast" role="status"><span>✓</span>{toast}</div>}
    </div>
  )
}

function PanelTitle({ icon, title, action, onAction }: { icon: string; title: string; action: string; onAction: () => void }) {
  return (
    <div className="panel-title">
      <div><span>{icon}</span><h2>{title}</h2></div>
      <button onClick={onAction}>{action} <b>→</b></button>
    </div>
  )
}

function DashboardSkeleton() {
  return (
    <div className="skeleton-wrap" aria-label="数据加载中">
      <div className="skeleton-stats">{[1, 2, 3, 4].map((item) => <i key={item} />)}</div>
      <div className="skeleton-panels"><i /><i /></div>
    </div>
  )
}

export default App
