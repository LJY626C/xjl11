import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, RefreshCw, CheckCircle2, Clock, ChevronDown, ArrowRightLeft } from 'lucide-react';
import { useStore } from '../store';

const popularCurrencies = [
  { code: 'CNY', name: '人民币', flag: '🇨🇳' },
  { code: 'USD', name: '美元', flag: '🇺🇸' },
  { code: 'EUR', name: '欧元', flag: '🇪🇺' },
  { code: 'HKD', name: '港币', flag: '🇭🇰' },
  { code: 'JPY', name: '日元', flag: '🇯🇵' },
];

function ExchangePage() {
  const store = useStore();
  const exchangeRates = store.exchangeRates;
  
  const [fromAmount, setFromAmount] = useState('50,000');
  const [fromCurrency, setFromCurrency] = useState('CNY');
  const [toCurrency, setToCurrency] = useState('USD');
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);

  const toAmount = ((parseFloat(fromAmount.replace(/,/g, '')) / exchangeRates[fromCurrency].rate) * exchangeRates[toCurrency].rate).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">快速货币兑换</h1>
          <p className="text-neutral-400 mt-1 text-sm">
            即时查看汇率并完成多币种之间的转换。
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-neutral-500">
          <Clock size={16} />
          汇率更新于 2 分钟前
        </div>
      </div>

      <div className="grid grid-cols-5 gap-6">
        {/* Exchange Widget */}
        <div className="col-span-3 space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h3 className="text-lg font-bold text-neutral-900 mb-8">快捷换汇</h3>

            {/* From */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-neutral-500">转出</span>
                <span className="text-sm font-semibold text-neutral-400">剩余: ¥85,400.50</span>
              </div>
              <div className="bg-neutral-50 rounded-2xl p-5 flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-neutral-900">{fromAmount}</p>
                </div>
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowFromDropdown(!showFromDropdown);
                      setShowToDropdown(false);
                    }}
                    className="flex items-center gap-3 bg-white px-5 py-3 rounded-xl shadow-sm border border-neutral-200 hover:border-neutral-300 transition-colors"
                  >
                    <span className="text-2xl">{popularCurrencies.find(c => c.code === fromCurrency)?.flag}</span>
                    <span className="font-bold">{fromCurrency}</span>
                    <ChevronDown size={16} className="text-neutral-400" />
                  </button>
                  {showFromDropdown && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-neutral-100 z-10 overflow-hidden">
                      {popularCurrencies.map((curr) => (
                        <button
                          key={curr.code}
                          onClick={() => {
                            setFromCurrency(curr.code);
                            setShowFromDropdown(false);
                          }}
                          className={`w-full px-5 py-4 flex items-center gap-3 hover:bg-neutral-50 transition-colors ${curr.code === fromCurrency ? 'bg-neutral-100' : ''}`}
                        >
                          <span className="text-2xl">{curr.flag}</span>
                          <div className="text-left">
                            <p className="font-bold text-neutral-900">{curr.code}</p>
                            <p className="text-xs text-neutral-500">{curr.name}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center -my-4 relative z-10">
              <button
                onClick={handleSwap}
                className="w-10 h-10 bg-white border-2 border-neutral-100 rounded-full flex items-center justify-center shadow-md hover:rotate-180 transition-all duration-500"
              >
                <ArrowDown size={20} className="text-neutral-400" />
              </button>
            </div>

            {/* To */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-neutral-500">转入</span>
                <span className="text-sm font-semibold text-neutral-400">预计到账</span>
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-5 flex items-center justify-between border-2 border-blue-100">
                <div>
                  <p className="text-3xl font-bold text-neutral-900">{toAmount}</p>
                </div>
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowToDropdown(!showToDropdown);
                      setShowFromDropdown(false);
                    }}
                    className="flex items-center gap-3 bg-white px-5 py-3 rounded-xl shadow-sm border border-blue-200 hover:border-blue-300 transition-colors"
                  >
                    <span className="text-2xl">{popularCurrencies.find(c => c.code === toCurrency)?.flag}</span>
                    <span className="font-bold">{toCurrency}</span>
                    <ChevronDown size={16} className="text-neutral-400" />
                  </button>
                  {showToDropdown && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-neutral-100 z-10 overflow-hidden">
                      {popularCurrencies.map((curr) => (
                        <button
                          key={curr.code}
                          onClick={() => {
                            setToCurrency(curr.code);
                            setShowToDropdown(false);
                          }}
                          className={`w-full px-5 py-4 flex items-center gap-3 hover:bg-neutral-50 transition-colors ${curr.code === toCurrency ? 'bg-neutral-100' : ''}`}
                        >
                          <span className="text-2xl">{curr.flag}</span>
                          <div className="text-left">
                            <p className="font-bold text-neutral-900">{curr.code}</p>
                            <p className="text-xs text-neutral-500">{curr.name}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Rate Info */}
            <div className="mt-8 flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-neutral-500">
                <RefreshCw size={16} />
                <span>当前汇率: 1 {fromCurrency} = {(exchangeRates[toCurrency].rate / exchangeRates[fromCurrency].rate).toFixed(4)} {toCurrency}</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-600 font-semibold">
                <ArrowUpRight size={16} />
                <span>+0.12% 今日</span>
              </div>
            </div>

            {/* Submit */}
            <button className="w-full mt-8 bg-neutral-900 text-white py-4.5 rounded-2xl font-bold text-lg hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2">
              <CheckCircle2 size={20} />
              确认兑换
            </button>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white rounded-3xl p-7 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h4 className="font-bold text-neutral-900">最近交易记录</h4>
              <button className="text-sm text-blue-600 font-semibold">查看全部</button>
            </div>
            <div className="space-y-4">
              {[
                { from: 'CNY', to: 'USD', amount: '20,000', rate: '0.1413', date: '今天 14:30', status: 'Success' },
                { from: 'USD', to: 'EUR', amount: '3,000', rate: '0.9320', date: '昨天 09:15', status: 'Success' },
              ].map((txn, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-neutral-100 rounded-xl flex items-center justify-center">
                      <ArrowRightLeft size={20} className="text-neutral-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-900">{txn.from} → {txn.to}</p>
                      <p className="text-xs text-neutral-500">{txn.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-neutral-900">{txn.amount}</p>
                    <p className="text-xs text-emerald-600">{txn.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Rate Board */}
        <div className="col-span-2">
          <div className="bg-white rounded-3xl p-7 shadow-sm">
            <h3 className="text-lg font-bold text-neutral-900 mb-6">汇率看板</h3>
            <div className="space-y-4">
              {Object.entries(exchangeRates).map(([code, data]) => (
                <div key={code} className="flex items-center justify-between p-4 rounded-2xl bg-neutral-50 hover:bg-neutral-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{data.flag}</span>
                    <div>
                      <p className="font-bold text-neutral-900">{code}</p>
                      <p className="text-xs text-neutral-500">{data.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-neutral-900">{data.rate}</p>
                    <p className={`text-xs font-semibold ${data.change > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                      {data.change > 0 ? '+' : ''}{data.change}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExchangePage;
