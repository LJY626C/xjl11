import React from 'react';
import { Search, Bell, ArrowDownToLine, Send, ChevronRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useStore } from '../store';

const revenueData = [
  { day: '周一', income: 32000, expense: 28000 },
  { day: '周二', income: 45000, expense: 31000 },
  { day: '周三', income: 38000, expense: 35000 },
  { day: '周四', income: 52000, expense: 29000 },
  { day: '周五', income: 41000, expense: 32000 },
  { day: '周六', income: 48000, expense: 30000 },
  { day: '周日', income: 55000, expense: 34000 },
];

function AssetCard({ asset, onClick }) {
  const changeColor = asset.change > 0 ? 'text-emerald-500' : asset.change < 0 ? 'text-red-500' : 'text-neutral-500';
  
  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl p-5 flex items-center justify-between hover:shadow-xl transition-all duration-300 group"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center font-bold text-neutral-700 text-lg">
          {asset.icon}
        </div>
        <div className="text-left">
          <h3 className="font-bold text-neutral-900">{asset.name}</h3>
          <p className="text-neutral-400 text-xs mt-0.5">{asset.type}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-neutral-900">¥{asset.value.toLocaleString()}</p>
        <p className={`text-xs mt-0.5 font-semibold ${changeColor}`}>
          {asset.change > 0 ? '+' : ''}{asset.changePercent}%
        </p>
      </div>
    </button>
  );
}

function OverviewPage() {
  const store = useStore();
  const totalAssets = store.totalAssets;
  const monthlyChange = store.monthlyChange;
  const assets = store.assets;
  const setActivePage = store.setActivePage;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">早安，Lumina 用户</h1>
          <p className="text-neutral-400 mt-1 text-sm">
            今天是 2026年05月08日，欢迎回到您的金融中心。
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
            <input
              type="text"
              placeholder="搜索功能、资产..."
              className="pl-11 pr-5 py-2.5 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-64"
            />
          </div>
          <button className="w-11 h-11 bg-white border border-neutral-200 rounded-xl flex items-center justify-center hover:bg-neutral-50 transition-colors relative">
            <Bell size={20} className="text-neutral-600" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-neutral-200">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
              alt="User"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="text-left">
              <p className="text-sm font-bold text-neutral-900">谢俊琳</p>
              <p className="text-xs text-neutral-400">高级合伙人</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Main Assets Card */}
        <div className="col-span-5">
          <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              <p className="text-neutral-400 text-sm font-medium mb-2">总资产净值</p>
              <h2 className="text-5xl font-bold tracking-tight mb-4">
                ¥{totalAssets.toLocaleString()}
              </h2>
              <div className="flex items-center gap-2 mb-8">
                <span className="text-emerald-400 font-bold">+{monthlyChange}%</span>
                <span className="text-neutral-400 text-sm">较上月</span>
              </div>
              
              <div className="flex gap-3">
                <button className="flex-1 bg-white/10 hover:bg-white/20 backdrop-blur-sm py-3.5 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2">
                  <ArrowDownToLine size={18} />
                  存入
                </button>
                <button className="flex-1 bg-white hover:bg-neutral-100 text-neutral-900 py-3.5 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2">
                  <Send size={18} />
                  转账
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="col-span-7 grid grid-cols-2 gap-6">
          {[
            { label: '活跃持仓项目', value: '14', color: 'from-blue-500 to-blue-400', bg: 'bg-gradient-to-br from-blue-100 to-blue-200', badge: '概览' },
            { label: '待处理提醒', value: '08', color: 'from-purple-500 to-purple-400', bg: 'bg-gradient-to-br from-purple-100 to-purple-200', badge: '活动' },
            { label: '营销转化率', value: '4.2%', color: 'from-rose-500 to-rose-400', bg: 'bg-gradient-to-br from-rose-100 to-rose-200', badge: '广告组' },
            { label: '本月搜索指数', value: '12,400', color: 'from-amber-500 to-amber-400', bg: 'bg-gradient-to-br from-amber-100 to-amber-200', badge: '关键词' },
          ].map((stat, idx) => (
            <div key={idx} className={`${stat.bg} rounded-3xl p-6 relative overflow-hidden`}>
              <div className="flex justify-between items-start mb-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-white`}>
                  {idx === 0 && <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="currentColor" /><rect x="14" y="3" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.6" /><rect x="14" y="14" width="7" height="7" rx="1.5" fill="currentColor" /><rect x="3" y="14" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.6" /></svg>}
                  {idx === 1 && <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3L13.91 9.26L20.5 9.27L15.22 13.14L17.47 19.5L12 15.77L6.53 19.5L8.78 13.14L3.5 9.27L10.09 9.26L12 3Z" fill="currentColor" /></svg>}
                  {idx === 2 && <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="8.5" cy="7.5" r="4.5" stroke="currentColor" strokeWidth="2" /><path d="M20 8V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M23 11H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>}
                  {idx === 3 && <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M7 3V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M17 10V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M12 6V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M21 15L17 10L12 15L7 8L3 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-lg bg-white/50`}>
                  {stat.badge}
                </span>
              </div>
              <p className="text-neutral-600 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Assets List */}
        <div className="col-span-7">
          <div className="bg-white rounded-3xl p-7 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-neutral-900">热门产品持仓 (Top 5)</h3>
              <button className="text-sm text-neutral-500 hover:text-neutral-900 font-medium flex items-center gap-1">
                查看全部 <ChevronRight size={16} />
              </button>
            </div>
            <div className="space-y-3">
              {assets.map((asset) => (
                <AssetCard
                  key={asset.id}
                  asset={asset}
                  onClick={() => setActivePage('asset')}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="col-span-5">
          <div className="bg-white rounded-3xl p-7 shadow-sm h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-neutral-900">本周收支概览</h3>
              <button className="text-neutral-400 hover:text-neutral-600">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="1" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="5" r="1" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="19" r="1" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </div>
            <div className="h-52 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity="0.2" />
                      <stop offset="95%" stopColor="#10B981" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EC4899" stopOpacity="0.2" />
                      <stop offset="95%" stopColor="#EC4899" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="income" stroke="#10B981" strokeWidth="3" fillOpacity="1" fill="url(#colorIncome)" />
                  <Area type="monotone" dataKey="expense" stroke="#EC4899" strokeWidth="3" fillOpacity="1" fill="url(#colorExpense)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-neutral-50 rounded-2xl p-4">
                <p className="text-neutral-400 text-xs mb-1">总收入</p>
                <p className="text-xl font-bold text-emerald-500">¥42,000</p>
              </div>
              <div className="bg-neutral-50 rounded-2xl p-4">
                <p className="text-neutral-400 text-xs mb-1">总支出</p>
                <p className="text-xl font-bold text-pink-500">¥28,400</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OverviewPage;
