import React, { useState } from 'react';
import { ChevronDown, ChevronRight, ChevronUp, MapPin, Sparkles, Heart } from 'lucide-react';
import { JointItem, LifeEvent, RoleState } from '../../types/life';
import { DEMO_NOTICE } from '../../data/demoData';
import { BottomSheet, SectionHeading } from '../ui/Primitives';

interface NowTabProps {
  roleState: RoleState;
  todayEvents: LifeEvent[];
  jointItems: JointItem[];
  onOpenJointPool: () => void;
  onOpenSchedule: () => void;
  onSaveEventNote: (eventId: string, note: string) => void;
}

export function NowTab({
  roleState,
  todayEvents,
  jointItems,
  onOpenJointPool,
  onOpenSchedule,
  onSaveEventNote,
}: NowTabProps) {
  const [reflectionOpen, setReflectionOpen] = useState(false);
  const [activeEvent, setActiveEvent] = useState<LifeEvent | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  const activeJoints = jointItems
    .filter((item) => item.tag === '待提及' || item.tag === '商讨中')
    .slice(0, 3);

  const openEventSheet = (ev: LifeEvent) => {
    setActiveEvent(ev);
    setNoteDraft(ev.userNote ?? '');
  };

  const handleSaveNote = () => {
    if (!activeEvent) return;
    onSaveEventNote(activeEvent.id, noteDraft.trim());
    setActiveEvent({ ...activeEvent, userNote: noteDraft.trim() });
  };

  return (
    <div className="px-4 pt-3 pb-28 space-y-6 animate-view-in">
      {/* Reference-1 Inspired Atmospheric Core Status Card (Sky/Ink-Blue Halo fading seamlessly to Frosted White) */}
      <section className="rounded-[30px] overflow-hidden relative shadow-[0_18px_40px_-16px_rgba(37,99,235,0.22)] border border-white/90">
        {/* Atmospheric Daylight-to-Mist Sky Backdrop */}
        <div
          className="relative px-5 pt-5 pb-6"
          style={{
            background:
              'linear-gradient(180deg, #1E54A6 0%, #3E82DC 36%, #9AC5F4 68%, #EEF4FB 88%, #FFFFFF 100%)',
          }}
        >
          {/* Subtle glowing sun/ambient halo top-left */}
          <div
            className="absolute top-4 left-5 w-14 h-14 rounded-full blur-md opacity-70 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, #FFF3B0 0%, #FCD34D 45%, rgba(252,211,77,0) 75%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute top-6 left-7 w-7 h-7 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle at 35% 35%, #FFFBEB, #FBBF24)',
              boxShadow: '0 0 24px rgba(251, 191, 36, 0.7)',
            }}
            aria-hidden="true"
          />

          {/* Subtle dashed daylight arc across the hero (Reference 1 motif) */}
          <svg
            viewBox="0 0 340 120"
            className="absolute inset-x-0 top-9 w-full h-28 pointer-events-none opacity-65"
            aria-hidden="true"
          >
            <path
              d="M 28 112 Q 170 -6 312 112"
              fill="none"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            {/* Current time position orb along arc (~15:20 afternoon) */}
            <circle
              cx="216"
              cy="56"
              r="7.5"
              fill="rgba(255,255,255,0.38)"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="1.3"
            />
          </svg>

          {/* Top Metadata Row */}
          <div className="relative flex items-center justify-between gap-2 text-[12px] text-white/95">
            <span className="pl-11 flex items-center gap-1 font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.12)] min-w-0 truncate">
              <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
              <span className="truncate">
                {roleState.locationCity} · {roleState.locationName}
              </span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-medium text-white border border-white/25 shrink-0 whitespace-nowrap">
              {DEMO_NOTICE}
            </span>
          </div>

          {/* Focal Time + Activity Typography */}
          <div className="relative mt-8 flex items-end justify-between gap-3">
            <div>
              <p className="font-num text-[42px] font-light tracking-tight text-white leading-none drop-shadow-[0_2px_10px_rgba(14,32,68,0.18)]">
                {roleState.currentTimeLabel}
              </p>
              <p className="text-[12px] text-white/90 mt-1.5 font-medium">
                {roleState.dateLabel} · {roleState.coLocationLabel}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-white/85">{roleState.activityUntil}</p>
              <p className="text-[11px] text-white/85 mt-0.5">{roleState.interruptibleLabel}</p>
            </div>
          </div>

          {/* Current Activity & Narrative sitting seamlessly over the soft white mist transition */}
          <div className="relative mt-6 pt-4">
            <h2 className="text-[19px] font-semibold text-[#0E1015] tracking-tight leading-snug">
              {roleState.activityTitle}
            </h2>
            <p className="text-[13.5px] text-[#3E4552] leading-[1.7] mt-2">
              {roleState.stateNarrative}
            </p>
          </div>
        </div>

        {/* Bottom Translucent Glass Twin State Tiles (Reference 1 & 4 style: pure black numbers + luminous soft bars) */}
        <div className="bg-[#FFFFFF] px-4 pb-4 pt-1 space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setReflectionOpen((v) => !v)}
              className="text-left p-3.5 rounded-[20px] bg-[#F7F8FA] hover:bg-[#F1F3F7] transition-colors border border-[#ECEEF2]"
            >
              <div className="flex items-center justify-between text-[12px] text-[#525866]">
                <span>心境状态</span>
                <Sparkles className="w-3.5 h-3.5 text-[#0E1015]" strokeWidth={1.9} />
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-1.5">
                <span className="font-num text-[26px] font-semibold text-[#0E1015] leading-none">
                  {roleState.mood}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#DCFB8E] text-[#2E4B0A] whitespace-nowrap shrink-0">
                  舒展平稳
                </span>
              </div>
              <div className="mt-2.5 h-1.5 rounded-full bg-[#E5E8EF] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${roleState.mood}%`,
                    background: 'linear-gradient(90deg, #34D399 0%, #60A5FA 100%)',
                  }}
                />
              </div>
            </button>

            <button
              type="button"
              onClick={() => setReflectionOpen((v) => !v)}
              className="text-left p-3.5 rounded-[20px] bg-[#F7F8FA] hover:bg-[#F1F3F7] transition-colors border border-[#ECEEF2]"
            >
              <div className="flex items-center justify-between text-[12px] text-[#525866]">
                <span>亲密意愿</span>
                <Heart className="w-3.5 h-3.5 text-[#0E1015]" strokeWidth={1.9} />
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-1.5">
                <span className="font-num text-[26px] font-semibold text-[#0E1015] leading-none">
                  {roleState.intimacy}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#D6F8E5] text-[#0B7A4B] whitespace-nowrap shrink-0">
                  自然亲近
                </span>
              </div>
              <div className="mt-2.5 h-1.5 rounded-full bg-[#E5E8EF] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${roleState.intimacy}%`,
                    background: 'linear-gradient(90deg, #2563EB 0%, #818CF8 100%)',
                  }}
                />
              </div>
            </button>
          </div>

          {/* Expandable Subjective Reflection Accordion */}
          <button
            type="button"
            onClick={() => setReflectionOpen((v) => !v)}
            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F8FA] flex items-center justify-between text-[12px] text-[#525866]"
          >
            <span>近期主观感受摘记 · {roleState.recentReflection.updatedAt}</span>
            {reflectionOpen ? (
              <ChevronUp className="w-4 h-4 text-[#8C92A0]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#8C92A0]" />
            )}
          </button>

          {reflectionOpen && (
            <div className="px-3.5 pb-1 text-[13px] text-[#525866] leading-relaxed space-y-1 animate-view-in">
              <p className="text-[#0E1015]">{roleState.recentReflection.reason}</p>
              <p className="text-[11px] text-[#8C92A0]">{roleState.recentReflection.sourceLabel}</p>
            </div>
          )}
        </div>
      </section>

      {/* Today's Living Timeline (Visual Rhythm + Pure Black Focal Node) */}
      <section>
        <SectionHeading
          title="今日生活节奏"
          meta="本地推进 · 未来结果隐藏"
          action={
            <button
              type="button"
              onClick={onOpenSchedule}
              className="min-h-[32px] px-3 rounded-full bg-[#FFFFFF] text-[12px] font-medium text-[#0E1015] shadow-[0_2px_8px_rgba(15,23,42,0.05)] inline-flex items-center gap-0.5"
            >
              日程
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          }
        />

        <div className="card-soft rounded-[26px] p-4">
          <div className="relative pl-5 space-y-4 before:content-[''] before:absolute before:left-[6px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-gradient-to-b before:from-[#0E1015] before:via-[#CBD5E1] before:to-[#E5E7EB]">
            {todayEvents.map((ev) => {
              const isRunning = ev.status === 'running';
              const isPlanned = ev.status === 'planned';
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => openEventSheet(ev)}
                  className={`relative w-full text-left rounded-[18px] p-3 transition-all ${
                    isRunning
                      ? 'bg-[#0E1015] text-white shadow-[0_12px_24px_-10px_rgba(14,16,21,0.35)]'
                      : 'hover:bg-[#F7F8FA]'
                  }`}
                >
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-[20px] top-4 w-3 h-3 rounded-full border-2 ${
                      isRunning
                        ? 'bg-[#2563EB] border-white shadow-[0_0_0_3px_rgba(37,99,235,0.22)]'
                        : isPlanned
                          ? 'bg-white border-[#CBD5E1]'
                          : 'bg-[#0E1015] border-white'
                    }`}
                  />

                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className={`font-num text-[12px] font-medium ${
                        isRunning ? 'text-[#93C5FD]' : 'text-[#8C92A0]'
                      }`}
                    >
                      {ev.startTime} – {ev.endTime}
                    </span>
                    <span
                      className={`text-[11px] font-medium ${
                        isRunning
                          ? 'px-2 py-0.5 rounded-full bg-white/15 text-white'
                          : isPlanned
                            ? 'text-[#8C92A0]'
                            : 'text-[#525866]'
                      }`}
                    >
                      {isRunning ? '进行中' : isPlanned ? '计划中' : ev.outcomeLevel ?? '已结束'}
                    </span>
                  </div>

                  <p
                    className={`text-[15px] font-semibold mt-1 leading-snug ${
                      isRunning ? 'text-white' : isPlanned ? 'text-[#525866]' : 'text-[#0E1015]'
                    }`}
                  >
                    {ev.title}
                  </p>

                  <p
                    className={`text-[12px] mt-1 ${
                      isRunning ? 'text-[#CBD5E1]' : 'text-[#8C92A0]'
                    }`}
                  >
                    {ev.placeName} · {ev.sourceLabel}
                  </p>

                  {ev.outcomeRevealed && ev.outcomeSummary && (
                    <p
                      className={`text-[12.5px] mt-1.5 leading-relaxed line-clamp-2 ${
                        isRunning ? 'text-white/85' : 'text-[#525866]'
                      }`}
                    >
                      {ev.outcomeSummary}
                    </p>
                  )}

                  {!ev.outcomeRevealed && isPlanned && (
                    <p className="text-[11.5px] text-[#989FA9] mt-1">
                      结束后按时间线揭晓结果
                    </p>
                  )}

                  {ev.userNote && (
                    <p
                      className={`text-[12px] mt-1.5 font-medium ${
                        isRunning ? 'text-[#DCFB8E]' : 'text-[#2563EB]'
                      }`}
                    >
                      你的补充事实：{ev.userNote}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Joint Items Preview (Clean floating cards) */}
      <section>
        <SectionHeading
          title="想和你聊"
          meta="共同事项池 · 跨窗口同步"
          action={
            <button
              type="button"
              onClick={onOpenJointPool}
              className="min-h-[32px] px-3 rounded-full bg-[#FFFFFF] text-[12px] font-medium text-[#0E1015] shadow-[0_2px_8px_rgba(15,23,42,0.05)] inline-flex items-center gap-0.5"
            >
              全部
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          }
        />

        <div className="space-y-2.5">
          {activeJoints.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={onOpenJointPool}
              className="w-full text-left card-soft rounded-[22px] p-4 active:scale-[0.99] transition-transform"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[15px] font-semibold text-[#0E1015]">{item.title}</p>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium shrink-0 ${
                    item.tag === '商讨中'
                      ? 'bg-[#E8F0FE] text-[#2563EB]'
                      : 'bg-[#F2F3F6] text-[#0E1015]'
                  }`}
                >
                  {item.tag}
                </span>
              </div>
              <p className="text-[13px] text-[#525866] mt-1.5 leading-relaxed line-clamp-2">
                {item.summary}
              </p>
              {item.proposedTime && (
                <p className="text-[11px] text-[#8C92A0] mt-2 font-num">{item.proposedTime}</p>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Event Detail & Fact Correction Sheet */}
      <BottomSheet
        open={Boolean(activeEvent)}
        onClose={() => setActiveEvent(null)}
        title={activeEvent?.title ?? ''}
        subtitle={
          activeEvent
            ? `${activeEvent.startTime}–${activeEvent.endTime} · ${activeEvent.placeName} · ${activeEvent.sourceLabel}`
            : undefined
        }
        footer={
          <button
            type="button"
            onClick={handleSaveNote}
            className="w-full min-h-[46px] rounded-full bg-[#0E1015] text-white text-[14px] font-medium"
          >
            保存事实修正备注
          </button>
        }
      >
        {activeEvent && (
          <div className="space-y-4">
            <div className="bg-[#F2F3F6] rounded-[20px] p-4 space-y-2.5 text-[13px]">
              <div className="flex justify-between gap-4">
                <span className="text-[#8C92A0]">状态</span>
                <span className="text-[#0E1015] font-medium">
                  {activeEvent.status === 'running'
                    ? '进行中'
                    : activeEvent.status === 'completed'
                      ? '已结束'
                      : '计划中'}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#8C92A0]">参与者</span>
                <span className="text-[#0E1015]">{activeEvent.participants.join('、')}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#8C92A0]">事件分类</span>
                <span className="text-[#0E1015]">{activeEvent.category}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#8C92A0]">结果可见性</span>
                <span className="text-[#525866]">
                  {activeEvent.outcomeRevealed
                    ? `已揭晓${activeEvent.outcomeLevel ? `（${activeEvent.outcomeLevel}）` : ''}`
                    : '未揭晓（结束后对主模型可见）'}
                </span>
              </div>
            </div>

            <div>
              <p className="text-[12px] text-[#8C92A0] mb-1">安排说明</p>
              <p className="text-[14px] text-[#353D47] leading-relaxed">{activeEvent.description}</p>
            </div>

            {activeEvent.outcomeRevealed && activeEvent.outcomeSummary && (
              <div className="p-4 bg-[#F7F8FA] rounded-[18px] border border-[#ECEEF2]">
                <p className="text-[12px] text-[#8C92A0] mb-1">已揭晓经历记录</p>
                <p className="text-[13.5px] text-[#0E1015] leading-relaxed">
                  {activeEvent.outcomeSummary}
                </p>
              </div>
            )}

            <div>
              <label className="block text-[12px] text-[#8C92A0] mb-1.5" htmlFor="event-fact-note">
                修正模拟事实（可选，本地写入不调用模型）
              </label>
              <textarea
                id="event-fact-note"
                rows={2}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="例如：实际提前半小时结束 / 已改为线上沟通…"
                className="w-full p-3.5 bg-[#F2F3F6] rounded-[18px] text-[13px] text-[#0E1015] placeholder:text-[#8C92A0] focus:outline-none focus:ring-2 focus:ring-[#0E1015]/15"
              />
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
