import React, { useState } from 'react';
import { AlbumAsset, AlbumRequestItem } from '../../types/life';
import { DEMO_NOTICE } from '../../data/demoData';
import { BottomSheet, SectionHeading, SubPageHeader } from '../ui/Primitives';

interface AlbumViewProps {
  assets: AlbumAsset[];
  requests: AlbumRequestItem[];
  onBack: () => void;
}

type CollectionFilter = '全部' | '11月生活' | '出差与旅行' | '朋友聚会';
const COLLECTIONS: CollectionFilter[] = ['全部', '11月生活', '出差与旅行', '朋友聚会'];

/**
 * Richer atmospheric editorial photography plates (light, glass, high-contrast gradients)
 * ready to be swapped directly with Coil/AsyncImage in Android Compose Phase 2.
 */
function AtmosphericPhotoPlate({
  scene,
  heightClass,
}: {
  scene: AlbumAsset['visualScene'];
  heightClass: string;
}) {
  return (
    <div
      className={`w-full ${heightClass} relative overflow-hidden flex items-center justify-center`}
      aria-hidden="true"
    >
      {scene === 'desk_coffee' && (
        <svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id="morningSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DCE8F8" />
              <stop offset="48%" stopColor="#F5F7FA" />
              <stop offset="100%" stopColor="#E4DFD7" />
            </linearGradient>
            <radialGradient id="sunWash" cx="24%" cy="18%" r="55%">
              <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FFF7D6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="220" fill="url(#morningSky)" />
          <rect width="360" height="220" fill="url(#sunWash)" />
          <polygon points="0,0 230,0 140,220 0,220" fill="rgba(255,255,255,0.45)" />
          <rect x="0" y="146" width="360" height="74" fill="#D4CBC0" opacity="0.55" />
          <line x1="0" y1="146" x2="360" y2="146" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" />
          <ellipse cx="188" cy="156" rx="44" ry="8" fill="rgba(15,23,42,0.12)" />
          <rect x="158" y="96" width="52" height="54" rx="8" fill="#FFFFFF" stroke="#0E1015" strokeWidth="1.4" />
          <path d="M210 108 H222 C229 108 229 130 222 130 H210" fill="none" stroke="#0E1015" strokeWidth="1.6" />
          <path d="M174 86 C174 74, 184 74, 184 62" fill="none" stroke="#525866" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
          <path d="M192 84 C192 72, 202 72, 202 60" fill="none" stroke="#525866" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
        </svg>
      )}
      {scene === 'tennis_court' && (
        <svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id="courtSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="52%" stopColor="#60A5FA" />
              <stop offset="52%" stopColor="#1E3A5F" />
              <stop offset="100%" stopColor="#2E5A88" />
            </linearGradient>
          </defs>
          <rect width="360" height="220" fill="url(#courtSky)" />
          <line x1="0" y1="114" x2="360" y2="114" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="42" y1="220" x2="124" y2="114" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.9" />
          <line x1="318" y1="220" x2="236" y2="114" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.9" />
          <line x1="88" y1="154" x2="272" y2="154" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.85" />
          <circle cx="242" cy="168" r="7" fill="#DCFB8E" />
        </svg>
      )}
      {scene === 'pudong_facade' && (
        <svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="58%" stopColor="#1E3A5F" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
          </defs>
          <rect width="360" height="220" fill="url(#duskSky)" />
          <rect x="44" y="54" width="66" height="166" fill="#1E293B" />
          <rect x="130" y="24" width="78" height="196" fill="#0F172A" />
          <rect x="226" y="76" width="68" height="144" fill="#1E293B" />
          <path d="M130 50 H208 M130 78 H208 M130 106 H208 M130 134 H208 M130 162 H208" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
          <rect x="148" y="84" width="14" height="8" fill="#7DD3FC" opacity="0.7" />
          <rect x="176" y="112" width="14" height="8" fill="#FDE68A" opacity="0.75" />
        </svg>
      )}
      {scene === 'gallery_light' && (
        <svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <rect width="360" height="220" fill="#E5E8EE" />
          <polygon points="94,0 264,0 198,220 30,220" fill="#FFFFFF" opacity="0.85" />
          <line x1="0" y1="168" x2="360" y2="168" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="142" y="56" width="76" height="86" rx="2" fill="#0E1015" />
          <rect x="152" y="66" width="56" height="66" fill="#F8FAFC" />
          <circle cx="180" cy="99" r="14" fill="#2563EB" opacity="0.85" />
        </svg>
      )}
      {scene === 'vinyl_evening' && (
        <svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <radialGradient id="lampGlow" cx="72%" cy="24%" r="60%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#0E1015" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="220" fill="#11151E" />
          <rect width="360" height="220" fill="url(#lampGlow)" />
          <rect x="78" y="48" width="204" height="126" rx="14" fill="#1D2330" stroke="rgba(255,255,255,0.12)" strokeWidth="1.4" />
          <circle cx="162" cy="111" r="46" fill="#090B10" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <circle cx="162" cy="111" r="30" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <circle cx="162" cy="111" r="14" fill="#3B82F6" />
          <circle cx="162" cy="111" r="3.5" fill="#090B10" />
          <line x1="244" y1="74" x2="210" y2="132" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="244" cy="74" r="7" fill="#334155" stroke="#CBD5E1" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
}

export function AlbumView({ assets, requests, onBack }: AlbumViewProps) {
  const [collection, setCollection] = useState<CollectionFilter>('全部');
  const [selectedAsset, setSelectedAsset] = useState<AlbumAsset | null>(null);

  const visibleAssets =
    collection === '全部'
      ? assets
      : assets.filter((a) => a.collectionKeys.includes(collection));

  const [leadAsset, ...restAssets] = visibleAssets;

  return (
    <div className="min-h-full bg-[#F2F3F6] animate-slide-in">
      <SubPageHeader
        title="相册与生活留影"
        subtitle={`自动回忆集 · ${DEMO_NOTICE}`}
        onBack={onBack}
      />

      {/* Capsule Collections */}
      <div className="px-4 py-2 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1.5 min-w-max">
          {COLLECTIONS.map((col) => {
            const active = collection === col;
            return (
              <button
                key={col}
                type="button"
                onClick={() => setCollection(col)}
                className={`min-h-[38px] px-4 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-all ${
                  active
                    ? 'bg-[#0E1015] text-[#FFFFFF] shadow-[0_6px_16px_-6px_rgba(14,16,21,0.35)]'
                    : 'bg-[#FFFFFF] text-[#525866] shadow-[0_2px_8px_rgba(15,23,42,0.04)]'
                }`}
              >
                {col}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 py-3 space-y-6 pb-12">
        {/* Editorial Magazine Gallery: 1 Featured Lead + 2-Column Grid */}
        <section className="space-y-3">
          <SectionHeading
            title={collection === '全部' ? '精选留影' : collection}
            meta={`${visibleAssets.length} 张 · 查看零请求`}
          />

          {leadAsset && (
            <button
              type="button"
              onClick={() => setSelectedAsset(leadAsset)}
              className="w-full text-left card-soft rounded-[28px] overflow-hidden active:scale-[0.99] transition-transform"
            >
              <div className="relative">
                <AtmosphericPhotoPlate scene={leadAsset.visualScene} heightClass="h-48" />
                <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0E1015]/70 backdrop-blur-md text-white text-[11px] font-medium">
                  {leadAsset.sourceBadge}
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[16px] font-semibold text-[#0E1015]">{leadAsset.title}</p>
                  <span className="font-num text-[11px] text-[#8C92A0] shrink-0">
                    {leadAsset.dateLabel}
                  </span>
                </div>
                <p className="text-[13px] text-[#525866] mt-1.5 leading-relaxed line-clamp-2">
                  {leadAsset.caption}
                </p>
              </div>
            </button>
          )}

          {restAssets.length > 0 && (
            <div className="grid grid-cols-2 gap-3">
              {restAssets.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedAsset(item)}
                  className="text-left card-soft rounded-[24px] overflow-hidden active:scale-[0.98] transition-transform flex flex-col"
                >
                  <div className="relative">
                    <AtmosphericPhotoPlate scene={item.visualScene} heightClass="h-32" />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-white/85 backdrop-blur-md text-[#0E1015] text-[10px] font-semibold">
                      {item.sourceBadge}
                    </span>
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <p className="text-[13.5px] font-semibold text-[#0E1015] leading-snug line-clamp-1">
                      {item.title}
                    </p>
                    <p className="font-num text-[11px] text-[#8C92A0] mt-1">{item.dateLabel}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Album Request Queue */}
        <section>
          <SectionHeading
            title="留影执行记录"
            meta="事件结束后执行 · 超配额不造图"
          />

          <div className="space-y-2.5">
            {requests.map((req) => (
              <div key={req.id} className="card-soft rounded-[22px] p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[14px] font-semibold text-[#0E1015]">{req.eventTitle}</p>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                      req.status === '已跳过'
                        ? 'bg-[#FFE2DD] text-[#D9483B]'
                        : 'bg-[#F2F3F6] text-[#525866]'
                    }`}
                  >
                    {req.status}
                  </span>
                </div>
                <p className="text-[11px] text-[#8C92A0] mt-1">
                  {req.triggerType} · {req.dateLabel}
                </p>
                <p className="text-[12.5px] text-[#525866] mt-1.5 leading-relaxed">{req.reason}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Editorial Provenance Sheet */}
      <BottomSheet
        open={Boolean(selectedAsset)}
        onClose={() => setSelectedAsset(null)}
        title={selectedAsset?.title ?? ''}
        subtitle={
          selectedAsset
            ? `${selectedAsset.dateLabel} · ${selectedAsset.city} · ${selectedAsset.sourceBadge}`
            : undefined
        }
      >
        {selectedAsset && (
          <div className="space-y-4">
            <div className="rounded-[22px] overflow-hidden shadow-sm">
              <AtmosphericPhotoPlate scene={selectedAsset.visualScene} heightClass="h-52" />
            </div>

            <p className="text-[14px] text-[#0E1015] leading-[1.7]">{selectedAsset.caption}</p>

            <div className="bg-[#F2F3F6] rounded-[20px] p-4 space-y-2.5 text-[13px]">
              <div className="flex justify-between gap-4">
                <span className="text-[#8C92A0] shrink-0">图源标识</span>
                <span className="text-[#2563EB] font-semibold">{selectedAsset.sourceBadge}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#8C92A0] shrink-0">关联事件</span>
                <span className="text-[#0E1015] text-right font-medium">
                  {selectedAsset.linkedEventTitle}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#8C92A0] shrink-0">归属回忆集</span>
                <span className="text-[#525866] text-right">
                  {selectedAsset.collectionKeys.join('、')}
                </span>
              </div>
              <div className="pt-1 border-t border-[#E5E7EB]">
                <span className="text-[11px] text-[#8C92A0] block">出处与合规说明</span>
                <span className="text-[12.5px] text-[#525866] leading-relaxed block mt-0.5">
                  {selectedAsset.provenanceDetail}
                </span>
              </div>
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
