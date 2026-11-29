import React, { useState } from 'react';
import { Check, ChevronRight, Copy, ShieldCheck } from 'lucide-react';
import { LifeSettingsState } from '../../types/life';
import { M4_DIAGNOSTICS_REPORT } from '../../data/demoData';
import { SectionHeading, SkeletonRows, SubPageHeader } from '../ui/Primitives';

interface SettingsViewProps {
  settings: LifeSettingsState;
  onToggleSetting: (
    key:
      | 'silentLifeEnabled'
      | 'jointBackgroundEnabled'
      | 'chatManualReflectEnabled'
      | 'foregroundReadOnlyToolEnabled'
      | 'autoAlbumEnabled',
  ) => void;
  onOpenDiagnostics: () => void;
  onBack: () => void;
}

function ToggleRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="px-4 py-3.5 flex items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="text-[14px] font-semibold text-[#0E1015]">{title}</p>
        <p className="text-[12px] text-[#8C92A0] mt-0.5 leading-relaxed">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={onChange}
        className="min-h-[40px] flex items-center justify-center shrink-0 -my-1.5"
      >
        <span
          className={`relative w-12 h-7 rounded-full transition-colors flex items-center ${
            checked ? 'bg-[#0E1015]' : 'bg-[#DDE1E8]'
          }`}
        >
          <span
            className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
              checked ? 'translate-x-[24px]' : 'translate-x-[4px]'
            }`}
          />
        </span>
      </button>
    </div>
  );
}

export function SettingsView({
  settings,
  onToggleSetting,
  onOpenDiagnostics,
  onBack,
}: SettingsViewProps) {
  return (
    <div className="min-h-full bg-[#F2F3F6] animate-slide-in">
      <SubPageHeader title="设置" subtitle="连接 · 运行 · 模拟规则 · 高级" onBack={onBack} />

      <div className="px-4 py-4 pb-12 space-y-6">
        {/* Group 1: 连接 */}
        <section>
          <SectionHeading title="连接与外部服务" meta="密钥仅本地加密存储" />
          <div className="card-soft rounded-[24px] divide-y divide-[#F0F1F5] text-[13px]">
            <div className="px-4 py-3.5 flex items-center justify-between gap-2">
              <div>
                <p className="text-[14px] font-semibold text-[#0E1015]">主模型 / 快速模型</p>
                <p className="text-[12px] text-[#8C92A0] mt-0.5">主：GLM-5.3 · 快：独立配置</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#D6F8E5] text-[#0B7A4B] text-[11px] font-semibold">
                已配置
              </span>
            </div>
            <div className="px-4 py-3.5 flex items-center justify-between gap-2">
              <div>
                <p className="text-[14px] font-semibold text-[#0E1015]">高德地图（P0 必需）</p>
                <p className="text-[12px] text-[#8C92A0] mt-0.5">Web API / MCP · 异地路线待校验 Key</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFE2DD] text-[#D9483B] text-[11px] font-semibold">
                部分降级
              </span>
            </div>
            <div className="px-4 py-3.5 flex items-center justify-between gap-2">
              <div>
                <p className="text-[14px] font-semibold text-[#0E1015]">网页/图片搜索与生图</p>
                <p className="text-[12px] text-[#8C92A0] mt-0.5">
                  搜索 {settings.dailySearchBudgetUsed}/{settings.dailySearchBudgetLimit} 次/日 · 生图{' '}
                  {settings.weeklyGenBudgetUsed}/{settings.weeklyGenBudgetLimit} 张/周
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F2F3F6] text-[#525866] text-[11px] font-medium">
                按预算受控
              </span>
            </div>
          </div>
        </section>

        {/* Group 2: 运行 */}
        <section>
          <SectionHeading title="运行与授权边界" />
          <div className="card-soft rounded-[24px] divide-y divide-[#F0F1F5]">
            <ToggleRow
              title="静默虚拟生活总开关"
              description="开启后按日/周调度后台推进；关闭时聊天页顶部状态条自动隐藏。"
              checked={settings.silentLifeEnabled}
              onChange={() => onToggleSetting('silentLifeEnabled')}
            />
            <ToggleRow
              title="共同生活背景模拟"
              description="按已认可的固定习惯推进晨间/晚间背景，绝不替代现实同意。"
              checked={settings.jointBackgroundEnabled}
              onChange={() => onToggleSetting('jointBackgroundEnabled')}
            />
            <ToggleRow
              title="手动对话片段评价"
              description="仅对用户显式选定的消息发起后台评价，不自动扫描普通聊天。"
              checked={settings.chatManualReflectEnabled}
              onChange={() => onToggleSetting('chatManualReflectEnabled')}
            />
            <ToggleRow
              title="自动留影候选机制"
              description="事件结束后按类别概率与预算触发，未来日程绝不提前出图。"
              checked={settings.autoAlbumEnabled}
              onChange={() => onToggleSetting('autoAlbumEnabled')}
            />
          </div>
        </section>

        {/* Group 3: 模拟规则 */}
        <section>
          <SectionHeading title="模拟规则摘要" meta="配置版本化" />
          <div className="card-soft rounded-[24px] divide-y divide-[#F0F1F5] text-[13px]">
            <div className="px-4 py-3.5 flex justify-between gap-4">
              <span className="text-[#525866]">每日模拟时间</span>
              <span className="font-num font-semibold text-[#0E1015]">
                每日 {settings.dailySimTime}
              </span>
            </div>
            <div className="px-4 py-3.5 flex justify-between gap-4">
              <span className="text-[#525866]">固定事件骰子分布</span>
              <span className="font-num font-semibold text-[#0E1015]">3 / 12 / 25 / 55 / 5%</span>
            </div>
            <div className="px-4 py-3.5 flex justify-between gap-4">
              <span className="text-[#525866]">评价合并阈值</span>
              <span className="font-num font-semibold text-[#0E1015]">3 事件 · 45 分钟</span>
            </div>
            <div className="px-4 py-3.5 flex justify-between gap-4">
              <span className="text-[#525866]">共同事项扫描批次</span>
              <span className="font-num font-semibold text-[#0E1015]">20 条新增或 2 小时</span>
            </div>
          </div>
        </section>

        {/* Group 4: 高级与隔离诊断入口 */}
        <section>
          <SectionHeading title="高级与开发者诊断" />
          <div className="card-soft rounded-[24px] divide-y divide-[#F0F1F5]">
            <ToggleRow
              title="前台只读生活查询工具"
              description="默认关闭；开启后仅授权前台按需只读查询，不新增写入工具。"
              checked={settings.foregroundReadOnlyToolEnabled}
              onChange={() => onToggleSetting('foregroundReadOnlyToolEnabled')}
            />
            <button
              type="button"
              onClick={onOpenDiagnostics}
              className="w-full min-h-[60px] px-4 py-3.5 text-left flex items-center justify-between hover:bg-[#F7F8FA] rounded-b-[24px]"
            >
              <div className="flex items-center gap-3">
                <span className="h-9 w-9 rounded-full bg-[#EEF4FF] flex items-center justify-center text-[#2563EB]">
                  <ShieldCheck className="w-[18px] h-[18px]" strokeWidth={2} />
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-[#0E1015]">开发者诊断中心</p>
                  <p className="text-[12px] text-[#8C92A0] mt-0.5">
                    一键只读自检、数据库版本 7 核验与脱敏报告复制
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#B0B6C2]" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

interface DiagnosticsViewProps {
  onBack: () => void;
  onNotify: (msg: string) => void;
}

export function DiagnosticsView({ onBack, onNotify }: DiagnosticsViewProps) {
  const [checking, setChecking] = useState(false);
  const [hasChecked, setHasChecked] = useState(true);
  const [copied, setCopied] = useState(false);

  const runReadOnlyCheck = () => {
    setChecking(true);
    window.setTimeout(() => {
      setChecking(false);
      setHasChecked(true);
      onNotify('只读自检完成（未调用模型、未消耗 Token）');
    }, 520);
  };

  const copyReport = async () => {
    try {
      await navigator.clipboard.writeText(M4_DIAGNOSTICS_REPORT);
      setCopied(true);
      onNotify('已复制脱敏诊断报告');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('当前环境限制剪贴板，请手动全选下方报告文本');
    }
  };

  return (
    <div className="min-h-full bg-[#F2F3F6] animate-slide-in">
      <SubPageHeader
        title="开发者诊断中心"
        subtitle="与日常界面隔离 · 仅只读核验"
        onBack={onBack}
      />

      <div className="px-4 py-4 pb-12 space-y-5">
        {/* Reference-5 Inspired Clean Security/Verification Card with Subtle Dot Matrix */}
        <section className="card-soft rounded-[28px] p-5 space-y-4 relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-20 bg-dot-matrix-light opacity-70 pointer-events-none" />

          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-11 w-11 rounded-2xl bg-[#EEF4FF] border border-white shadow-[0_6px_16px_rgba(37,99,235,0.16)] flex items-center justify-center text-[#2563EB]">
                <ShieldCheck className="w-5 h-5" strokeWidth={2} />
              </span>
              <div>
                <h2 className="text-[15.5px] font-bold text-[#0E1015]">运行基线只读核验</h2>
                <p className="font-mono-num text-[11.5px] text-[#2563EB] font-medium mt-0.5">
                  versionCode 10005 · DB v7
                </p>
              </div>
            </div>
          </div>

          <div className="relative bg-[#F7F8FA] rounded-[20px] p-4 space-y-2.5 text-[13px]">
            <div className="flex justify-between gap-2">
              <span className="text-[#8C92A0]">应用包名</span>
              <span className="font-mono-num font-medium text-[#0E1015]">cn.linchuan.android</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#8C92A0]">原聊天记录与生活数据</span>
              <span className="text-[#0B7A4B] font-semibold">保留可读</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#8C92A0]">首次完整生活模拟</span>
              <span className="text-[#D9483B] font-medium">尚未真机验收</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#8C92A0]">资产数据来源</span>
              <span className="text-[#525866]">历史快照（非模型初始化）</span>
            </div>
          </div>

          <div className="relative grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={runReadOnlyCheck}
              disabled={checking}
              className="min-h-[46px] px-3 rounded-full bg-[#0E1015] text-white text-[13px] font-semibold shadow-[0_8px_20px_-6px_rgba(14,16,21,0.3)] disabled:opacity-50 active:scale-[0.98] transition-transform"
            >
              {checking ? '只读自检中…' : '一键只读自检'}
            </button>
            <button
              type="button"
              onClick={copyReport}
              className="min-h-[46px] px-3 rounded-full bg-[#EEF4FF] text-[#2563EB] text-[13px] font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? '已复制报告' : '复制诊断报告'}</span>
            </button>
          </div>

          <p className="relative text-[11px] text-[#8C92A0] leading-relaxed">
            费用与安全边界：只读自检与复制操作不调用外部模型、不消耗 Token、不触发初始化或恢复任务、不修改任何业务数据。
          </p>
        </section>

        <section>
          <SectionHeading title="脱敏诊断报告预览" meta="可直接粘贴回传验收" />
          {checking ? (
            <SkeletonRows count={2} />
          ) : (
            hasChecked && (
              <pre className="p-4 card-soft rounded-[22px] text-[12px] font-mono-num text-[#272D38] whitespace-pre-wrap leading-relaxed select-all overflow-x-auto">
                {M4_DIAGNOSTICS_REPORT}
              </pre>
            )
          )}
        </section>
      </div>
    </div>
  );
}
