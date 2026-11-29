import React, { useState } from 'react';
import { ChevronRight, MapPin, Navigation } from 'lucide-react';
import { LifeEvent, ScheduleDay, SimulatedRouteInfo } from '../../types/life';
import { DEMO_NOTICE } from '../../data/demoData';
import { BottomSheet, EmptyState, ErrorNotice, SectionHeading } from '../ui/Primitives';

interface ScheduleTabProps {
  days: ScheduleDay[];
  events: LifeEvent[];
  routes: Record<string, SimulatedRouteInfo>;
  onOpenSettings: () => void;
  onSaveEventNote: (eventId: string, note: string) => void;
}

export function ScheduleTab({
  days,
  events,
  routes,
  onOpenSettings,
  onSaveEventNote,
}: ScheduleTabProps) {
  const [selectedDay, setSelectedDay] = useState<string>('2026-11-28');
  const [mapSheetOpen, setMapSheetOpen] = useState(false);
  const [activeEvent, setActiveEvent] = useState<LifeEvent | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  const dayObj = days.find((d) => d.dayKey === selectedDay) ?? days[2];
  const dayEvents = events.filter((e) => e.dayKey === selectedDay);
  const routeInfo = routes[selectedDay];

  const openEventSheet = (ev: LifeEvent) => {
    setActiveEvent(ev);
    setNoteDraft(ev.userNote ?? '');
  };

  return (
    <div className="px-4 pt-3 pb-28 space-y-6 animate-view-in">
      {/* Crisp White Floating Calendar Capsule */}
      <section className="card-soft rounded-[26px] p-4">
        <div className="flex items-baseline justify-between gap-2 mb-3.5 px-1">
          <div className="min-w-0">
            <p className="text-[11px] text-[#8C92A0]">2026年 {dayObj.monthLabel}</p>
            <h2 className="text-[20px] font-bold text-[#0E1015] tracking-tight mt-0.5 truncate">
              {dayObj.isToday ? '今天 · 周六' : `${dayObj.monthLabel}${dayObj.dayNumber}日 · 周${dayObj.weekday}`}
            </h2>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#F2F3F6] text-[11px] text-[#525866] shrink-0 whitespace-nowrap">
            {DEMO_NOTICE}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {days.map((d) => {
            const active = d.dayKey === selectedDay;
            return (
              <button
                key={d.dayKey}
                type="button"
                onClick={() => setSelectedDay(d.dayKey)}
                className={`min-h-[58px] rounded-[18px] flex flex-col items-center justify-center gap-1 transition-all ${
                  active
                    ? 'bg-[#0E1015] text-[#FFFFFF] shadow-[0_8px_18px_-6px_rgba(14,16,21,0.35)]'
                    : 'bg-transparent text-[#525866] hover:bg-[#F2F3F6]'
                }`}
              >
                <span className={`text-[11px] ${active ? 'text-[#9CA3AF]' : 'text-[#8C92A0]'}`}>
                  {d.weekday}
                </span>
                <span className="font-num text-[15px] font-semibold leading-none">
                  {d.dayNumber}
                </span>
                {d.isToday && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-[#3B82F6]' : 'bg-[#0E1015]'}`}
                    aria-label="今天"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Reference-3 Inspired Deep Black Dot-Matrix Route Anchor Card */}
      <section>
        <SectionHeading
          title="模拟行程与路线"
          meta={routeInfo?.status === 'cached' ? '高德缓存 POI' : '降级状态'}
        />

        {routeInfo ? (
          routeInfo.status === 'unconfigured_fallback' ? (
            <ErrorNotice
              title="高德异地路线未校验（模拟估计）"
              description={routeInfo.fallbackReason ?? ''}
              actionLabel="前往连接设置"
              onAction={onOpenSettings}
            />
          ) : (
            <button
              type="button"
              onClick={() => setMapSheetOpen(true)}
              className="w-full text-left space-y-2.5 active:scale-[0.99] transition-transform"
            >
              {/* Deep Black Luminous Arc Card (Reference 3 style) */}
              <div className="card-dark-anchor rounded-[26px] p-5 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-dot-matrix-dark opacity-70 pointer-events-none" />
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full blur-2xl opacity-45 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle, #38BDF8 0%, #2563EB 50%, transparent 75%)',
                  }}
                />

                <div className="relative flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#94A3B8]">出发地</p>
                    <p className="text-[15px] sm:text-[16px] font-semibold text-white truncate mt-0.5">
                      {routeInfo.fromName}
                    </p>
                  </div>
                  <div className="text-right min-w-0">
                    <p className="text-[11px] text-[#94A3B8]">目的地</p>
                    <p className="text-[15px] sm:text-[16px] font-semibold text-white truncate mt-0.5">
                      {routeInfo.toName}
                    </p>
                  </div>
                </div>

                {/* Glowing curved trajectory */}
                <div className="relative my-4 h-10 flex items-center">
                  <svg viewBox="0 0 320 44" className="w-full h-11 overflow-visible" aria-hidden="true">
                    <defs>
                      <linearGradient id="routeArcGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                        <stop offset="52%" stopColor="#38BDF8" stopOpacity="1" />
                        <stop offset="100%" stopColor="#475569" stopOpacity="0.4" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 8 34 Q 160 2 312 34"
                      fill="none"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 8 34 Q 160 2 184 18"
                      fill="none"
                      stroke="url(#routeArcGlow)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="184" cy="18" r="11" fill="rgba(56,189,248,0.22)" />
                    <circle cx="184" cy="18" r="4.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
                  </svg>
                </div>

                <div className="relative flex items-center justify-between text-[12px] text-[#CBD5E1]">
                  <span>{routeInfo.mode}</span>
                  <span className="font-num font-medium text-[#7DD3FC]">
                    {routeInfo.durationText} · {routeInfo.distanceText}
                  </span>
                </div>
              </div>

              {/* Paired White Frosted Metadata Strip below Dark Card */}
              <div className="card-soft rounded-[20px] px-4 py-3 flex items-center justify-between gap-2 bg-dot-matrix-light">
                <div className="min-w-0">
                  <p className="text-[12px] font-medium text-[#0E1015] truncate">
                    {routeInfo.coordinateNote}
                  </p>
                  <p className="text-[11px] text-[#8C92A0] mt-0.5">{routeInfo.cachedAt}</p>
                </div>
                <span className="text-[12px] font-medium text-[#2563EB] flex items-center gap-0.5 shrink-0">
                  路线详情
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          )
        ) : (
          <div className="card-soft rounded-[22px] px-4 py-4 flex items-center justify-between text-[13px] text-[#525866]">
            <span className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#F2F3F6] flex items-center justify-center text-[#0E1015]">
                <MapPin className="w-4 h-4" strokeWidth={2} />
              </span>
              当日暂无跨区通勤路线记录
            </span>
            <span className="text-[11px] text-[#8C92A0]">上海</span>
          </div>
        )}
      </section>

      {/* Rhythmic Daily Events */}
      <section>
        <SectionHeading title="当日时间轴" meta={dayObj.summaryHint} />

        {dayEvents.length === 0 ? (
          <EmptyState
            variant="calendar"
            title="当日尚未排入固定日程"
            description="快速模型将在每日定时模拟或周计划窗口按习惯自然安排，打开页面不会触发模型调用。"
          />
        ) : (
          <div className="space-y-2.5">
            {dayEvents.map((ev) => {
              const isRunning = ev.status === 'running';
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => openEventSheet(ev)}
                  className="w-full text-left card-soft rounded-[22px] p-4 flex items-start gap-3.5 active:scale-[0.99] transition-transform"
                >
                  <div className="w-[50px] shrink-0 pt-0.5">
                    <div className="font-num text-[14px] font-semibold text-[#0E1015] leading-tight">
                      {ev.startTime}
                    </div>
                    <div className="font-num text-[11px] text-[#8C92A0] mt-0.5">{ev.endTime}</div>
                  </div>

                  <div className="flex-1 min-w-0">
                    {ev.isMultiDaySpan && ev.spanLabel && (
                      <span className="inline-block mb-1.5 px-2.5 py-0.5 rounded-full bg-[#E8F0FE] text-[#2563EB] text-[11px] font-medium">
                        {ev.spanLabel}
                      </span>
                    )}
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-[15px] font-semibold text-[#0E1015] leading-snug">
                        {ev.title}
                      </p>
                      {isRunning && (
                        <span className="px-2 py-0.5 rounded-full bg-[#0E1015] text-white text-[10px] font-medium shrink-0">
                          进行中
                        </span>
                      )}
                    </div>
                    <p className="text-[12px] text-[#8C92A0] mt-1">
                      {ev.placeName} · {ev.sourceLabel} · {ev.participants.join('、')}
                    </p>
                    {ev.outcomeRevealed && ev.outcomeSummary ? (
                      <p className="text-[13px] text-[#525866] mt-1.5 leading-relaxed">
                        {ev.outcomeSummary}
                      </p>
                    ) : (
                      <p className="text-[12px] text-[#989FA9] mt-1">
                        {isRunning ? '正在进行中' : '未揭晓结果 · 按固定日程推进'}
                      </p>
                    )}
                    {ev.userNote && (
                      <p className="text-[12px] text-[#2563EB] font-medium mt-1.5">
                        已修正备注：{ev.userNote}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Map Detail Sheet */}
      <BottomSheet
        open={mapSheetOpen && Boolean(routeInfo)}
        onClose={() => setMapSheetOpen(false)}
        title="模拟路线与地点详情"
        subtitle="基于高德 POI 缓存，不采集用户真实定位"
      >
        {routeInfo && (
          <div className="space-y-4 text-[13px]">
            <div className="bg-[#F2F3F6] rounded-[20px] p-4 space-y-2.5">
              <div className="flex justify-between gap-3">
                <span className="text-[#8C92A0]">起点</span>
                <span className="text-[#0E1015] font-medium">{routeInfo.fromName}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#8C92A0]">终点</span>
                <span className="text-[#0E1015] font-medium">{routeInfo.toName}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#8C92A0]">预计耗时 / 距离</span>
                <span className="text-[#0E1015] font-num font-medium">
                  {routeInfo.durationText} / {routeInfo.distanceText}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#8C92A0]">坐标系与缓存</span>
                <span className="text-[#525866]">{routeInfo.coordinateNote}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-[12px] text-[#8C92A0] leading-relaxed">
              <Navigation className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
              <p>
                正式 Android 版本接入高德官方 Web API / MCP 路线服务并做本地缓存；查看本页面不产生新的地图请求。
              </p>
            </div>
          </div>
        )}
      </BottomSheet>

      {/* Event Detail Sheet */}
      <BottomSheet
        open={Boolean(activeEvent)}
        onClose={() => setActiveEvent(null)}
        title={activeEvent?.title ?? ''}
        subtitle={
          activeEvent
            ? `${activeEvent.dayKey} · ${activeEvent.startTime}–${activeEvent.endTime} · ${activeEvent.sourceLabel}`
            : undefined
        }
        footer={
          <button
            type="button"
            onClick={() => {
              if (!activeEvent) return;
              onSaveEventNote(activeEvent.id, noteDraft.trim());
              setActiveEvent({ ...activeEvent, userNote: noteDraft.trim() });
            }}
            className="w-full min-h-[46px] rounded-full bg-[#0E1015] text-white text-[14px] font-medium"
          >
            保存事实修正
          </button>
        }
      >
        {activeEvent && (
          <div className="space-y-4">
            <p className="text-[14px] text-[#353D47] leading-relaxed">{activeEvent.description}</p>
            <div className="bg-[#F2F3F6] rounded-[20px] p-4 space-y-2.5 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#8C92A0]">地点</span>
                <span className="text-[#0E1015] font-medium">
                  {activeEvent.placeCity} · {activeEvent.placeName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C92A0]">参与人</span>
                <span className="text-[#0E1015]">{activeEvent.participants.join('、')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C92A0]">结果状态</span>
                <span className="text-[#525866]">
                  {activeEvent.outcomeRevealed ? '已揭晓' : '结束后按时间线揭晓'}
                </span>
              </div>
            </div>
            <div>
              <label className="block text-[12px] text-[#8C92A0] mb-1.5" htmlFor="sched-note">
                补充或修正模拟事实
              </label>
              <textarea
                id="sched-note"
                rows={2}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="输入修正备注（仅本地记录）…"
                className="w-full p-3.5 bg-[#F2F3F6] rounded-[18px] text-[13px] text-[#0E1015] focus:outline-none focus:ring-2 focus:ring-[#0E1015]/15"
              />
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
