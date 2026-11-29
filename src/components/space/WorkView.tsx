import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FollowupOffer, LifeEvent, WorkProject } from '../../types/life';
import { DEMO_NOTICE } from '../../data/demoData';
import { SectionHeading, SubPageHeader } from '../ui/Primitives';

interface WorkViewProps {
  projects: WorkProject[];
  offers: FollowupOffer[];
  workEvents: LifeEvent[];
  onBack: () => void;
}

function ProgressRing({ percent, accentColor }: { percent: number; accentColor: string }) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 48 48" className="w-12 h-12 -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r={radius} fill="none" stroke="#ECEEF2" strokeWidth="4" />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={accentColor}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute font-num text-[11px] font-bold text-[#0E1015]">{percent}%</span>
    </div>
  );
}

export function WorkView({ projects, offers, workEvents, onBack }: WorkViewProps) {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    projects[0]?.id ?? null,
  );

  return (
    <div className="min-h-full bg-[#F2F3F6] animate-slide-in">
      <SubPageHeader
        title="工作与职业项目"
        subtitle={`量化对冲基金合伙人 · ${DEMO_NOTICE}`}
        onBack={onBack}
      />

      <div className="px-4 py-4 space-y-6 pb-12">
        {/* Monochrome High-Contrast Active Projects (Reference 4 Black/White/Silver + Micro Status Color) */}
        <section>
          <SectionHeading
            title="活跃项目推进"
            meta={`当前 ${projects.length} 项 · 阶段门槛约束`}
          />

          <div className="space-y-3">
            {projects.map((proj) => {
              const isOpen = expandedProjectId === proj.id;
              const currentStageName = proj.stages[proj.currentStageIndex];
              const isRiskGate = proj.gateStatus === '待风控验证门槛';
              const ringColor = isRiskGate ? '#F97316' : '#0E1015';

              return (
                <div key={proj.id} className="card-soft rounded-[24px] p-4">
                  <button
                    type="button"
                    onClick={() => setExpandedProjectId(isOpen ? null : proj.id)}
                    className="w-full text-left"
                  >
                    <div className="flex items-center gap-3.5">
                      <ProgressRing percent={proj.stageProgress} accentColor={ringColor} />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-[#8C92A0]">
                            {proj.trackType}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold shrink-0 ${
                              isRiskGate
                                ? 'bg-[#FFE2DD] text-[#D9483B]'
                                : 'bg-[#D6F8E5] text-[#0B7A4B]'
                            }`}
                          >
                            {proj.gateStatus}
                          </span>
                        </div>
                        <p className="text-[15.5px] font-semibold text-[#0E1015] leading-snug mt-1">
                          {proj.name}
                        </p>
                        <p className="text-[12px] text-[#525866] mt-0.5 flex items-center justify-between">
                          <span>
                            当前阶段：<strong className="text-[#0E1015]">{currentStageName}</strong>
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-[#8C92A0]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#8C92A0]" />
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Minimal Monochrome Stage Step Bar */}
                    <div className="mt-4 flex items-center gap-1.5">
                      {proj.stages.map((stage, idx) => {
                        const completed = idx < proj.currentStageIndex;
                        const current = idx === proj.currentStageIndex;
                        return (
                          <div
                            key={stage}
                            title={stage}
                            className={`h-1.5 flex-1 rounded-full ${
                              completed
                                ? 'bg-[#0E1015]'
                                : current
                                  ? isRiskGate
                                    ? 'bg-[#F97316]'
                                    : 'bg-[#2563EB]'
                                  : 'bg-[#E5E7EB]'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="mt-4 pt-3.5 border-t border-[#F0F1F5] space-y-3 text-[13px] animate-view-in">
                      <p className="text-[#353D47] leading-relaxed">{proj.recentSummary}</p>

                      <div className="bg-[#F7F8FA] rounded-[16px] p-3.5">
                        <p className="text-[12px] font-semibold text-[#0E1015]">
                          阶段门槛说明
                        </p>
                        <p className="text-[12px] text-[#525866] mt-1 leading-relaxed">
                          {proj.gateNote}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-x-2 gap-y-1 text-[11px]">
                        {proj.stages.map((st, idx) => (
                          <span
                            key={st}
                            className={
                              idx === proj.currentStageIndex
                                ? 'text-[#0E1015] font-semibold'
                                : idx < proj.currentStageIndex
                                  ? 'text-[#525866]'
                                  : 'text-[#A1A7B3]'
                            }
                          >
                            {st}
                            {idx < proj.stages.length - 1 ? ' →' : ''}
                          </span>
                        ))}
                      </div>

                      <p className="text-[11px] text-[#8C92A0]">最近更新：{proj.lastUpdated}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Pending External Offers (Read-only) */}
        <section>
          <SectionHeading
            title="待决定邀约与外部机会"
            meta="由角色在下个自由窗口自主判断"
          />

          <div className="space-y-2.5">
            {offers.map((offer) => (
              <div key={offer.id} className="card-soft rounded-[22px] p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[15px] font-semibold text-[#0E1015]">{offer.initiatorName}</p>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium shrink-0 ${
                      offer.status === '待主模型决定'
                        ? 'bg-[#E8F0FE] text-[#2563EB]'
                        : 'bg-[#F2F3F6] text-[#525866]'
                    }`}
                  >
                    {offer.status}
                  </span>
                </div>
                <p className="text-[12px] text-[#8C92A0]">
                  {offer.kindLabel} · 源自「{offer.sourceEventTitle}」
                </p>
                <p className="text-[13px] text-[#353D47] leading-relaxed">{offer.summary}</p>
                <p className="text-[11px] text-[#8C92A0] font-num">
                  拟定时间：{offer.proposedTimeRange} · 有效至 {offer.expiresAt}
                </p>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#8C92A0] mt-2 px-1">
            外部机会不会自动写入日程，也无需用户审批；涉及共同安排将发起共同事项与你商量。
          </p>
        </section>

        {/* Recent Work Events */}
        <section>
          <SectionHeading title="近期工作纪要" meta="不含虚拟盈利保证" />
          <div className="card-soft rounded-[24px] p-2 space-y-1">
            {workEvents.map((ev) => (
              <div key={ev.id} className="px-3.5 py-3 rounded-[16px]">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[14px] font-semibold text-[#0E1015]">{ev.title}</p>
                  <span className="font-num text-[11px] text-[#8C92A0] shrink-0">
                    {ev.dayKey.slice(5)} · {ev.startTime}
                  </span>
                </div>
                <p className="text-[12px] text-[#8C92A0] mt-0.5">
                  {ev.placeName} · {ev.status === 'completed' ? '已完成' : ev.status === 'running' ? '进行中' : '计划中'}
                </p>
                {ev.outcomeRevealed && ev.outcomeSummary && (
                  <p className="text-[13px] text-[#525866] mt-1.5 leading-relaxed">
                    {ev.outcomeSummary}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
