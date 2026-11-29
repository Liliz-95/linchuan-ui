import React, { useState } from 'react';
import {
  ArrowUp,
  BookmarkCheck,
  ChevronRight,
  MapPin,
  Menu,
  Settings,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { ChatMessage, RoleState } from '../../types/life';
import { DEMO_NOTICE } from '../../data/demoData';
import { BottomSheet } from '../ui/Primitives';

interface ChatViewProps {
  roleState: RoleState;
  messages: ChatMessage[];
  silentLifeEnabled: boolean;
  chatManualReflectEnabled: boolean;
  onEnterPhone: () => void;
  onOpenSettings: () => void;
  onOpenDiagnostics: () => void;
  onSendMessage: (content: string) => void;
  onEvaluateRange: (messageIds: string[], mode: 'immediate' | 'queued') => void;
}

export function ChatView({
  roleState,
  messages,
  silentLifeEnabled,
  chatManualReflectEnabled,
  onEnterPhone,
  onOpenSettings,
  onOpenDiagnostics,
  onSendMessage,
  onEvaluateRange,
}: ChatViewProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [locationSheetOpen, setLocationSheetOpen] = useState(false);
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [reflectSheetOpen, setReflectSheetOpen] = useState(false);
  const [reflectMode, setReflectMode] = useState<'immediate' | 'queued'>('immediate');

  React.useEffect(() => {
    if (!chatManualReflectEnabled && selectMode) {
      setSelectMode(false);
      setSelectedIds([]);
      setReflectSheetOpen(false);
    }
  }, [chatManualReflectEnabled, selectMode]);

  React.useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setDraft('');
  };

  const toggleSelectMessage = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const startEvaluationFromMessage = (id: string) => {
    if (!chatManualReflectEnabled) return;
    setSelectMode(true);
    setSelectedIds([id]);
  };

  const confirmReflect = () => {
    if (selectedIds.length === 0) return;
    onEvaluateRange(selectedIds, reflectMode);
    setReflectSheetOpen(false);
    setSelectMode(false);
    setSelectedIds([]);
  };

  const selectedMessages = messages.filter((m) => selectedIds.includes(m.id));

  return (
    <div className="flex flex-col h-full bg-[#F2F3F6] relative overflow-hidden">
      {/* Crisp Light Top App Bar + Zero-Invasion Frosted Status Capsule */}
      <header className="shrink-0 bg-[#F2F3F6]/90 backdrop-blur-xl px-4 pt-3 pb-2.5 z-10">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="打开侧边栏"
            className="h-10 w-10 rounded-full bg-[#FFFFFF] flex items-center justify-center text-[#0E1015] shadow-[0_4px_14px_rgba(15,23,42,0.06)] active:scale-95 transition-transform"
          >
            <Menu className="w-[18px] h-[18px]" strokeWidth={1.9} />
          </button>

          <button
            type="button"
            onClick={onEnterPhone}
            className="flex-1 min-w-0 flex flex-col items-center justify-center px-2 min-h-[40px]"
          >
            <span className="text-[16px] font-semibold text-[#0E1015] tracking-tight truncate">
              {roleState.roleName}
            </span>
            <span className="text-[11px] text-[#8C92A0] truncate">
              日常对话 · GLM-5.3
            </span>
          </button>

          <button
            type="button"
            onClick={onEnterPhone}
            aria-label="进入虚拟小手机"
            className="h-10 w-10 rounded-full bg-[#0E1015] flex items-center justify-center text-[#FFFFFF] shadow-[0_6px_16px_rgba(14,16,21,0.18)] active:scale-95 transition-transform"
          >
            <Smartphone className="w-[17px] h-[17px]" strokeWidth={1.9} />
          </button>
        </div>

        {/* Independent Zero-Invasion Top Status Strip (M5 Compose Slot) */}
        {silentLifeEnabled && (
          <div className="mt-2.5 card-glass rounded-full p-1 pl-3.5 flex items-center gap-1.5">
            <button
              type="button"
              onClick={onEnterPhone}
              className="flex-1 min-w-0 min-h-[38px] flex items-center justify-between gap-2 text-left"
            >
              <div className="min-w-0 flex items-center gap-2 text-[12px] truncate">
                <span className="font-semibold text-[#0E1015] shrink-0">
                  {roleState.locationName}
                </span>
                <span className="text-[#B8BEC9]" aria-hidden="true">·</span>
                <span className="text-[#525866] truncate">{roleState.activityTitle}</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#0E1015] text-white text-[11px] font-medium flex items-center gap-0.5 shrink-0 whitespace-nowrap">
                生活
                <ChevronRight className="w-3 h-3" strokeWidth={2.2} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLocationSheetOpen(true)}
              aria-label="查看模拟位置详情"
              className="h-[34px] w-[34px] rounded-full bg-[#F2F3F6] flex items-center justify-center text-[#525866] hover:text-[#2563EB] shrink-0"
            >
              <MapPin className="w-3.5 h-3.5" strokeWidth={2} />
            </button>
          </div>
        )}
      </header>

      {/* Manual Experience Selection Bar */}
      {selectMode && (
        <div className="mx-4 mb-2 px-4 py-2.5 rounded-2xl bg-[#0E1015] text-white flex items-center justify-between gap-3 shrink-0 shadow-md animate-view-in">
          <div className="text-[12px] text-[#D1D5DB] min-w-0">
            已选 <span className="font-num font-semibold text-white">{selectedIds.length}</span> 条 · 仅发选中原文
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSelectMode(false);
                setSelectedIds([]);
              }}
              className="min-h-[34px] px-2.5 text-[12px] text-[#9CA3AF] hover:text-white"
            >
              取消
            </button>
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => setReflectSheetOpen(true)}
              className="min-h-[34px] px-3.5 rounded-full text-[12px] font-medium bg-[#2563EB] text-white disabled:opacity-40 whitespace-nowrap"
            >
              评价这段经历
            </button>
          </div>
        </div>
      )}

      {/* Message Stream */}
      <main className="flex-1 overflow-y-auto px-4 pt-2 pb-5 space-y-4">
        <div className="text-center py-1">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FFFFFF]/75 text-[11px] text-[#8C92A0]">
            {roleState.dateLabel} · {DEMO_NOTICE}
          </span>
        </div>

        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          const isSelected = selectedIds.includes(msg.id);
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                onClick={selectMode ? () => toggleSelectMessage(msg.id) : undefined}
                className={`max-w-[85%] rounded-[22px] px-4 py-3 text-[15px] leading-[1.65] transition-all ${
                  selectMode ? 'cursor-pointer' : ''
                } ${
                  isUser
                    ? 'bg-[#0E1015] text-[#FFFFFF] rounded-br-md shadow-[0_8px_20px_-8px_rgba(14,16,21,0.3)]'
                    : 'card-soft text-[#0E1015] rounded-bl-md'
                } ${isSelected ? 'ring-2 ring-[#2563EB] ring-offset-2 ring-offset-[#F2F3F6]' : ''}`}
              >
                <p>{msg.content}</p>
              </div>

              <div
                className={`mt-1 flex items-center gap-2 text-[11px] text-[#8C92A0] px-1.5 ${
                  isUser ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <span className="font-num">{msg.time}</span>
                {msg.evaluated && (
                  <span className="px-2 py-0.5 rounded-full bg-[#D6F8E5] text-[#0B7A4B] font-medium text-[10px]">
                    已提交后台评价
                  </span>
                )}
                {chatManualReflectEnabled && !selectMode && !msg.evaluated && (
                  <>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => startEvaluationFromMessage(msg.id)}
                      className="min-h-[32px] px-1 -my-1 inline-flex items-center text-[#8C92A0] hover:text-[#0E1015]"
                    >
                      评价这段经历
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}

        <p className="pt-2 text-center text-[11px] text-[#989FA9]">
          前台仅注入轻量状态快照，后台生活更新不插入聊天历史
        </p>
      </main>

      {/* Floating Capsule Composer */}
      <div className="px-4 pb-3.5 pt-1.5 bg-gradient-to-t from-[#F2F3F6] via-[#F2F3F6] to-transparent shrink-0">
        <form
          onSubmit={handleSubmit}
          className="card-glass rounded-full p-1.5 pl-4 flex items-center gap-2"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`发消息给${roleState.roleName}…`}
            className="flex-1 min-h-[40px] bg-transparent text-[14px] text-[#0E1015] placeholder:text-[#8C92A0] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="发送消息"
            disabled={!draft.trim()}
            className="h-10 w-10 rounded-full bg-[#0E1015] text-white flex items-center justify-center disabled:opacity-25 active:scale-95 transition-all shrink-0"
          >
            <ArrowUp className="w-[18px] h-[18px]" strokeWidth={2.2} />
          </button>
        </form>
      </div>

      {/* Left Sidebar Drawer (Preserves M4 Acceptance Path: Drawer -> Settings -> Diagnostics) */}
      {drawerOpen && (
        <div className="absolute inset-0 z-40 flex">
          <div
            className="absolute inset-0 bg-[#0E1015]/30 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative w-[292px] max-w-[82vw] h-full bg-[#FFFFFF]/95 backdrop-blur-xl shadow-[12px_0_40px_rgba(14,16,21,0.12)] flex flex-col animate-view-in">
            <div className="px-5 pt-6 pb-4 flex items-center justify-between">
              <div>
                <h2 className="text-[20px] font-bold tracking-tight text-[#0E1015]">临川</h2>
                <p className="text-[12px] text-[#8C92A0] mt-0.5">独立对话与虚拟生活</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="关闭侧边栏"
                className="h-9 w-9 rounded-full bg-[#F2F3F6] flex items-center justify-center text-[#525866]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-2 space-y-6">
              <div>
                <p className="px-2 text-[11px] font-medium text-[#8C92A0] mb-2">
                  对话窗口（共享全局生活状态）
                </p>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full min-h-[48px] px-3.5 rounded-2xl bg-[#0E1015] text-left flex items-center justify-between text-white"
                >
                  <span className="text-[14px] font-medium">日常对话 · 靳临川</span>
                  <span className="text-[11px] text-[#9CA3AF]">当前</span>
                </button>
                <div className="mt-2 px-3.5 py-3 rounded-2xl bg-[#F2F3F6] text-[13px] text-[#525866] flex items-center justify-between">
                  <span>旧版迁移聊天记录</span>
                  <span className="text-[11px] text-[#0B7A4B] font-medium">完整保留</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="px-2 text-[11px] font-medium text-[#8C92A0] mb-2">功能与系统</p>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onEnterPhone();
                  }}
                  className="w-full min-h-[48px] px-3.5 rounded-2xl hover:bg-[#F2F3F6] flex items-center justify-between text-[#0E1015]"
                >
                  <span className="flex items-center gap-3 text-[14px] font-medium">
                    <Smartphone className="w-4 h-4 text-[#0E1015]" strokeWidth={2} />
                    进入虚拟小手机
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#989FA9]" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSettings();
                  }}
                  className="w-full min-h-[48px] px-3.5 rounded-2xl hover:bg-[#F2F3F6] flex items-center justify-between text-[#0E1015]"
                >
                  <span className="flex items-center gap-3 text-[14px] font-medium">
                    <Settings className="w-4 h-4 text-[#525866]" strokeWidth={1.9} />
                    设置
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#989FA9]" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenDiagnostics();
                  }}
                  className="w-full min-h-[48px] px-3.5 rounded-2xl hover:bg-[#F2F3F6] flex items-center justify-between text-[#0E1015]"
                >
                  <span className="flex items-center gap-3 text-[14px] font-medium">
                    <ShieldCheck className="w-4 h-4 text-[#2563EB]" strokeWidth={1.9} />
                    开发者诊断中心
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#989FA9]" />
                </button>
              </div>
            </div>

            <div className="px-5 py-4 text-[11px] text-[#8C92A0] font-mono-num">
              cn.linchuan.android · v10005 · DB v7
            </div>
          </aside>
        </div>
      )}

      {/* Lightweight Simulated Location Sheet */}
      <BottomSheet
        open={locationSheetOpen}
        onClose={() => setLocationSheetOpen(false)}
        title={roleState.locationName}
        subtitle={`${roleState.locationCity} · 模拟位置（不读取用户真实 GPS）`}
        footer={
          <button
            type="button"
            onClick={() => {
              setLocationSheetOpen(false);
              onEnterPhone();
            }}
            className="w-full min-h-[46px] rounded-full bg-[#0E1015] text-white text-[14px] font-medium"
          >
            打开完整日程与生活空间
          </button>
        }
      >
        <div className="space-y-4">
          <div className="bg-[#F2F3F6] rounded-[20px] p-4 space-y-3 text-[13px]">
            <div className="flex justify-between gap-4">
              <span className="text-[#8C92A0]">当前活动</span>
              <span className="text-[#0E1015] font-medium text-right">{roleState.activityTitle}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#8C92A0]">预计结束</span>
              <span className="text-[#0E1015] font-num font-medium">{roleState.activityUntil}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#8C92A0]">模拟同地状态</span>
              <span className="text-[#0E1015]">{roleState.coLocationLabel}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#8C92A0]">数据来源</span>
              <span className="text-[#525866]">本地日程引擎 · GCJ-02 缓存</span>
            </div>
          </div>
          <p className="text-[12px] text-[#8C92A0] leading-relaxed">
            位置与路线仅由角色虚拟日程及高德缓存 POI 派生，属于模拟生活展示，不代表现实定位。
          </p>
        </div>
      </BottomSheet>

      {/* Manual Experience Evaluation Sheet (MAIN_REFLECT) */}
      <BottomSheet
        open={reflectSheetOpen}
        onClose={() => setReflectSheetOpen(false)}
        title="评价这段经历"
        subtitle="由后台主模型独立评价（MAIN_REFLECT），不向聊天历史插入回复"
        footer={
          <button
            type="button"
            onClick={confirmReflect}
            className="w-full min-h-[46px] rounded-full bg-[#0E1015] text-white text-[14px] font-medium flex items-center justify-center gap-2"
          >
            <BookmarkCheck className="w-4 h-4" />
            {reflectMode === 'immediate' ? '立即提交后台评价' : '加入下次合并窗口'}
          </button>
        }
      >
        <div className="space-y-4">
          <div>
            <p className="text-[12px] text-[#8C92A0] mb-2">
              实际发送范围（共 {selectedMessages.length} 条原文）
            </p>
            <div className="space-y-2.5 max-h-44 overflow-y-auto bg-[#F2F3F6] p-3.5 rounded-[20px]">
              {selectedMessages.map((m) => (
                <div key={m.id} className="text-[13px] leading-relaxed">
                  <span className="text-[#8C92A0] mr-1.5 text-[11px]">
                    {m.sender === 'user' ? '你' : roleState.roleName} · {m.time}
                  </span>
                  <p className="text-[#0E1015] mt-0.5">{m.content}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[12px] text-[#8C92A0] mb-2">执行时机</p>
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F2F3F6] rounded-full">
              <button
                type="button"
                onClick={() => setReflectMode('immediate')}
                className={`min-h-[38px] rounded-full text-[13px] font-medium transition-colors ${
                  reflectMode === 'immediate'
                    ? 'bg-[#FFFFFF] text-[#0E1015] shadow-xs'
                    : 'text-[#525866]'
                }`}
              >
                默认立即评价
              </button>
              <button
                type="button"
                onClick={() => setReflectMode('queued')}
                className={`min-h-[38px] rounded-full text-[13px] font-medium transition-colors ${
                  reflectMode === 'queued'
                    ? 'bg-[#FFFFFF] text-[#0E1015] shadow-xs'
                    : 'text-[#525866]'
                }`}
              >
                排队合并评价
              </button>
            </div>
          </div>

          <p className="text-[12px] text-[#8C92A0] leading-relaxed">
            仅附带选中原文、必要人格与当前状态，不上传完整历史。完成后将在下一轮对话生效。
          </p>
        </div>
      </BottomSheet>
    </div>
  );
}
