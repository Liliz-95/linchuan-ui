import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import {
  AppRoute,
  ChatMessage,
  JointTag,
  LifeSettingsState,
  PhoneTab,
  SpaceSubPage,
} from './types/life';
import {
  ALBUM_ASSETS,
  ALBUM_REQUESTS,
  BROWSE_RECORDS,
  CONTACT_PROFILES,
  CULTURE_TRACKS,
  FOLLOWUP_OFFERS,
  FOOD_INVENTORY,
  IDEA_ITEMS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_JOINT_ITEMS,
  INITIAL_LIFE_EVENTS,
  INITIAL_ROLE_STATE,
  INITIAL_SETTINGS,
  LEDGER_ENTRIES,
  SCHEDULE_DAYS,
  SIMULATED_ROUTES,
  VIRTUAL_ORDERS,
  WALLET_ACCOUNTS,
  WORK_PROJECTS,
} from './data/demoData';
import { ChatView } from './components/chat/ChatView';
import { NowTab } from './components/phone/NowTab';
import { ScheduleTab } from './components/phone/ScheduleTab';
import { SpaceTab } from './components/phone/SpaceTab';
import { WorkView } from './components/space/WorkView';
import { CultureView } from './components/space/CultureView';
import { AlbumView } from './components/space/AlbumView';
import { WalletView } from './components/space/WalletView';
import { JointItemsView } from './components/space/JointItemsView';
import { ContactsView } from './components/space/ContactsView';
import { IdeasBrowseView } from './components/space/IdeasBrowseView';
import { DiagnosticsView, SettingsView } from './components/space/SettingsView';
import { ToastBanner } from './components/ui/Primitives';

const DEFAULT_ROUTE: AppRoute = {
  surface: 'chat',
  phoneTab: 'now',
  subPage: undefined,
};

const QUICK_ROUTES: { label: string; route: AppRoute }[] = [
  { label: '聊天前台（含状态条入口）', route: { surface: 'chat', phoneTab: 'now' } },
  { label: '小手机 · 此刻（氛围核心状态卡）', route: { surface: 'phone', phoneTab: 'now' } },
  { label: '小手机 · 日程（深黑行程与时间轴）', route: { surface: 'phone', phoneTab: 'schedule' } },
  { label: '小手机 · 空间目录', route: { surface: 'phone', phoneTab: 'space' } },
  { label: '钱包与日常（金融柱图与账本）', route: { surface: 'phone', phoneTab: 'space', subPage: 'wallet' } },
  { label: '工作与职业项目（黑白灰阶段环）', route: { surface: 'phone', phoneTab: 'space', subPage: 'work' } },
  { label: '个人文化档案（封面与空态）', route: { surface: 'phone', phoneTab: 'space', subPage: 'culture' } },
  { label: '相册与生活留影（杂志排版）', route: { surface: 'phone', phoneTab: 'space', subPage: 'album' } },
  { label: '共同事项池', route: { surface: 'phone', phoneTab: 'space', subPage: 'joint' } },
  { label: '人物关系', route: { surface: 'phone', phoneTab: 'space', subPage: 'contacts' } },
  { label: '浏览痕迹与灵感（含愿望空态）', route: { surface: 'phone', phoneTab: 'space', subPage: 'ideas' } },
  { label: '设置（四组配置）', route: { surface: 'phone', phoneTab: 'space', subPage: 'settings' } },
  { label: '开发者诊断中心（M4 隔离）', route: { surface: 'phone', phoneTab: 'space', subPage: 'diagnostics' } },
];

/**
 * Custom Nav Icons: Solid Pure-Black when active vs Crisp Gray Outline when inactive
 * (Directly echoing Reference 1, 2, 3, 6 bottom navigation contrast)
 */
