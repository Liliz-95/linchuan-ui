import React, { useState } from 'react';
import { RefreshCw, Search } from 'lucide-react';
import { BrowseRecord, IdeaItem } from '../../types/life';
import { DEMO_NOTICE } from '../../data/demoData';
import { EmptyState, SectionHeading, SkeletonRows, SubPageHeader } from '../ui/Primitives';

interface IdeasBrowseViewProps {
  records: BrowseRecord[];
  ideas: IdeaItem[];
  onBack: () => void;
}

type MainTab = '搜索与浏览' | '灵感收藏' | '近期愿望';
const TABS: MainTab[] = ['搜索与浏览', '灵感收藏', '近期愿望'];

export function IdeasBrowseView({ records, ideas, onBack }: IdeasBrowseViewProps) {
  const [tab, setTab] = useState<MainTab>('搜索与浏览');
  const [refreshing, setRefreshing] = useState(false);

  const handleManualRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => setRefreshing(false), 520);
  };

  const visibleIdeas = ideas.filter((item) => item.tab === tab);

  return (
    <div className="min-h-full bg-[#F2F3F6] animate-slide-in">
      <SubPageHeader
        title="浏览痕迹与灵感"
        subtitle={`外部资料与轻量收藏 · ${DEMO_NOTICE}`}
        onBack={onBack}
        rightAction={
          tab === '搜索与浏览' ? (
            <button
              type="button"
              onClick={handleManualRefresh}
              aria-label="刷新本地浏览记录"
              className="h-10 w-10 rounded-full bg-[#FFFFFF] flex items-center justify-center text-[#0E1015] shadow-[0_4px_14px_rgba(15,23,42,0.06)] active:scale-95 transition-transform"
            >
              <RefreshCw
                className={`w-4 h-4 ${refreshing ? 'animate-spin text-[#2563EB]' : ''}`}
                strokeWidth={2}
              />
            </button>
          ) : undefined
        }
      />

      <div className="px-4 pt-2 pb-1">
        <div className="card-soft rounded-full p-1.5 grid grid-cols-3 gap-1">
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

      <div className="px-4 py-4 pb-12">
        {tab === '搜索与浏览' ? (
          <section>
            <SectionHeading
              title="检索与查阅记录"
              meta="今日外部搜索 2/3 · 模拟浏览不计额度"
            />
            {refreshing ? (
              <SkeletonRows count={3} />
            ) : (
              <div className="space-y-3">
                {records.map((rec) => (
                  <div key={rec.id} className="card-soft rounded-[24px] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F2F3F6] text-[11px] font-medium text-[#0E1015]">
                        <Search className="w-3 h-3 text-[#2563EB]" />
                        {rec.query}
                      </span>
                      <span className="font-num text-[11px] text-[#8C92A0] shrink-0">
                        {rec.date}
                      </span>
                    </div>
                    <p className="text-[15px] font-semibold text-[#0E1015] mt-2.5 leading-snug">
                      {rec.title}
                    </p>
                    <p className="text-[13px] text-[#525866] mt-1.5 leading-relaxed">
                      {rec.summary}
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-[#F0F1F5] flex items-center justify-between text-[11px]">
                      <span
                        className={
                          rec.isRealSearch ? 'text-[#2563EB] font-medium' : 'text-[#8C92A0]'
                        }
                      >
                        {rec.sourceName}
                      </span>
                      <span className="text-[#8C92A0]">{rec.linkedContext}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        ) : visibleIdeas.length === 0 ? (
          <EmptyState
            variant="spark"
            title="近期愿望清单目前为空"
            description="角色在日常阅读、看展或交谈中产生明确愿望时会自动记入，不预设待办任务或虚构清单。"
          />
        ) : (
          <section>
            <SectionHeading title="轻量灵感收藏" meta="替代传统备忘录" />
            <div className="space-y-3">
              {visibleIdeas.map((idea) => (
                <div key={idea.id} className="card-soft rounded-[24px] p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[15px] font-semibold text-[#0E1015]">{idea.title}</p>
                    <span className="font-num text-[11px] text-[#8C92A0] shrink-0">
                      {idea.date}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#525866] mt-1.5 leading-relaxed">{idea.note}</p>
                  <span className="inline-block mt-2.5 px-2.5 py-0.5 rounded-full bg-[#F2F3F6] text-[11px] text-[#525866]">
                    {idea.sourceLabel}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
