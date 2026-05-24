import React from 'react';
import { Search, Bell, ChevronRight, BarChart3, TrendingUp, Activity, ShieldCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { month: '2025-06', value: 380000 },
  { month: '2025-07', value: 410000 },
  { month: '2025-08', value: 395000 },
  { month: '2025-09', value: 420000 },
  { month: '2025-10', value: 445000 },
  { month: '2025-11', value: 438000 },
  { month: '2025-12', value: 462000 },
  { month: '2026-01', value: 458000 },
  { month: '2026-02', value: 475000 },
  { month: '2026-03', value: 468000 },
  { month: '2026-04', value: 479000 },
  { month: '2026-05', value: 482900 },
];

function AssetDetailPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-neutral-400 text-sm mb-1">
            <span>概览</span>
            <ChevronRight size={14} />
            <span className="text-neutral-900">稳健增长混合基金 (RGF-A)</span>
          </div>
          <h1 className="text-2xl font-bold text-neutral-900">稳健增长混合基金</h1>
          <div className="flex items-center gap-3 mt-1">
            <span className="px-2.5 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold">混合类</span>
            <span className="px-2.5 py-1 bg-amber-100 text-amber-700 rounded-lg text-xs font-bold">中低风险</span>
            <span className="px-2.5 py-1 bg-purple-100 text-purple-700 rounded-lg text-xs font-bold">公募基金</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
            <input
              type="text"
              placeholder="搜索资产..."
              className="pl-11 pr-5 py-2.5 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-48"
            />
          </div>
          <button className="w-11 h-11 bg-white border border-neutral-200 rounded-xl flex items-center justify-center hover:bg-neutral-50 transition-colors">
            <Bell size={20} className="text-neutral-600" />
          </button>
        </div>
      </div>

      {/* Main Value Card */}
      <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full translate-x-1/3 -translate-y-1/3" />
        
        <div className="relative z-10 flex items-end justify-between">
          <div>
            <p className="text-neutral-400 text-sm font-medium mb-2">当前总价值</p>
            <h2 className="text-5xl font-bold tracking-tight mb-4">¥482,900.00</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">+2.4%</span>
                <span className="text-neutral-400 text-xs">24h</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">+8.7%</span>
                <span className="text-neutral-400 text-xs">7d</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-red-400 font-bold">-1.2%</span>
                <span className="text-neutral-400 text-xs">30d</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-neutral-400 text-xs mb-1">风险评级</p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-400 rounded-full" />
                <span className="font-bold">R2</span>
                <span className="text-neutral-400 text-xs">中低风险</span>
              </div>
            </div>
            <div className="border-l border-neutral-700 h-12 mx-2" />
            <div className="text-right">
              <p className="text-neutral-400 text-xs mb-1">成立以来</p>
              <span className="text-emerald-400 font-bold text-2xl">+34.6%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {[
          { label: '年化收益率', value: '+6.48%', icon: <BarChart3 size={20} />, color: 'blue', change: '年化' },
          { label: '累计收益', value: '+¥82,140', icon: <TrendingUp size={20} />, color: 'purple', change: '累计' },
          { label: '最大回撤', value: '-3.21%', icon: <Activity size={20} />, color: 'rose', change: '回撤' },
          { label: 'Sharpe 比率', value: '1.86', icon: <ShieldCheck size={20} />, color: 'amber', change: '比率' },
        ].map((stat, idx) => (
          <div key={idx} className={`bg-gradient-to-br from-${stat.color}-100 to-${stat.color}-200 rounded-3xl p-6`}>
            <div className="flex justify-between items-start mb-4">
              <div className={`w-10 h-10 bg-${stat.color}-600 rounded-xl flex items-center justify-center text-white`}>
                {stat.icon}
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-lg bg-white/50 text-${stat.color}-800`}>
                {stat.change}
              </span>
            </div>
            <p className="text-neutral-600 text-sm mb-1">{stat.label}</p>
            <p className={`text-3xl font-bold ${stat.color === 'rose' ? 'text-rose-600' : `text-${stat.color}-600`}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Chart */}
        <div className="col-span-8">
          <div className="bg-white rounded-3xl p-7 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-neutral-900">累计收益走势</h3>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-emerald-400 rounded-full" />
                  <span className="text-xs text-neutral-500">年化收益率曲线</span>
                </div>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 11}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 11}} tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value) => [`¥${value.toLocaleString()}`, '净值']}
                  />
                  <Area type="monotone" dataKey="value" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Holdings */}
        <div className="col-span-4">
          <div className="bg-white rounded-3xl p-7 shadow-sm h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-neutral-900">持仓明细</h3>
              <button className="text-sm text-neutral-500 hover:text-neutral-900 font-medium flex items-center gap-1">
                查看全部 <ChevronRight size={16} />
              </button>
            </div>
            <div className="space-y-5">
              {[
                { name: '国债 01928', percent: '32%', value: '¥154,528', change: '+2.1%' },
                { name: '沪深300 ETF', percent: '28%', value: '¥135,212', change: '+4.8%' },
                { name: '科技龙头 A', percent: '18%', value: '¥86,922', change: '-0.6%' },
                { name: '货币基金 B', percent: '12%', value: '¥57,948', change: '+0.3%' },
                { name: '企业债 C', percent: '10%', value: '¥48,290', change: '+1.5%' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-neutral-100" />
                    <div>
                      <p className="font-medium text-neutral-900 text-sm">{item.name}</p>
                      <p className="text-neutral-400 text-xs">{item.percent}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-neutral-500 text-sm">{item.value}</p>
                    <p className={`text-xs font-semibold ${item.change.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
                      {item.change}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-neutral-900 mb-1">对「稳健增长混合基金」进行操作</h3>
            <p className="text-neutral-400 text-sm">当前持有份额 386,320 份 · 申购费率 0.15%</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-10 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-2xl font-bold transition-colors flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6 20L6 14M12 20L12 8M18 20L18 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              买入
            </button>
            <button className="px-10 py-3.5 bg-white hover:bg-neutral-50 text-neutral-700 rounded-2xl font-bold transition-colors border border-neutral-300 flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6 4L6 10M12 4L12 16M18 4L18 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              卖出
            </button>
            <button className="px-10 py-3.5 bg-white hover:bg-neutral-50 text-neutral-700 rounded-2xl font-bold transition-colors border border-neutral-300 flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M7.5 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H7.5M16.5 21H19C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19V5C21 4.46957 20.7893 3.96086 20.4142 3.58579C20.0391 3.21071 19.5304 3 19 3H16.5M8.5 7H15.5M8.5 12H15.5M8.5 17H15.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              转换
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AssetDetailPage;
