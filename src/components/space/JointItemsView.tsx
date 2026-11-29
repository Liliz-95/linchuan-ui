import React, { useState } from 'react';
import { JointItem, JointTag } from '../../types/life';
import { DEMO_NOTICE } from '../../data/demoData';
import { BottomSheet, EmptyState, SubPageHeader } from '../ui/Primitives';

interface JointItemsViewProps {
  items: JointItem[];
  onBack: () => void;
  onUpdateTag: (id: string, nextTag: JointTag) => void;
  onUpdateProgress: (id: string, note: string) => void;
}

type FilterTab = '全部' | '待处理' | '已完成';
const FILTERS: FilterTab[] = ['全部', '待处理', '已完成'];
const ALL_TAGS: JointTag[] = ['待提及', '已提及', '商讨中', '已完成'];

function tagPillClass(tag: JointTag) {
  switch (tag) {
    case '商讨中':
      return 'bg-[#E8F0FE] text-[#2563EB]';
    case '待提及':
      return 'bg-[#0E1015] text-white';
    case '已完成':
      return 'bg-[#D6F8E5] text-[#0B7A4B]';
    default:
      return 'bg-[#F2F3F6] text-[#525866]';
  }
}

export function JointItemsView({
  items,
  onBack,
  onUpdateTag,
  onUpdateProgress,
}: JointItemsViewProps) {
  const [filter, setFilter] = useState<FilterTab>('全部');
  const [selected, setSelected] = useState<JointItem | null>(null);
  const [progressDraft, setProgressDraft] = useState('');

  const visible = items.filter((item) => {
    if (filter === '全部') return true;
    if (filter === '待处理') return item.tag === '待提及' || item.tag === '商讨中';
    return item.tag === '已完成' || item.tag === '已提及';
  });

  const openItem = (item: JointItem) => {
    setSelected(item);
    setProgressDraft(item.progressNote ?? '');
  };

  const handleTagChange = (tag: JointTag) => {
    if (!selected) return;
    onUpdateTag(selected.id, tag);
    setSelected({ ...selected, tag, version: selected.version + 1, manuallyEdited: true });
  };

  const handleSaveProgress = () => {
    if (!selected) return;
    onUpdateProgress(selected.id, progressDraft.trim());
    setSelected({ ...selected, progressNote: progressDraft.trim(), manuallyEdited: true });
  };

  return (
    <div className="min-h-full bg-[#F2F3F6] animate-slide-in">
      <SubPageHeader
        title="共同事项池"
        subtitle={`跨聊天窗口共享 · ${DEMO_NOTICE}`}
        onBack={onBack}
      />

      <div className="px-4 pt-2 pb-1">
        <div className="card-soft rounded-full p-1.5 grid grid-cols-3 gap-1">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`min-h-[38px] rounded-full text-[13px] font-semibold transition-all ${
                  active
                    ? 'bg-[#0E1015] text-[#FFFFFF] shadow-[0_6px_14px_-4px_rgba(14,16,21,0.3)]'
                    : 'text-[#525866] hover:text-[#0E1015]'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 py-4 pb-12 space-y-3">
        {visible.length === 0 ? (
          <EmptyState
            variant="spark"
            title="当前筛选下暂无共同事项"
            description="只有当后台主模型认为有值得分享、告知或商量的事情时才会创建共同事项。"
          />
        ) : (
          visible.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openItem(item)}
              className="w-full text-left card-soft rounded-[24px] p-4 active:scale-[0.99] transition-transform"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[15.5px] font-semibold text-[#0E1015] leading-snug">
                  {item.title}
                </p>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${tagPillClass(
                    item.tag,
                  )}`}
                >
                  {item.tag}
                </span>
              </div>

              <p className="text-[13px] text-[#525866] mt-2 leading-relaxed">{item.summary}</p>

              <p className="text-[11px] text-[#8C92A0] mt-2.5">
                {item.kind === 'decision' ? '需商讨' : item.kind === 'notice' ? '告知' : '分享'}
                {item.proposedTime ? ` · ${item.proposedTime}` : ''}
                {item.manuallyEdited ? ' · 已手动校对' : ''}
              </p>
            </button>
          ))
        )}

        <p className="text-[11px] text-[#8C92A0] px-1 leading-relaxed">
          标记「已完成」仅表示双方交流完成，不等于自动执行采购或行程变更；手动修改的标签优先于在途批量识别结果。
        </p>
      </div>

      <BottomSheet
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        subtitle={
          selected
            ? `${selected.id} · v${selected.version} · 有效至 ${selected.expiresAt}`
            : undefined
        }
        footer={
          <button
            type="button"
            onClick={handleSaveProgress}
            className="w-full min-h-[46px] rounded-full bg-[#0E1015] text-white text-[14px] font-medium"
          >
            保存进展与事实修正
          </button>
        }
      >
        {selected && (
          <div className="space-y-4">
            <div>
              <p className="text-[12px] text-[#8C92A0] mb-2">交流状态（可手动修正）</p>
              <div className="grid grid-cols-4 gap-1.5">
                {ALL_TAGS.map((tag) => {
                  const active = selected.tag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleTagChange(tag)}
                      className={`min-h-[38px] rounded-full text-[12px] font-semibold transition-all ${
                        active
                          ? 'bg-[#0E1015] text-white shadow-sm'
                          : 'bg-[#F2F3F6] text-[#525866]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#F2F3F6] rounded-[20px] p-4 space-y-3 text-[13px]">
              <div>
                <p className="text-[11px] text-[#8C92A0]">起因与想法</p>
                <p className="text-[#0E1015] mt-0.5 leading-relaxed">
                  {selected.origin} {selected.intent}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#8C92A0]">本地匹配关键词</p>
                <p className="text-[#525866] mt-0.5">{selected.keywords.join(' / ')}</p>
              </div>
              <div>
                <p className="text-[11px] text-[#8C92A0]">未回复时的默认处理</p>
                <p className="text-[#525866] mt-0.5">{selected.fallbackRule}</p>
              </div>
            </div>

            {selected.evidenceExcerpts && selected.evidenceExcerpts.length > 0 && (
              <div>
                <p className="text-[12px] text-[#8C92A0] mb-1.5">关联对话片段</p>
                <div className="space-y-2">
                  {selected.evidenceExcerpts.map((ev) => (
                    <div
                      key={ev.messageId}
                      className="p-3.5 bg-[#F7F8FA] rounded-[16px] border border-[#ECEEF2] text-[12px]"
                    >
                      <p className="text-[#8C92A0]">
                        {ev.windowTitle} · {ev.messageId}
                      </p>
                      <p className="text-[#0E1015] mt-1 leading-relaxed">{ev.snippet}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-[12px] text-[#8C92A0] mb-1.5" htmlFor="joint-progress">
                交流进展或事实补充
              </label>
              <textarea
                id="joint-progress"
                rows={2}
                value={progressDraft}
                onChange={(e) => setProgressDraft(e.target.value)}
                placeholder="记录双方沟通结论或修正识别误差…"
                className="w-full p-3.5 bg-[#F2F3F6] rounded-[18px] text-[13px] text-[#0E1015] focus:outline-none focus:ring-2 focus:ring-[#0E1015]/15"
              />
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
