export type MainSurface = 'chat' | 'phone';
export type PhoneTab = 'now' | 'schedule' | 'space';
export type SpaceSubPage =
  | 'work'
  | 'culture'
  | 'album'
  | 'wallet'
  | 'joint'
  | 'contacts'
  | 'ideas'
  | 'settings'
  | 'diagnostics';

export interface AppRoute {
  surface: MainSurface;
  phoneTab: PhoneTab;
  subPage?: SpaceSubPage;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'linchuan';
  time: string;
  content: string;
  windowId: string;
  evaluated?: boolean;
}

export interface RoleState {
  roleName: string;
  roleTitle: string;
  currentTimeLabel: string;
  dateLabel: string;
  locationName: string;
  locationCity: string;
  activityTitle: string;
  activityUntil: string;
  coLocationLabel: string;
  interruptibleLabel: string;
  mood: number;
  intimacy: number;
  stateNarrative: string;
  recentReflection: {
    updatedAt: string;
    reason: string;
    sourceLabel: string;
  };
}

export type EventStatus = 'completed' | 'running' | 'planned' | 'cancelled';
export type OutcomeLevel = '大坏' | '小坏' | '中性' | '中好' | '大好';

export interface LifeEvent {
  id: string;
  dayKey: string; // e.g., '2026-11-28'
  startTime: string;
  endTime: string;
  title: string;
  category: string;
  placeName: string;
  placeCity: string;
  status: EventStatus;
  sourceLabel: '周计划' | '日模拟' | '模拟背景' | '自主安排';
  participants: string[];
  description: string;
  // Strictly hidden on client until status === 'completed'
  outcomeRevealed: boolean;
  outcomeLevel?: OutcomeLevel;
  outcomeSummary?: string;
  linkedProjectId?: string;
  linkedTrackId?: string;
  linkedAlbumId?: string;
  isMultiDaySpan?: boolean;
  spanLabel?: string;
  userNote?: string;
}

export interface ScheduleDay {
  dayKey: string;
  weekday: string;
  dayNumber: string;
  monthLabel: string;
  isToday?: boolean;
  summaryHint?: string;
}

export interface SimulatedRouteInfo {
  id: string;
  dayKey: string;
  fromName: string;
  toName: string;
  mode: string;
  durationText: string;
  distanceText: string;
  coordinateNote: string;
  cachedAt: string;
  status: 'cached' | 'unconfigured_fallback';
  fallbackReason?: string;
}

export type JointTag = '待提及' | '已提及' | '商讨中' | '已完成';
export type JointKind = 'decision' | 'notice' | 'share';

export interface JointItem {
  id: string;
  kind: JointKind;
  title: string;
  tag: JointTag;
  version: number;
  summary: string;
  origin: string;
  intent: string;
  proposedTime?: string;
  keywords: string[];
  progressNote?: string;
  evidenceExcerpts?: { messageId: string; windowTitle: string; snippet: string }[];
  expiresAt: string;
  fallbackRule: string;
  manuallyEdited?: boolean;
}

export interface WorkProject {
  id: string;
  name: string;
  trackType: '策略项目' | '基础设施';
  stages: string[];
  currentStageIndex: number;
  stageProgress: number; // 0-100 within current stage
  gateStatus: '正常推进' | '待风控验证门槛' | '待上线审核';
  gateNote: string;
  lastUpdated: string;
  recentSummary: string;
}

export interface FollowupOffer {
  id: string;
  sourceEventTitle: string;
  initiatorName: string;
  kindLabel: string;
  summary: string;
  proposedTimeRange: string;
  expiresAt: string;
  status: '待主模型决定' | '已暂缓';
}

export type CultureCategory = '阅读' | '音乐' | '影剧展' | '游戏';
export type TrackStatus = '进行中' | '已完成' | '想开始' | '搁置';

export interface ActivityTrack {
  id: string;
  category: CultureCategory;
  title: string;
  creator: string;
  status: TrackStatus;
  hasProgress: boolean;
  progressPercent?: number;
  derivedDetail?: string; // e.g., "约 148 / 228 页" or "累计 42 小时"
  sourceVerification: '已核实资料' | '未核实来源';
  lastEventDate: string;
  note: string;
}

export type AlbumSourceType = 'reference_search' | 'generated';

export interface AlbumAsset {
  id: string;
  title: string;
  caption: string;
  dateLabel: string;
  city: string;
  collectionKeys: ('11月生活' | '出差与旅行' | '朋友聚会')[];
  sourceType: AlbumSourceType;
  sourceBadge: '地点资料图' | '虚拟生成影像';
  provenanceDetail: string;
  linkedEventTitle: string;
  visualScene: 'desk_coffee' | 'pudong_facade' | 'tennis_court' | 'gallery_light' | 'vinyl_evening';
}

export interface AlbumRequestItem {
  id: string;
  eventTitle: string;
  dateLabel: string;
  triggerType: '自动留影' | '自主留影';
  status: '已跳过' | '待事件结束';
  reason: string;
}

export interface WalletAccount {
  id: string;
  name: string;
  group: '流动资产' | '投资与权益' | '固定与其他';
  amountWan: number; // 万元
  ruleNote: string;
}

export interface LedgerEntry {
  id: string;
  date: string;
  title: string;
  accountName: string;
  type: '日常支出' | '内部划拨' | '季度结算' | '购物扣款';
  amountYuan: number; // positive or negative yuan
  afterBalanceText: string;
  sourceEvent: string;
}

export interface VirtualOrder {
  id: string;
  itemName: string;
  quantityText: string;
  amountYuan: number;
  accountName: string;
  channel: '线上物流' | '线下即得';
  status: '运输中' | '已签收' | '已取得';
  orderDate: string;
  etaText: string;
  priceSource: string;
}

export interface FoodItem {
  id: string;
  name: string;
  quantity: number;
  unit: '份' | '件' | '个' | '盒';
  category: '生鲜食材' | '咖啡饮品';
  updatedNote: string;
}

export interface ContactProfile {
  id: string;
  name: string;
  relation: string;
  roleDesc: string;
  sharedInterests: string;
  lastContact: string;
  recentEvents: { date: string; summary: string }[];
}

export interface BrowseRecord {
  id: string;
  date: string;
  query: string;
  title: string;
  sourceName: string;
  isRealSearch: boolean;
  summary: string;
  linkedContext: string;
}

export interface IdeaItem {
  id: string;
  tab: '灵感收藏' | '近期愿望';
  title: string;
  date: string;
  note: string;
  sourceLabel: string;
}

export interface LifeSettingsState {
  silentLifeEnabled: boolean;
  jointBackgroundEnabled: boolean;
  chatManualReflectEnabled: boolean;
  foregroundReadOnlyToolEnabled: boolean;
  autoAlbumEnabled: boolean;
  dailySimTime: string;
  dailySearchBudgetUsed: number;
  dailySearchBudgetLimit: number;
  weeklyGenBudgetUsed: number;
  weeklyGenBudgetLimit: number;
}
