import React, { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Package, Utensils } from 'lucide-react';
import { FoodItem, LedgerEntry, VirtualOrder, WalletAccount } from '../../types/life';
import { DEMO_NOTICE } from '../../data/demoData';
import { SectionHeading, SubPageHeader } from '../ui/Primitives';

interface WalletViewProps {
  accounts: WalletAccount[];
  ledger: LedgerEntry[];
  orders: VirtualOrder[];
  food: FoodItem[];
  onBack: () => void;
}

type WalletTab = '资产' | '流水' | '订单物流' | '食材日用';
const TABS: WalletTab[] = ['资产', '流水', '订单物流', '食材日用'];

export function WalletView({ accounts, ledger, orders, food, onBack }: WalletViewProps) {
  const [tab, setTab] = useState<WalletTab>('资产');
  const [selectedAccId, setSelectedAccId] = useState<string>('acc-fund');

  const totalWan = accounts.reduce((sum, a) => sum + a.amountWan, 0);
  const liquidWan = accounts
    .filter((a) => a.group === '流动资产')
    .reduce((sum, a) => sum + a.amountWan, 0);

  const selectedAcc = accounts.find((a) => a.id === selectedAccId) ?? accounts[0];
  const maxLog = Math.log10(Math.max(...accounts.map((a) => a.amountWan)) + 10);

  const groups: WalletAccount['group'][] = ['流动资产', '投资与权益', '固定与其他'];

  return (
    <div className="min-h-full bg-[#F2F3F6] animate-slide-in">
      <SubPageHeader
        title="钱包、购物与日常"
        subtitle={`模拟人民币 · 非真实资产 · ${DEMO_NOTICE}`}
        onBack={onBack}
      />

      {/* Capsule Segmented Control (Reference 6 Action Bar Vibe) */}
      <div className="px-4 pt-2 pb-1">
        <div className="card-soft rounded-full p-1.5 grid grid-cols-4 gap-1">
          {TABS.map((t) => {
            const active = tab === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`min-h-[38px] rounded-full text-[12px] font-semibold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-[#0E1015] text-[#FFFFFF] shadow-[0_6px_14px_-4px_rgba(14,16,21,0.3)]'
                    : 'text-[#525866] hover:text-[#0E1015]'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 py-4 pb-12 space-y-5">
        {tab === '资产' && (
          <>
            {/* Reference-6 Inspired Net Worth Financial Card + Interactive Gradient Bar Visualization */}
            <section className="card-soft rounded-[28px] p-5 relative overflow-hidden">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-medium text-[#8C92A0]">
                  模拟净资产（FY2026 基线）
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#F2F3F6] text-[11px] font-medium text-[#525866]">
                  8 个账户 · 税前
                </span>
              </div>

              {/* Bold Pure-Black Numerals + Muted Decimal + Mint Pill */}
              <div className="mt-2.5 flex items-baseline gap-2 flex-wrap">
                <span className="font-num text-[34px] font-bold text-[#0E1015] tracking-tight leading-none">
                  ¥{totalWan.toLocaleString('zh-CN')}
                  <span className="text-[#C4C9D4] font-semibold">.00</span>
                </span>
                <span className="text-[14px] font-semibold text-[#525866]">万元</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#D6F8E5] text-[#0B7A4B] text-[11px] font-semibold">
                  流动 {liquidWan.toLocaleString('zh-CN')} 万
                </span>
              </div>

              {/* Interactive Gradient Bar Chart (Log-scaled for real 50万–9850万 clarity, clickable bars!) */}
              <div className="mt-6">
                <div className="flex items-end gap-2 h-32 px-0.5">
                  {accounts.map((acc) => {
                    const isSelected = acc.id === selectedAcc.id;
                    const ratio = Math.max(
                      0.24,
                      Math.log10(acc.amountWan + 10) / maxLog,
                    );
                    const pct = Math.round(ratio * 100);
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => setSelectedAccId(acc.id)}
                        aria-label={`查看${acc.name}：${acc.amountWan}万元`}
                        className="flex-1 h-full flex flex-col justify-end group focus:outline-none"
                      >
                        <div
                          className="w-full rounded-t-[6px] relative transition-all duration-200"
                          style={{
                            height: `${pct}%`,
                            background: isSelected
                              ? 'linear-gradient(180deg, #4F46E5 0%, #6366F1 42%, #A5B4FC 76%, rgba(165,180,252,0.06) 100%)'
                              : 'linear-gradient(180deg, #D8DCE3 0%, #E5E7EC 58%, rgba(229,231,236,0.12) 100%)',
                          }}
                        >
                          <div
                            className={`h-[2px] w-full rounded-full ${
                              isSelected ? 'bg-[#312E81]' : 'bg-[#6B7280]'
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Bar Callout Strip */}
                <div className="mt-3 p-3.5 rounded-[18px] bg-[#F7F8FA] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#4F46E5] shrink-0" />
                      <p className="text-[13px] font-semibold text-[#0E1015] truncate">
                        {selectedAcc.name}
                      </p>
                      <span className="text-[11px] text-[#8C92A0] shrink-0">
                        {((selectedAcc.amountWan / totalWan) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#8C92A0] mt-1 truncate">
                      {selectedAcc.ruleNote}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-num text-[17px] font-bold text-[#0E1015]">
                      {selectedAcc.amountWan.toLocaleString('zh-CN')}
                      <span className="text-[11px] font-medium text-[#525866] ml-0.5">万</span>
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Account Breakdown Groups */}
            {groups.map((grp) => {
              const items = accounts.filter((a) => a.group === grp);
              return (
                <section key={grp}>
                  <SectionHeading title={grp} />
                  <div className="card-soft rounded-[24px] p-2 space-y-1">
                    {items.map((acc) => {
                      const active = acc.id === selectedAcc.id;
                      return (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => setSelectedAccId(acc.id)}
                          className={`w-full text-left px-3.5 py-3 rounded-[18px] transition-colors flex items-center justify-between gap-3 ${
                            active ? 'bg-[#F2F3F6]' : 'hover:bg-[#F7F8FA]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-[14px] font-semibold text-[#0E1015]">{acc.name}</p>
                            <p className="text-[11.5px] text-[#8C92A0] mt-0.5 truncate">
                              {acc.ruleNote}
                            </p>
                          </div>
                          <span className="font-num text-[15px] font-bold text-[#0E1015] shrink-0">
                            {acc.amountWan.toLocaleString('zh-CN')}{' '}
                            <span className="text-[11px] font-normal text-[#8C92A0]">万</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}

            <p className="text-[11px] text-[#8C92A0] px-1 leading-relaxed">
              初始基线来源于设定快照，不虚构历史流水；证券未实现损益不重复计入现金，独立基金 AUM 不混入个人资产。
            </p>
          </>
        )}

        {tab === '流水' && (
          <section>
            <SectionHeading title="本地模拟账本" meta="整数分记账 · 转账不计收入" />
            <div className="space-y-2.5">
              {ledger.map((row) => (
                <div key={row.id} className="card-soft rounded-[22px] p-4 flex items-start gap-3">
                  <span
                    className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                      row.amountYuan === 0
                        ? 'bg-[#EEF2FF] text-[#4F46E5]'
                        : 'bg-[#F2F3F6] text-[#0E1015]'
                    }`}
                  >
                    {row.amountYuan === 0 ? (
                      <ArrowDownLeft className="w-4 h-4" strokeWidth={2} />
                    ) : (
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                    )}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-[14px] font-semibold text-[#0E1015] leading-snug">
                        {row.title}
                      </p>
                      <span className="font-num text-[15px] font-bold text-[#0E1015] shrink-0">
                        {row.amountYuan === 0
                          ? '划拨'
                          : `-¥${Math.abs(row.amountYuan).toFixed(2)}`}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#8C92A0] mt-1">
                      {row.accountName} · {row.type} · {row.date}
                    </p>
                    <p className="text-[11px] text-[#989FA9] mt-1">
                      {row.sourceEvent} · {row.afterBalanceText}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === '订单物流' && (
          <section>
            <SectionHeading title="模拟订单与物流" meta="无真实下单或支付" />
            <div className="space-y-2.5">
              {orders.map((ord) => (
                <div key={ord.id} className="card-soft rounded-[22px] p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="h-9 w-9 rounded-full bg-[#F2F3F6] flex items-center justify-center text-[#0E1015] shrink-0">
                        <Package className="w-4 h-4" strokeWidth={1.9} />
                      </span>
                      <p className="text-[14px] font-semibold text-[#0E1015] leading-snug">
                        {ord.itemName}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                        ord.status === '运输中'
                          ? 'bg-[#E8F0FE] text-[#2563EB]'
                          : 'bg-[#F2F3F6] text-[#525866]'
                      }`}
                    >
                      {ord.status}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#525866] pl-11.5">
                    {ord.channel} · {ord.quantityText} ·{' '}
                    <span className="font-num font-semibold text-[#0E1015]">¥{ord.amountYuan}</span>
                    （{ord.accountName}）
                  </p>
                  <p className="text-[12px] text-[#0E1015] pl-11.5">{ord.etaText}</p>
                  <p className="text-[11px] text-[#8C92A0] pl-11.5">
                    {ord.id} · {ord.orderDate} · {ord.priceSource}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === '食材日用' && (
          <>
            <section>
              <SectionHeading title="当前厨房库存" meta="离散单位 · 非负扣减" />
              <div className="grid grid-cols-2 gap-2.5">
                {food.map((item) => (
                  <div key={item.id} className="card-soft rounded-[22px] p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#8C92A0]">{item.category}</span>
                      <Utensils className="w-3.5 h-3.5 text-[#8C92A0]" strokeWidth={1.8} />
                    </div>
                    <div className="mt-3">
                      <p className="text-[14px] font-semibold text-[#0E1015]">{item.name}</p>
                      <p className="font-num text-[22px] font-bold text-[#0E1015] mt-1 leading-none">
                        {item.quantity}
                        <span className="text-[12px] font-normal text-[#8C92A0] ml-1">
                          {item.unit}
                        </span>
                      </p>
                    </div>
                    <p className="text-[11px] text-[#8C92A0] mt-2 leading-snug">{item.updatedNote}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="card-soft rounded-[22px] p-4">
              <p className="text-[13.5px] font-semibold text-[#0E1015]">常规日用品自动补货</p>
              <p className="text-[12px] text-[#525866] mt-1.5 leading-relaxed">
                洗衣液、纸巾等消耗品按周期自动记账补货（上次：11月26日 ¥146.00），不维护全屋细目库存；真实智能家电由「临川家管」独立管理。
              </p>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
