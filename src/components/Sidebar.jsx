import React from 'react';
import { LayoutDashboard, PieChart, TrendingUp, ArrowRightLeft, BarChart3 } from 'lucide-react';
import { useStore } from '../store';

function NavItem({ icon, label, page, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-6 py-3 rounded-xl transition-all duration-300 ${
        active
          ? 'bg-neutral-900 text-white shadow-lg shadow-neutral-900/20'
          : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'
      }`}
    >
      {React.cloneElement(icon, {
        size: 20,
        strokeWidth: active ? 2.5 : 2,
      })}
      <span className="font-medium text-sm">{label}</span>
    </button>
  );
};

function Sidebar() {
  const { activePage, setActivePage } = useStore();

  const navItems = [
    { icon: <LayoutDashboard />, label: '资产概览', page: 'overview' },
    { icon: <PieChart />, label: '资产详情', page: 'asset' },
    { icon: <ArrowRightLeft />, label: '交易明细', page: 'transactions' },
    { icon: <TrendingUp />, label: '分析趋势', page: 'analytics' },
    { icon: <BarChart3 />, label: '兑换操作', page: 'exchange' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-neutral-100 h-screen fixed left-0 top-0 flex flex-col z-50">
      {/* Logo */}
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-neutral-900 rounded-xl flex items-center justify-center">
            <BarChart3 className="text-white" size={20} />
          </div>
          <span className="font-bold text-xl text-neutral-900">Lumina</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <NavItem
            key={item.page}
            icon={item.icon}
            label={item.label}
            page={item.page}
            active={activePage === item.page}
            onClick={() => setActivePage(item.page)}
          />
        ))}
      </nav>

      {/* Bottom Section */}
      {activePage === 'overview' && (
        <div className="p-6 border-t border-neutral-100">
          <div className="bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl p-5">
            <div className="text-amber-800 text-xs font-semibold uppercase tracking-wider mb-2">
              专业版
            </div>
            <div className="text-amber-900 text-sm mb-3">
              解锁高级 AI 预测功能
            </div>
            <button className="w-full bg-neutral-900 text-white py-2 rounded-xl text-xs font-semibold hover:bg-neutral-800 transition-colors">
              立即升级
            </button>
          </div>
        </div>
      )}

      {activePage === 'asset' && (
        <div className="p-6 border-t border-neutral-100">
          <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-5">
            <div className="text-blue-800 text-xs font-semibold uppercase tracking-wider mb-2">
              智能诊断
            </div>
            <div className="text-blue-900 text-sm mb-3">
              本产品近期评级 A+
            </div>
            <div className="flex items-center gap-2 text-blue-700 text-xs">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor" />
              </svg>
              <span>低风险推荐</span>
            </div>
          </div>
        </div>
      )}

      {activePage === 'transactions' && (
        <div className="p-6 border-t border-neutral-100">
          <div className="bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl p-5">
            <div className="text-amber-800 text-xs font-semibold uppercase tracking-wider mb-2">
              专业版
            </div>
            <div className="text-amber-900 text-sm">
              查看所有历史记录
            </div>
          </div>
        </div>
      )}

      {activePage === 'exchange' && (
        <div className="p-6 border-t border-neutral-100">
          <div className="flex items-center gap-3 text-neutral-400 text-xs">
            <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span>银行级加密保护已开启</span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
