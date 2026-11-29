import React from 'react';
import {
  BookOpen,
  Briefcase,
  ChevronRight,
  Image as ImageIcon,
  MessageSquareHeart,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { SpaceSubPage } from '../../types/life';
import { DEMO_NOTICE } from '../../data/demoData';

interface SpaceTabProps {
  counts: {
    activeProjects: number;
    pendingOffers: number;
    cultureInProgress: number;
    albumCount: number;
    pendingJoints: number;
    activeOrders: number;
    contactCount: number;
    ideaCount: number;
  };
  onOpenSubPage: (sub: SpaceSubPage) => void;
}

export function SpaceTab({ counts, onOpenSubPage }: SpaceTabProps) {
  return (
    <div className="px-4 pt-3 pb-28 space-y-6 animate-view-in">
      {/* Header */}
      <div className="flex items-end justify-between px-1">
        <div>
          <p className="text-[11px] text-[#8C92A0]">{DEMO_NOTICE}</p>
          <h2 className="text-[22px] font-bold text-[#0E1015] tracking-tight mt-0.5">
            他的私人空间
          </h2>
        </div>
        <span className="text-[11px] text-[#8C92A0]">只读本地数据库</span>
      </div>

      {/* 2x2 Distinctive Visual Feature Bento (Each module has its own visual motif) */}
      <section className="grid grid-cols-2 gap-3">
        {/* 01. Wallet — Reference 6 Mini Bar Chart Motif */}
        <button
          type="button"
          onClick={() => onOpenSubPage('wallet')}
          className="text-left card-soft rounded-[24px] p-4 flex flex-col justify-between min-h-[158px] active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center justify-between">
            <span className="h-9 w-9 rounded-full bg-[#F2F3F6] flex items-center justify-center text-[#0E1015]">
              <Wallet className="w-4 h-4" strokeWidth={2} />
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#D6F8E5] text-[#0B7A4B] text-[10px] font-semibold whitespace-nowrap shrink-0">
              {counts.activeOrders} 在途
            </span>
          </div>

          {/* Mini Gradient Bar Chart */}
          <div className="my-3 flex items-end gap-1.5 h-9 px-0.5" aria-hidden="true">
            {[36, 52, 95, 44, 68, 30].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-[4px]"
                style={{
                  height: `${h}%`,
                  background:
                    i === 2
                      ? 'linear-gradient(180deg, #4F46E5 0%, #818CF8 55%, rgba(129,140,248,0.08) 100%)'
                      : 'linear-gradient(180deg, #CFD4DD 0%, rgba(207,212,221,0.12) 100%)',
                }}
              />
            ))}
          </div>

          <div>
            <p className="text-[15px] font-semibold text-[#0E1015]">钱包与日常</p>
            <p className="font-num text-[11px] text-[#8C92A0] mt-0.5">19,700 万模拟快照</p>
          </div>
        </button>

        {/* 02. Work — Deep Black High-Contrast Anchor Card */}
        <button
          type="button"
          onClick={() => onOpenSubPage('work')}
          className="text-left card-dark-anchor rounded-[24px] p-4 text-white flex flex-col justify-between min-h-[158px] relative overflow-hidden active:scale-[0.98] transition-transform"
        >
          <div className="absolute inset-0 bg-dot-matrix-dark opacity-50 pointer-events-none" />
          <div className="relative flex items-center justify-between">
            <span className="h-9 w-9 rounded-full bg-white/12 flex items-center justify-center text-white">
              <Briefcase className="w-4 h-4" strokeWidth={2} />
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#FFE2DD]/20 text-[#FCA5A5] text-[10px] font-semibold whitespace-nowrap shrink-0">
              风控验证中
            </span>
          </div>

          <div className="relative my-2">
            <p className="font-num text-[28px] font-semibold leading-none text-white">
              {counts.activeProjects}
              <span className="text-[12px] font-normal text-[#94A3B8] ml-1">活跃项目</span>
            </p>
          </div>

          <div className="relative">
            <p className="text-[15px] font-semibold text-white">工作与职业</p>
            <p className="text-[11px] text-[#94A3B8] mt-0.5">{counts.pendingOffers} 项待决定邀约</p>
          </div>
        </button>

        {/* 03. Album — Editorial Sky/Light Preview Card */}
        <button
          type="button"
          onClick={() => onOpenSubPage('album')}
          className="text-left card-soft rounded-[24px] p-4 flex flex-col justify-between min-h-[150px] relative overflow-hidden active:scale-[0.98] transition-transform"
        >
          <div
            className="absolute -right-5 -top-5 w-24 h-24 rounded-full blur-xl opacity-45 pointer-events-none"
            style={{ background: 'radial-gradient(circle, #60A5FA 0%, transparent 72%)' }}
          />
          <div className="relative flex items-center justify-between">
            <span className="h-9 w-9 rounded-full bg-[#EEF4FF] flex items-center justify-center text-[#2563EB]">
              <ImageIcon className="w-4 h-4" strokeWidth={2} />
            </span>
            <span className="font-num text-[12px] font-semibold text-[#0E1015]">
              {counts.albumCount} 张
            </span>
          </div>

          <div className="relative mt-4">
            <p className="text-[15px] font-semibold text-[#0E1015]">相册留影</p>
            <p className="text-[11px] text-[#8C92A0] mt-0.5">地点资料图 · 生成影像</p>
          </div>
        </button>

        {/* 04. Culture — Minimalist Editorial Archive Card */}
        <button
          type="button"
          onClick={() => onOpenSubPage('culture')}
          className="text-left card-soft rounded-[24px] p-4 flex flex-col justify-between min-h-[150px] active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center justify-between">
            <span className="h-9 w-9 rounded-full bg-[#F2F3F6] flex items-center justify-center text-[#0E1015]">
              <BookOpen className="w-4 h-4" strokeWidth={2} />
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#DCFB8E] text-[#2E4B0A] text-[10px] font-semibold whitespace-nowrap shrink-0">
              {counts.cultureInProgress} 进行中
            </span>
          </div>

          <div className="mt-4">
            <p className="text-[15px] font-semibold text-[#0E1015]">文化档案</p>
            <p className="text-[11px] text-[#8C92A0] mt-0.5">阅读 · 爵士 · 展览 · 游戏</p>
          </div>
        </button>
      </section>

      {/* Secondary Personal Space Modules (Floating rounded rows, zero harsh dividers) */}
      <section className="space-y-2.5">
        <p className="text-[12px] font-medium text-[#8C92A0] px-1">往来与生活痕迹</p>

        {[
          {
            key: 'joint' as SpaceSubPage,
            title: '共同事项池',
            desc: '跨窗口同步的待提及、商讨中与已完成事项',
            badge: `${counts.pendingJoints} 待处理`,
            accent: true,
            icon: MessageSquareHeart,
          },
          {
            key: 'contacts' as SpaceSubPage,
            title: '人物关系',
            desc: '陆承安、周叙白、陈砚、程越与父母往来摘要',
            badge: `${counts.contactCount} 位`,
            accent: false,
            icon: Users,
          },
          {
            key: 'ideas' as SpaceSubPage,
            title: '浏览痕迹与灵感收藏',
            desc: '真实外部搜索记录、模拟浏览与轻量愿望单',
            badge: `${counts.ideaCount} 条`,
            accent: false,
            icon: Sparkles,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onOpenSubPage(item.key)}
              className="w-full card-soft rounded-[22px] p-4 text-left flex items-center gap-3.5 active:scale-[0.99] transition-transform"
            >
              <span className="h-10 w-10 rounded-full bg-[#F2F3F6] flex items-center justify-center text-[#0E1015] shrink-0">
                <Icon className="w-[18px] h-[18px]" strokeWidth={1.9} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[15px] font-semibold text-[#0E1015]">{item.title}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium shrink-0 ${
                      item.accent
                        ? 'bg-[#E8F0FE] text-[#2563EB]'
                        : 'bg-[#F2F3F6] text-[#525866]'
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
                <p className="text-[12px] text-[#8C92A0] mt-0.5 truncate">{item.desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#B0B6C2] shrink-0" />
            </button>
          );
        })}
      </section>

      {/* Isolated Settings & Diagnostics */}
      <section className="space-y-2.5 pt-1">
        <p className="text-[12px] font-medium text-[#8C92A0] px-1">系统与核验（与日常界面隔离）</p>

        <div className="card-soft rounded-[22px] p-1.5 space-y-0.5">
          <button
            type="button"
            onClick={() => onOpenSubPage('settings')}
            className="w-full min-h-[54px] px-3.5 py-2.5 rounded-[18px] hover:bg-[#F7F8FA] text-left flex items-center justify-between"
          >
            <span className="flex items-center gap-3">
              <Settings className="w-[18px] h-[18px] text-[#0E1015]" strokeWidth={1.9} />
              <span>
                <span className="block text-[14px] font-semibold text-[#0E1015]">生活与连接设置</span>
                <span className="block text-[11.5px] text-[#8C92A0]">连接 · 运行 · 模拟规则 · 高级</span>
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#B0B6C2]" />
          </button>

          <button
            type="button"
            onClick={() => onOpenSubPage('diagnostics')}
            className="w-full min-h-[54px] px-3.5 py-2.5 rounded-[18px] hover:bg-[#F7F8FA] text-left flex items-center justify-between"
          >
            <span className="flex items-center gap-3">
              <ShieldCheck className="w-[18px] h-[18px] text-[#2563EB]" strokeWidth={1.9} />
              <span>
                <span className="block text-[14px] font-semibold text-[#0E1015]">开发者诊断中心</span>
                <span className="block text-[11.5px] text-[#8C92A0]">v10005 · DB v7 只读自检与报告复制</span>
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#B0B6C2]" />
          </button>
        </div>
      </section>
    </div>
  );
}
