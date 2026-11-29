import React, { useState } from 'react';
import { Disc3, Gamepad2, BookOpen, Sparkles } from 'lucide-react';
import { ActivityTrack, CultureCategory } from '../../types/life';
import { DEMO_NOTICE } from '../../data/demoData';
import { EmptyState, SubPageHeader } from '../ui/Primitives';

interface CultureViewProps {
  tracks: ActivityTrack[];
  onBack: () => void;
}

type FilterKey = '全部' | CultureCategory | '搁置';
const FILTERS: FilterKey[] = ['全部', '阅读', '音乐', '影剧展', '游戏', '搁置'];

/**
 * Editorial miniature cover artwork per item category
 */
function EditorialCover({ item }: { item: ActivityTrack }) {
  if (item.category === '阅读') {
    const isDark = item.id === 'tr-borges';
    return (
      <div
        className={`w-[58px] h-[78px] rounded-[12px] p-2 flex flex-col justify-between shrink-0 relative overflow-hidden shadow-[0_6px_14px_-6px_rgba(15,23,42,0.22)] ${
          isDark
            ? 'bg-gradient-to-br from-[#161B26] to-[#0B0D13] text-white'
            : item.id === 'tr-calvino'
              ? 'bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] text-white'
              : 'bg-gradient-to-br from-[#E7EBF2] to-[#CFD6E2] text-[#0E1015]'
        }`}
      >
        <div className="w-4 h-[2px] bg-current opacity-50 rounded-full" />
        <div>
          <p className="font-editorial text-[10.5px] font-semibold leading-tight line-clamp-2">
            {item.title}
          </p>
          <p className="text-[8px] opacity-65 mt-0.5 truncate">{item.creator.slice(0, 4)}</p>
        </div>
      </div>
    );
  }

  if (item.category === '音乐') {
    return (
      <div className="w-[58px] h-[58px] rounded-[14px] bg-gradient-to-br from-[#181C24] to-[#0B0D12] p-1.5 flex items-center justify-center shrink-0 relative shadow-[0_8px_16px_-6px_rgba(14,16,21,0.3)]">
        <div className="w-10 h-10 rounded-full border border-white/15 bg-[#232936] flex items-center justify-center">
          <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-[#38BDF8] to-[#818CF8] flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-[#0E1015]" />
          </div>
        </div>
      </div>
    );
  }

  if (item.category === '游戏') {
    return (
      <div className="w-[58px] h-[58px] rounded-[14px] bg-gradient-to-br from-[#1E293B] to-[#0F172A] text-white flex items-center justify-center shrink-0 relative overflow-hidden shadow-[0_8px_16px_-6px_rgba(14,16,21,0.28)]">
        <div className="absolute inset-0 bg-dot-matrix-dark opacity-70" />
        <Gamepad2 className="relative w-5 h-5 text-[#DCFB8E]" strokeWidth={1.8} />
      </div>
    );
  }

  return (
    <div className="w-[58px] h-[58px] rounded-[14px] bg-gradient-to-br from-[#DBEAFE] via-[#EFF6FF] to-[#FFFFFF] border border-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_-6px_rgba(37,99,235,0.2)]">
      <Sparkles className="w-5 h-5 text-[#2563EB]" strokeWidth={1.8} />
    </div>
  );
}

export function CultureView({ tracks, onBack }: CultureViewProps) {
  const [filter, setFilter] = useState<FilterKey>('全部');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = tracks.filter((t) => {
    if (filter === '全部') return true;
    if (filter === '搁置') return t.status === '搁置';
    return t.category === filter;
  });

  return (
    <div className="min-h-full bg-[#F2F3F6] animate-slide-in">
      <SubPageHeader
        title="个人文化档案"
        subtitle={`编辑式只读档案 · ${DEMO_NOTICE}`}
        onBack={onBack}
      />

      {/* Capsule Filter Bar */}
      <div className="px-4 py-2">
        <div className="flex items-center justify-between gap-1">
          {FILTERS.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`min-h-[36px] px-2.5 flex-1 rounded-full text-[12px] font-medium whitespace-nowrap transition-all ${
                  active
                    ? 'bg-[#0E1015] text-[#FFFFFF] shadow-[0_6px_16px_-6px_rgba(14,16,21,0.35)]'
                    : 'bg-[#FFFFFF] text-[#525866] shadow-[0_2px_8px_rgba(15,23,42,0.04)]'
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 py-3 pb-12">
        {filtered.length === 0 ? (
          <EmptyState
            variant="folder"
            title={filter === '搁置' ? '当前没有搁置的作品' : '该分类下暂无记录'}
            description="当角色在后续生活经历中主动暂停某本书或游戏时，记录会自然保留在这里，不会为填满列表而虚构条目。"
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  className="w-full text-left card-soft rounded-[24px] p-4 active:scale-[0.99] transition-transform"
                >
                  <div className="flex items-start gap-3.5">
                    <EditorialCover item={item} />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium text-[#8C92A0] flex items-center gap-1">
                          {item.category === '音乐' ? (
                            <Disc3 className="w-3 h-3" />
                          ) : item.category === '阅读' ? (
                            <BookOpen className="w-3 h-3" />
                          ) : null}
                          {item.category}
                        </span>

                        {item.hasProgress && item.progressPercent !== undefined && item.progressPercent > 0 ? (
                          <span className="font-num text-[12px] font-bold text-[#0E1015]">
                            {item.progressPercent}%
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-[#F2F3F6] text-[10.5px] font-medium text-[#525866]">
                            {item.status}
                          </span>
                        )}
                      </div>

                      <p className="text-[15.5px] font-semibold text-[#0E1015] leading-snug mt-1">
                        {item.title}
                      </p>
                      <p className="text-[12px] text-[#8C92A0] mt-0.5 truncate">
                        {item.creator}
                        {item.derivedDetail ? ` · ${item.derivedDetail}` : ''}
                      </p>

                      {item.hasProgress && item.progressPercent !== undefined && item.progressPercent > 0 && (
                        <div className="mt-2.5 h-1.5 w-full bg-[#ECEEF2] overflow-hidden rounded-full">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${item.progressPercent}%`,
                              background:
                                item.progressPercent === 100
                                  ? '#10B981'
                                  : 'linear-gradient(90deg, #0E1015 0%, #3B82F6 100%)',
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <p
                    className={`text-[13px] text-[#525866] mt-3 leading-relaxed ${
                      isOpen ? '' : 'line-clamp-2'
                    }`}
                  >
                    {item.note}
                  </p>

                  {isOpen && (
                    <div className="mt-3 pt-2.5 border-t border-[#F0F1F5] flex items-center justify-between text-[11px] text-[#8C92A0] animate-view-in">
                      <span>最近关联：{item.lastEventDate}</span>
                      <span>{item.sourceVerification}</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}

        <p className="text-[11px] text-[#8C92A0] mt-4 px-1 leading-relaxed">
          阅读与游戏进度仅在关联事件完成后由本地程序幂等结算；音乐与展览保留纯净收藏记录，不强行标注百分比。
        </p>
      </div>
    </div>
  );
}
