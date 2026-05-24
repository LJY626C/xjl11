import React from 'react';
import { Search, Download, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../store';

function TransactionsPage() {
  const store = useStore();
  const transactions = store.transactions;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">交易历史记录</h1>
          <p className="text-neutral-400 mt-1 text-sm">
            在这里您可以筛选、查看和导出您的所有财务往来。
          </p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-neutral-900 text-white rounded-xl font-semibold hover:bg-neutral-800 transition-colors">
          <Download size={18} />
          导出报表
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        {[
          { label: '本月总流入', value: '¥158,200.00', color: 'emerald' },
          { label: '本月总流出', value: '¥42,910.00', color: 'pink' },
          { label: '平均客单价', value: '¥2,840.00', color: 'neutral' },
          { label: '待结算交易', value: '12 笔', color: 'blue' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-6 shadow-sm">
            <p className="text-neutral-400 text-xs font-semibold mb-2">{stat.label}</p>
            <p className={`text-2xl font-bold text-${stat.color}-500`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
            <input
              type="text"
              placeholder="搜索商家、备注或 ID..."
              className="w-full pl-14 pr-6 py-4 bg-neutral-50 rounded-2xl border-0 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
            />
          </div>
          <button className="px-6 py-4 bg-neutral-100 hover:bg-neutral-200 rounded-xl font-semibold text-sm transition-colors">
            全部分类
          </button>
          <button className="px-6 py-4 bg-neutral-100 hover:bg-neutral-200 rounded-xl font-semibold text-sm transition-colors">
            所有账户
          </button>
          <button className="p-4 bg-neutral-100 hover:bg-neutral-200 rounded-xl transition-colors">
            <Filter size={20} className="text-neutral-600" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-100">
              <th className="text-left px-8 py-5 text-neutral-400 font-semibold text-xs uppercase tracking-wider">
                交易日期
              </th>
              <th className="text-left py-5 text-neutral-400 font-semibold text-xs uppercase tracking-wider">
                交易明细
              </th>
              <th className="text-left py-5 text-neutral-400 font-semibold text-xs uppercase tracking-wider">
                分类
              </th>
              <th className="text-left py-5 text-neutral-400 font-semibold text-xs uppercase tracking-wider">
                状态
              </th>
              <th className="text-right px-8 py-5 text-neutral-400 font-semibold text-xs uppercase tracking-wider">
                金额
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-50">
            {transactions.map((txn) => (
              <tr key={txn.id} className="hover:bg-neutral-50 transition-colors">
                <td className="px-8 py-6">
                  <div className="text-neutral-500 text-sm">{txn.date}</div>
                  <div className="text-neutral-400 text-xs mt-1">{txn.time}</div>
                </td>
                <td className="py-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${txn.type === 'income' ? 'bg-emerald-100' : 'bg-neutral-100'}`}>
                      {txn.icon === 'iCloud' ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M17.5 19H4.5C3.39543 19 2.5 18.1046 2.5 17V13C2.5 11.8954 3.39543 11 4.5 11H5.5C6.027 7.5 8.695 6 11.5 6C14.305 6 16.973 7.5 17.5 11H19.5C20.6046 11 21.5 11.8954 21.5 13V14C21.5 15.1046 20.6046 16 19.5 16H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : txn.icon === 'Building2' ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M4 21V7L12 3L20 7V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M8 21V12H16V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : txn.icon === 'ShoppingBag' ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M6.5 20H17.5C17.8978 20 18.2591 19.6839 18.4294 19.2943L21.4294 12.2943C21.5635 11.9741 21.5372 11.6089 21.3664 11.3356C21.1955 11.0623 20.8997 10.9137 20.5882 10.9137H3.41177C3.10032 10.9137 2.80454 11.0623 2.63366 11.3356C2.46279 11.6089 2.43654 11.9741 2.57059 12.2943L5.57059 19.2943C5.74087 19.6839 6.10222 20 6.5 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M22 12H18L15 21H9L6 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M12 3V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <div className="text-neutral-900 font-semibold">{txn.description}</div>
                      <div className="text-neutral-400 text-xs mt-0.5">ID: TX9920112</div>
                    </div>
                  </div>
                </td>
                <td className="py-6">
                  <span className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    txn.category === '软件服务' ? 'bg-purple-100 text-purple-700' :
                    txn.category === '薪资' ? 'bg-blue-100 text-blue-700' :
                    txn.category === '日常消费' ? 'bg-amber-100 text-amber-700' :
                    'bg-rose-100 text-rose-700'
                  }`}>
                    {txn.category}
                  </span>
                </td>
                <td className="py-6">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${txn.status === 'completed' ? 'bg-green-500' : 'bg-neutral-400'}`} />
                    <span className={`text-xs font-semibold ${txn.status === 'completed' ? 'text-green-600' : 'text-neutral-500'}`}>
                      {txn.status === 'completed' ? '已完成' : '处理中'}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-6 text-right">
                  <span className={`text-lg font-bold ${txn.type === 'income' ? 'text-emerald-600' : 'text-red-500'}`}>
                    {txn.type === 'income' ? '+' : '-'}¥{txn.amount.toLocaleString()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between px-8 py-6 border-t border-neutral-100">
          <div className="text-neutral-400 text-sm">
            显示第 1 到 4 条交易，共 2,421 条记录
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 border border-neutral-200 rounded-xl flex items-center justify-center hover:bg-neutral-50 transition-colors">
              <ChevronLeft size={18} className="text-neutral-600" />
            </button>
            <button className="w-10 h-10 bg-neutral-900 text-white rounded-xl flex items-center justify-center font-bold">
              1
            </button>
            <button className="w-10 h-10 border border-neutral-200 rounded-xl flex items-center justify-center hover:bg-neutral-50 transition-colors font-semibold">
              2
            </button>
            <button className="w-10 h-10 border border-neutral-200 rounded-xl flex items-center justify-center hover:bg-neutral-50 transition-colors font-semibold">
              3
            </button>
            <button className="w-10 h-10 border border-neutral-200 rounded-xl flex items-center justify-center hover:bg-neutral-50 transition-colors">
              <ChevronRight size={18} className="text-neutral-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TransactionsPage;
