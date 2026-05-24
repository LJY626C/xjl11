import React, { useState } from 'react';
import { ArrowRight, TrendingUp, TrendingDown, MoreVertical, PieChart as PieChartIcon } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const growthData = [
  { month: 'Oct', balance: 28000, income: 12000 },
  { month: 'Nov', balance: 32000, income: 15000 },
  { month: 'Dec', balance: 41000, income: 18000 },
  { month: 'Jan', balance: 48000, income: 14000 },
  { month: 'Feb', balance: 56000, income: 21000 },
  { month: 'Mar', balance: 72000, income: 25000 },
];

const categoryData = [
  { name: '基金', value: 45000, color: '#3b82f6' },
  { name: '储蓄', value: 35000, color: '#f59e0b' },
  { name: '股票', value: 25000, color: '#10b981' },
  { name: '其他', value: 15000, color: '#6366f1' },
];

function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('monthly');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">财务分析与洞察</h1>
          <p className="text-neutral-400 mt-1 text-sm">
            可视化您的长期增长、费用占比和投资回报。
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl shadow-sm">
          {['daily', 'monthly', 'yearly'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                timeRange === range ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              {range === 'daily' ? '今日' : range === 'monthly' ? '本月' : '年度'}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-7 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-neutral-400 text-xs font-semibold mb-1">资产增长率 (YoY)</p>
              <h3 className="text-3xl font-bold text-neutral-900">+42.8%</h3>
              <div className="flex items-center gap-1 mt-3 text-emerald-600 text-sm font-semibold">
                <TrendingUp size={16} />
                +2.1% vs last period
              </div>
            </div>
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <TrendingUp size={24} className="text-emerald-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-3xl p-7 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-neutral-400 text-xs font-semibold mb-1">综合储蓄率</p>
              <h3 className="text-3xl font-bold text-neutral-900">68%</h3>
              <div className="flex items-center gap-1 mt-3 text-emerald-600 text-sm font-semibold">
                <TrendingUp size={16} />
                +1.8% vs last period
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <PieChartIcon size={24} className="text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-3xl p-7 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-neutral-400 text-xs font-semibold mb-1">被动收入</p>
              <h3 className="text-3xl font-bold text-neutral-900">¥8,400</h3>
              <div className="flex items-center gap-1 mt-3 text-red-500 text-sm font-semibold">
                <TrendingDown size={16} />
                -0.3% vs last period
              </div>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <ArrowRight size={24} className="text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-5 gap-6">
        {/* Growth Chart */}
        <div className="col-span-3 bg-white rounded-3xl p-7 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-neutral-900">资产增长趋势</h3>
            <button className="text-neutral-400 hover:text-neutral-600">
              <MoreVertical size={20} />
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity="0.2" />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth="3" fillOpacity={1} fill="url(#colorBalance)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Chart */}
        <div className="col-span-2 bg-white rounded-3xl p-7 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-neutral-900">资产分布</h3>
            <button className="text-neutral-400 hover:text-neutral-600">
              <MoreVertical size={20} />
            </button>
          </div>
          <div className="h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {categoryData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm font-medium text-neutral-600">{item.name}</span>
                </div>
                <span className="text-sm font-bold text-neutral-900">¥{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;