function NavIcon({ tab, active }: { tab: PhoneTab; active: boolean }) {
  if (tab === 'now') {
    return active ? (
      <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" aria-hidden="true">
        <path
          d="M12 2.75C6.89 2.75 2.75 6.89 2.75 12C2.75 17.11 6.89 21.25 12 21.25C17.11 21.25 21.25 17.11 21.25 12C21.25 6.89 17.11 2.75 12 2.75ZM15.53 14.53C15.24 14.82 14.76 14.82 14.47 14.53L11.47 11.53C11.33 11.39 11.25 11.2 11.25 11V7C11.25 6.59 11.59 6.25 12 6.25C12.41 6.25 12.75 6.59 12.75 7V10.69L15.53 13.47C15.82 13.76 15.82 14.24 15.53 14.53Z"
          fill="#0E1015"
        />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="#989FA9" strokeWidth="1.75" />
        <path d="M12 7.5V12L14.8 14.2" stroke="#989FA9" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (tab === 'schedule') {
    return active ? (
      <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" aria-hidden="true">
        <path
          d="M7.5 2.75C7.91 2.75 8.25 3.09 8.25 3.5V4.75H15.75V3.5C15.75 3.09 16.09 2.75 16.5 2.75C16.91 2.75 17.25 3.09 17.25 3.5V4.79C19.55 4.98 21.25 6.84 21.25 9.25V16.75C21.25 19.24 19.24 21.25 16.75 21.25H7.25C4.76 21.25 2.75 19.24 2.75 16.75V9.25C2.75 6.84 4.45 4.98 6.75 4.79V3.5C6.75 3.09 7.09 2.75 7.5 2.75ZM6.75 9.75C6.34 9.75 6 10.09 6 10.5C6 10.91 6.34 11.25 6.75 11.25H17.25C17.66 11.25 18 10.91 18 10.5C18 10.09 17.66 9.75 17.25 9.75H6.75Z"
          fill="#0E1015"
        />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="15.5" rx="4" stroke="#989FA9" strokeWidth="1.75" />
        <path d="M8 3.25V6.25M16 3.25V6.25M3.5 9.75H20.5" stroke="#989FA9" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }

  return active ? (
    <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" aria-hidden="true">
      <rect x="3.25" y="3.25" width="7.75" height="7.75" rx="2.6" fill="#0E1015" />
      <rect x="13" y="3.25" width="7.75" height="7.75" rx="2.6" fill="#0E1015" />
      <rect x="3.25" y="13" width="7.75" height="7.75" rx="2.6" fill="#0E1015" />
      <rect x="13" y="13" width="7.75" height="7.75" rx="2.6" fill="#0E1015" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" aria-hidden="true">
      <rect x="3.75" y="3.75" width="6.75" height="6.75" rx="2.2" stroke="#989FA9" strokeWidth="1.75" />
      <rect x="13.5" y="3.75" width="6.75" height="6.75" rx="2.2" stroke="#989FA9" strokeWidth="1.75" />
      <rect x="3.75" y="13.5" width="6.75" height="6.75" rx="2.2" stroke="#989FA9" strokeWidth="1.75" />
      <rect x="13.5" y="13.5" width="6.75" height="6.75" rx="2.2" stroke="#989FA9" strokeWidth="1.75" />
    </svg>
  );
}

function resolveInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return DEFAULT_ROUTE;
  const view = new URLSearchParams(window.location.search).get('view');
  switch (view) {
    case 'now':
      return { surface: 'phone', phoneTab: 'now' };
    case 'schedule':
      return { surface: 'phone', phoneTab: 'schedule' };
    case 'space':
      return { surface: 'phone', phoneTab: 'space' };
    case 'work':
    case 'culture':
    case 'album':
    case 'wallet':
    case 'joint':
    case 'contacts':
    case 'ideas':
    case 'settings':
    case 'diagnostics':
      return { surface: 'phone', phoneTab: 'space', subPage: view };
    default:
      return DEFAULT_ROUTE;
  }
}

export default function App() {
  const [routeStack, setRouteStack] = useState<AppRoute[]>(() => [resolveInitialRoute()]);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [events, setEvents] = useState(INITIAL_LIFE_EVENTS);
  const [jointItems, setJointItems] = useState(INITIAL_JOINT_ITEMS);
  const [settings, setSettings] = useState<LifeSettingsState>(INITIAL_SETTINGS);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const historyDepthRef = useRef<number>(0);
  const phoneScrollRef = useRef<HTMLElement | null>(null);

  const currentRoute = routeStack[routeStack.length - 1];

  const notify = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  const pushRoute = useCallback((next: AppRoute) => {
    setRouteStack((prev) => {
      const top = prev[prev.length - 1];
      if (
        top.surface === next.surface &&
        top.phoneTab === next.phoneTab &&
        top.subPage === next.subPage
      ) {
        return prev;
      }
      try {
        window.history.pushState({ linchuanDepth: historyDepthRef.current + 1 }, '');
        historyDepthRef.current += 1;
      } catch {
        // Ignore history restrictions in sandboxed iframes
      }
      return [...prev, next];
    });
  }, []);

  const popRoute = useCallback(() => {
    if (routeStack.length > 1 && historyDepthRef.current > 0) {
      try {
        window.history.back();
        return;
      } catch {
        // Fall through to local state pop if history API is restricted
      }
    }

    setRouteStack((prev) => {
      if (prev.length > 1) {
        return prev.slice(0, -1);
      }
      const only = prev[0];
      // Direct deep-link back hierarchy: SubPage -> Space tab -> Chat foreground
      if (only.surface === 'phone' && only.subPage) {
        return [{ surface: 'phone', phoneTab: 'space', subPage: undefined }];
      }
      if (only.surface === 'phone') {
        return [DEFAULT_ROUTE];
      }
      return prev;
    });
  }, [routeStack.length]);

  const returnToChat = useCallback(() => {
    if (historyDepthRef.current > 0) {
      const depth = historyDepthRef.current;
      historyDepthRef.current = 0;
      try {
        window.history.go(-depth);
      } catch {
        // Ignore history restrictions in sandboxed iframes
      }
    }
    setRouteStack([DEFAULT_ROUTE]);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      if (historyDepthRef.current > 0) {
        historyDepthRef.current -= 1;
      }
      setRouteStack((prev) => {
        if (prev.length > 1) return prev.slice(0, -1);
        const only = prev[0];
        if (only.surface === 'phone' && only.subPage) {
          return [{ surface: 'phone', phoneTab: 'space', subPage: undefined }];
        }
        if (only.surface === 'phone') {
          return [DEFAULT_ROUTE];
        }
        return prev;
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const switchPhoneTab = (tab: PhoneTab) => {
    setRouteStack((prev) => {
      const next: AppRoute = { surface: 'phone', phoneTab: tab, subPage: undefined };
      const top = prev[prev.length - 1];
      if (top.surface === 'phone' && !top.subPage) {
        return [...prev.slice(0, -1), next];
      }
      try {
        window.history.pushState({ linchuanDepth: historyDepthRef.current + 1 }, '');
        historyDepthRef.current += 1;
      } catch {
        // Ignore history restrictions in sandboxed iframes
      }
      return [...prev, next];
    });
    if (phoneScrollRef.current) {
      phoneScrollRef.current.scrollTo({ top: 0 });
    }
  };

  const openSubPage = (subPage: SpaceSubPage) => {
    pushRoute({ surface: 'phone', phoneTab: 'space', subPage });
  };

  const handleSendMessage = (content: string) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const newMsg: ChatMessage = {
      id: `m-user-${Date.now()}`,
      sender: 'user',
      time: `${hh}:${mm}`,
      windowId: 'w-main',
      content,
    };
    setMessages((prev) => [...prev, newMsg]);
    notify('示例对话已发送（原型不调用外部模型）');
  };

  const handleEvaluateRange = (messageIds: string[], mode: 'immediate' | 'queued') => {
    setMessages((prev) =>
      prev.map((m) => (messageIds.includes(m.id) ? { ...m, evaluated: true } : m)),
    );
    notify(
      mode === 'immediate'
        ? `已提交 ${messageIds.length} 条对话至后台独立评价`
        : `已将 ${messageIds.length} 条对话加入下次合并评价窗口`,
    );
  };

  const handleSaveEventNote = (eventId: string, note: string) => {
    setEvents((prev) => prev.map((ev) => (ev.id === eventId ? { ...ev, userNote: note } : ev)));
    notify('已保存本地事实修正备注');
  };

  const handleUpdateJointTag = (id: string, nextTag: JointTag) => {
    setJointItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, tag: nextTag, version: item.version + 1, manuallyEdited: true }
          : item,
      ),
    );
    notify(`共同事项已更新为「${nextTag}」`);
  };

  const handleUpdateJointProgress = (id: string, note: string) => {
    setJointItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, progressNote: note, version: item.version + 1, manuallyEdited: true }
          : item,
      ),
    );
    notify('已保存共同事项进展修正');
  };

  const handleToggleSetting = (
    key:
      | 'silentLifeEnabled'
      | 'jointBackgroundEnabled'
      | 'chatManualReflectEnabled'
      | 'foregroundReadOnlyToolEnabled'
      | 'autoAlbumEnabled',
  ) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    notify('已更新原型本地配置状态');
  };

  const todayEvents = events.filter((e) => e.dayKey === '2026-11-28');
  const workEvents = events.filter((e) =>
    ['工作会议', '策略研究', '风险评估', '商务出差'].includes(e.category),
  );

  const spaceCounts = {
    activeProjects: WORK_PROJECTS.length,
    pendingOffers: FOLLOWUP_OFFERS.length,
    cultureInProgress: CULTURE_TRACKS.filter((t) => t.status === '进行中').length,
    albumCount: ALBUM_ASSETS.length,
    pendingJoints: jointItems.filter((j) => j.tag === '待提及' || j.tag === '商讨中').length,
    activeOrders: VIRTUAL_ORDERS.filter((o) => o.status === '运输中').length,
    contactCount: CONTACT_PROFILES.length,
    ideaCount: IDEA_ITEMS.length,
  };

  const renderPhoneViewport = () => {
    if (currentRoute.surface === 'chat') {
      return (
        <ChatView
          roleState={INITIAL_ROLE_STATE}
          messages={messages}
          silentLifeEnabled={settings.silentLifeEnabled}
          chatManualReflectEnabled={settings.chatManualReflectEnabled}
          onEnterPhone={() => pushRoute({ surface: 'phone', phoneTab: 'now' })}
          onOpenSettings={() =>
            pushRoute({ surface: 'phone', phoneTab: 'space', subPage: 'settings' })
          }
          onOpenDiagnostics={() =>
            pushRoute({ surface: 'phone', phoneTab: 'space', subPage: 'diagnostics' })
          }
          onSendMessage={handleSendMessage}
          onEvaluateRange={handleEvaluateRange}
        />
      );
    }

    if (currentRoute.subPage) {
      switch (currentRoute.subPage) {
        case 'work':
          return (
            <WorkView
              projects={WORK_PROJECTS}
              offers={FOLLOWUP_OFFERS}
              workEvents={workEvents}
              onBack={popRoute}
            />
          );
        case 'culture':
          return <CultureView tracks={CULTURE_TRACKS} onBack={popRoute} />;
        case 'album':
          return (
            <AlbumView assets={ALBUM_ASSETS} requests={ALBUM_REQUESTS} onBack={popRoute} />
          );
        case 'wallet':
          return (
            <WalletView
              accounts={WALLET_ACCOUNTS}
              ledger={LEDGER_ENTRIES}
              orders={VIRTUAL_ORDERS}
              food={FOOD_INVENTORY}
              onBack={popRoute}
            />
          );
        case 'joint':
          return (
            <JointItemsView
              items={jointItems}
              onBack={popRoute}
              onUpdateTag={handleUpdateJointTag}
              onUpdateProgress={handleUpdateJointProgress}
            />
          );
        case 'contacts':
          return <ContactsView contacts={CONTACT_PROFILES} onBack={popRoute} />;
        case 'ideas':
          return (
            <IdeasBrowseView records={BROWSE_RECORDS} ideas={IDEA_ITEMS} onBack={popRoute} />
          );
        case 'settings':
          return (
            <SettingsView
              settings={settings}
              onToggleSetting={handleToggleSetting}
              onOpenDiagnostics={() => openSubPage('diagnostics')}
              onBack={popRoute}
            />
          );
        case 'diagnostics':
          return <DiagnosticsView onBack={popRoute} onNotify={notify} />;
      }
    }

    // Virtual Phone Root Shell: Soft Header + Scrollable Content + Floating Glass Capsule Bottom Nav
    return (
      <div className="flex flex-col h-full bg-[#F2F3F6] relative animate-slide-in">
        <header className="shrink-0 bg-[#F2F3F6]/90 backdrop-blur-xl px-4 pt-3 pb-2 flex items-center justify-between z-20">
          <button
            type="button"
            onClick={returnToChat}
            className="h-10 px-3 rounded-full bg-[#FFFFFF] shadow-[0_4px_14px_rgba(15,23,42,0.06)] flex items-center gap-1 text-[13px] font-semibold text-[#0E1015] active:scale-95 transition-transform whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2.2} />
            <span>聊天</span>
          </button>

          <span className="text-[15px] font-semibold text-[#0E1015] tracking-tight truncate px-2">
            {INITIAL_ROLE_STATE.roleName}的小手机
          </span>

          {/* Crisp Monochrome Avatar Monogram */}
          <button
            type="button"
            onClick={() => switchPhoneTab('now')}
            aria-label="角色状态"
            className="h-10 w-10 rounded-full bg-[#0E1015] text-white text-[13px] font-semibold flex items-center justify-center shadow-[0_6px_14px_rgba(14,16,21,0.18)]"
          >
            川
          </button>
        </header>

        <main ref={phoneScrollRef} className="flex-1 overflow-y-auto">
          {currentRoute.phoneTab === 'now' && (
            <NowTab
              roleState={INITIAL_ROLE_STATE}
              todayEvents={todayEvents}
              jointItems={jointItems}
              onOpenJointPool={() => openSubPage('joint')}
              onOpenSchedule={() => switchPhoneTab('schedule')}
              onSaveEventNote={handleSaveEventNote}
            />
          )}
          {currentRoute.phoneTab === 'schedule' && (
            <ScheduleTab
              days={SCHEDULE_DAYS}
              events={events}
              routes={SIMULATED_ROUTES}
              onOpenSettings={() => openSubPage('settings')}
              onSaveEventNote={handleSaveEventNote}
            />
          )}
          {currentRoute.phoneTab === 'space' && (
            <SpaceTab counts={spaceCounts} onOpenSubPage={openSubPage} />
          )}
        </main>

        {/* Reference-1/4/6 Floating Frosted Glass Capsule Bottom Bar (Solid Black Active vs Gray Linear Inactive) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-4 pt-6 bg-gradient-to-t from-[#F2F3F6] via-[#F2F3F6]/80 to-transparent z-30">
          <nav
            aria-label="小手机主导航"
            className="pointer-events-auto card-glass rounded-full grid grid-cols-3 p-1.5 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.14)]"
          >
            {(
              [
                { id: 'now', label: '此刻' },
                { id: 'schedule', label: '日程' },
                { id: 'space', label: '空间' },
              ] as { id: PhoneTab; label: string }[]
            ).map((tab) => {
              const active = currentRoute.phoneTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => switchPhoneTab(tab.id)}
                  className={`min-h-[48px] rounded-full flex flex-col items-center justify-center gap-0.5 transition-all ${
                    active ? 'bg-[#F2F3F6]/90 text-[#0E1015]' : 'text-[#989FA9] hover:text-[#525866]'
                  }`}
                >
                  <NavIcon tab={tab.id} active={active} />
                  <span
                    className={`text-[10.5px] leading-none mt-0.5 ${
                      active ? 'font-bold text-[#0E1015]' : 'font-medium text-[#989FA9]'
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-dvh bg-[#E9EBF0] md:py-6 md:px-6 flex justify-center items-stretch md:items-center">
      <div className="w-full md:max-w-[940px] flex flex-col md:flex-row md:items-start md:justify-center gap-8">
        {/* Mobile Viewport: Full-bleed on mobile, refined 393×824 frosted bezel on desktop */}
        <div className="w-full h-dvh md:w-[393px] md:h-[824px] md:max-h-[91vh] bg-[#F2F3F6] md:rounded-[38px] md:border-[5px] md:border-white md:shadow-[0_26px_65px_-20px_rgba(14,16,21,0.18)] overflow-hidden flex flex-col shrink-0 relative">
          {renderPhoneViewport()}
        </div>

        {/* Desktop-Only Quiet Route Map (Hidden on Mobile) */}
        <aside className="hidden md:flex flex-col flex-1 max-w-[380px] pt-2 space-y-5">
          <div>
            <p className="text-[12px] font-medium text-[#8C92A0]">临川 Android · M5 视觉优化版</p>
            <h1 className="text-[24px] font-bold tracking-tight text-[#0E1015] mt-1">
              虚拟小手机交互原型
            </h1>
            <p className="text-[13px] text-[#525866] mt-2 leading-relaxed">
              采用黑、白、银灰高对比基调，结合轻拟态毛玻璃材质、局部深黑锚点与真实数据可视化。手机端直接打开即为全屏原生体验。
            </p>
          </div>

          <div className="card-soft rounded-[24px] p-3">
            <p className="text-[12px] font-semibold text-[#0E1015] px-2.5 pt-1 pb-2">
              页面快速切换
            </p>
            <div className="grid grid-cols-1 gap-0.5">
              {QUICK_ROUTES.map((item) => {
                const isActive =
                  currentRoute.surface === item.route.surface &&
                  currentRoute.phoneTab === item.route.phoneTab &&
                  currentRoute.subPage === item.route.subPage;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => pushRoute(item.route)}
                    className={`min-h-[36px] px-3 rounded-xl text-left text-[13px] transition-all ${
                      isActive
                        ? 'bg-[#0E1015] text-white font-semibold'
                        : 'text-[#525866] hover:bg-[#F2F3F6] hover:text-[#0E1015]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="px-1 text-[12px] text-[#8C92A0] space-y-2 leading-relaxed">
            <p className="text-[#0E1015] font-semibold">交付产物与移植边界</p>
            <p>完整沿用「此刻 / 日程 / 空间」架构、示例数据标注及 M4 隔离式诊断中心，未新增未确认业务需求。</p>
            <a
              href="/downloads/linchuan-m5-prototype.zip"
              download="linchuan-m5-prototype.zip"
              className="inline-flex items-center justify-center min-h-[40px] px-4 rounded-full bg-[#0E1015] text-white text-[12.5px] font-semibold hover:bg-[#232732] transition-colors"
            >
              下载完整项目源码 ZIP
            </a>
          </div>
        </aside>
      </div>

      <ToastBanner message={toast} />
    </div>
  );
}
