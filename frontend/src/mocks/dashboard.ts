export interface DashboardData {
  stats: Array<{ label: string; value: string; trend: string; spark: number[] }>
  quickActions: Array<{ icon: string; label: string; description: string; color: string }>
  activities: Array<{ id: number; title: string; description: string; badge: string; time: string; tone: string }>
  health: Array<{ icon: string; label: string; detail: string; value: string; status: string }>
}

const dashboardData: DashboardData = {
  stats: [
    { label: '今日访问', value: '12,680', trend: '+12.5%', spark: [24, 38, 31, 56, 46, 63, 71, 65, 82, 92] },
    { label: '新增订单', value: '1,286', trend: '+8.2%', spark: [32, 28, 46, 42, 62, 59, 72, 68, 79, 88] },
    { label: '今日营收', value: '¥86,420', trend: '+18.6%', spark: [20, 37, 48, 39, 61, 73, 65, 84, 79, 96] },
    { label: '转化率', value: '12.8%', trend: '-0.4%', spark: [53, 65, 48, 60, 66, 58, 69, 75, 68, 78] },
  ],
  quickActions: [
    { icon: '新', label: '新增用户', description: '创建成员档案', color: 'linear-gradient(135deg,#7c66e8,#5746ca)' },
    { icon: '审', label: '订单审核', description: '待处理 12 项', color: 'linear-gradient(135deg,#20a6e6,#1772d5)' },
    { icon: '品', label: '发布商品', description: '创建商品信息', color: 'linear-gradient(135deg,#e6a844,#d67b30)' },
    { icon: '报', label: '数据报表', description: '查看业务趋势', color: 'linear-gradient(135deg,#26c6b2,#149b97)' },
    { icon: '志', label: '系统日志', description: '追踪操作记录', color: 'linear-gradient(135deg,#4f91e9,#3466c4)' },
    { icon: '权', label: '权限管理', description: '角色与授权', color: 'linear-gradient(135deg,#e07184,#c44f70)' },
  ],
  activities: [
    { id: 1, title: 'AI 智能日报已生成', description: '已汇总今日 12 项核心经营指标', badge: 'AI 作业', time: '2 分钟前', tone: 'ai' },
    { id: 2, title: '订单 #RY20260714086 已完成', description: '客户：云栖科技有限公司', badge: '订单', time: '18 分钟前', tone: 'success' },
    { id: 3, title: '库存预警提醒', description: '「青瓷智能终端」库存低于安全线', badge: '预警', time: '35 分钟前', tone: 'warning' },
    { id: 4, title: '新用户完成企业认证', description: '杭州知行数字科技有限公司', badge: '用户', time: '1 小时前', tone: 'success' },
  ],
  health: [
    { icon: 'CPU', label: 'CPU 使用率', detail: '8 核心 · 运行稳定', value: '42%', status: '健康' },
    { icon: 'RAM', label: '内存占用', detail: '10.8 GB / 16 GB', value: '68%', status: '正常' },
    { icon: 'SLA', label: '服务可用性', detail: '过去 30 天', value: '99.8%', status: '优秀' },
  ],
}

export function getDashboardData(): Promise<DashboardData> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(dashboardData), 420)
  })
}
