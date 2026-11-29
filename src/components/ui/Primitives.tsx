import React, { useEffect } from 'react';
import { ChevronLeft, X } from 'lucide-react';

interface SubPageHeaderProps {
  title: string;
  subtitle?: string;
  onBack: () => void;
  rightAction?: React.ReactNode;
}

export function SubPageHeader({ title, subtitle, onBack, rightAction }: SubPageHeaderProps) {
  return (
    <header className="sticky top-0 z-20 bg-[#F2F3F6]/85 backdrop-blur-xl px-4 pt-3 pb-2.5">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="返回上一页"
          className="h-10 w-10 rounded-full bg-[#FFFFFF] flex items-center justify-center text-[#0E1015] shadow-[0_4px_14px_rgba(15,23,42,0.06)] active:scale-95 transition-transform shrink-0"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2} />
        </button>

        <div className="flex-1 min-w-0 text-center px-1">
          <h1 className="text-[16px] font-semibold text-[#0E1015] tracking-tight truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[11px] text-[#8C92A0] truncate leading-tight mt-0.5">{subtitle}</p>
          )}
        </div>

        <div className="min-w-[40px] flex items-center justify-end shrink-0">
          {rightAction ?? <span className="w-10" />}
        </div>
      </div>
    </header>
  );
}

interface SectionHeadingProps {
  title: string;
  meta?: string;
  action?: React.ReactNode;
}

export function SectionHeading({ title, meta, action }: SectionHeadingProps) {
  return (
    <div className="flex items-baseline justify-between gap-3 mb-3 px-0.5">
      <div className="flex items-baseline gap-2 min-w-0">
        <h2 className="text-[14px] font-semibold text-[#0E1015] tracking-tight whitespace-nowrap">
          {title}
        </h2>
        {meta && <span className="text-[11px] text-[#8C92A0] truncate">{meta}</span>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center md:items-center p-0 md:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-[#0E1015]/35 backdrop-blur-[3px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-[420px] max-h-[84vh] bg-[#FFFFFF]/95 backdrop-blur-xl rounded-t-[28px] md:rounded-[28px] shadow-[0_24px_60px_rgba(14,16,21,0.18)] border border-white flex flex-col animate-sheet-up overflow-hidden">
        <div className="pt-3 pb-1.5 flex justify-center md:hidden">
          <div className="w-10 h-1 rounded-full bg-[#D7DBE3]" />
        </div>
        <div className="flex items-start justify-between gap-3 px-5 pt-2 md:pt-5 pb-3.5">
          <div className="min-w-0">
            <h3 className="text-[17px] font-semibold text-[#0E1015] tracking-tight leading-snug">
              {title}
            </h3>
            {subtitle && (
              <p className="text-[12px] text-[#8C92A0] mt-0.5 leading-normal">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭"
            className="h-9 w-9 rounded-full bg-[#F2F3F6] flex items-center justify-center text-[#525866] hover:text-[#0E1015] shrink-0"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-5 text-[14px] text-[#0E1015]">
          {children}
        </div>

        {footer && (
          <div className="px-5 py-4 bg-[#F7F8FA]/90 border-t border-[#ECEEF2]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  variant?: 'folder' | 'spark' | 'calendar';
  action?: React.ReactNode;
}

/**
 * Light volumetric glass orb empty state inspired by reference #2
 */
export function EmptyState({
  title,
  description,
  variant = 'folder',
  action,
}: EmptyStateProps) {
  return (
    <div className="relative pt-10 pb-8 px-6 text-center rounded-[26px] bg-[#FFFFFF]/70 border border-dashed border-[#D6DBE4]">
      {/* Luminous frosted volumetric orb */}
      <div className="relative w-20 h-20 mx-auto mb-5 flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full blur-xl opacity-55"
          style={{
            background:
              variant === 'spark'
                ? 'radial-gradient(circle, #60A5FA 0%, #BFDBFE 55%, transparent 75%)'
                : 'radial-gradient(circle, #3B82F6 0%, #93C5FD 55%, transparent 75%)',
          }}
          aria-hidden="true"
        />
        <div className="relative w-[74px] h-[74px] rounded-full bg-gradient-to-b from-white via-[#F1F5FD] to-[#DCE8FA] border border-white shadow-[0_14px_28px_-8px_rgba(37,99,235,0.28),inset_0_2px_4px_rgba(255,255,255,0.95)] flex items-center justify-center">
          {variant === 'folder' && (
            <svg viewBox="0 0 40 40" className="w-9 h-9 drop-shadow-[0_6px_10px_rgba(37,99,235,0.32)]" aria-hidden="true">
              <defs>
                <linearGradient id="emptyFolderGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#1D4ED8" />
                </linearGradient>
              </defs>
              <path
                d="M6 12C6 9.8 7.8 8 10 8H16.2C17.3 8 18.3 8.5 19 9.4L20.6 11.4H30C32.2 11.4 34 13.2 34 15.4V27.6C34 29.8 32.2 31.6 30 31.6H10C7.8 31.6 6 29.8 6 27.6V12Z"
                fill="url(#emptyFolderGrad)"
              />
              <rect x="13" y="18.5" width="14" height="2.4" rx="1.2" fill="rgba(255,255,255,0.9)" />
              <rect x="18.8" y="13.5" width="2.4" height="12.4" rx="1.2" fill="rgba(255,255,255,0.9)" />
            </svg>
          )}
          {variant === 'spark' && (
            <svg viewBox="0 0 40 40" className="w-9 h-9 drop-shadow-[0_6px_10px_rgba(37,99,235,0.32)]" aria-hidden="true">
              <defs>
                <linearGradient id="emptySparkGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>
              <path
                d="M20 6L23.5 16.5L34 20L23.5 23.5L20 34L16.5 23.5L6 20L16.5 16.5L20 6Z"
                fill="url(#emptySparkGrad)"
              />
            </svg>
          )}
          {variant === 'calendar' && (
            <svg viewBox="0 0 40 40" className="w-9 h-9 drop-shadow-[0_6px_10px_rgba(14,16,21,0.24)]" aria-hidden="true">
              <defs>
                <linearGradient id="emptyCalGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#1E3A8A" />
                </linearGradient>
              </defs>
              <rect x="7" y="10" width="26" height="22" rx="6" fill="url(#emptyCalGrad)" />
              <rect x="7" y="15.5" width="26" height="1.5" fill="rgba(255,255,255,0.35)" />
              <circle cx="15" cy="23.5" r="2" fill="#FFFFFF" />
              <circle cx="20" cy="23.5" r="2" fill="rgba(255,255,255,0.6)" />
              <circle cx="25" cy="23.5" r="2" fill="rgba(255,255,255,0.35)" />
            </svg>
          )}
        </div>
      </div>

      <p className="text-[16px] font-semibold text-[#0E1015] tracking-tight">{title}</p>
      <p className="text-[13px] text-[#7A8190] mt-2 leading-relaxed max-w-[260px] mx-auto">
        {description}
      </p>
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}

interface ErrorNoticeProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function ErrorNotice({ title, description, actionLabel, onAction }: ErrorNoticeProps) {
  return (
    <div className="p-5 card-soft rounded-[24px] relative overflow-hidden">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[14px] font-semibold text-[#0E1015]">{title}</p>
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#FFE2DD] text-[#D9483B] shrink-0">
          已降级
        </span>
      </div>
      <p className="text-[13px] text-[#525866] mt-2 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 min-h-[40px] px-4 rounded-full text-[13px] font-medium text-[#FFFFFF] bg-[#0E1015] hover:bg-[#222631] active:scale-[0.98] transition-all"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function SkeletonRows({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="加载中">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="p-5 card-soft rounded-[22px] animate-pulse">
          <div className="h-3.5 w-2/5 bg-[#E6E8EE] rounded-full" />
          <div className="h-3 w-4/5 bg-[#EFF1F5] rounded-full mt-3" />
          <div className="h-3 w-1/3 bg-[#EFF1F5] rounded-full mt-2" />
        </div>
      ))}
    </div>
  );
}

interface ToastProps {
  message: string | null;
}

export function ToastBanner({ message }: ToastProps) {
  if (!message) return null;
  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 bg-[#0E1015] text-[#FFFFFF] text-[13px] font-medium rounded-full shadow-[0_12px_28px_rgba(14,16,21,0.24)] whitespace-nowrap animate-view-in pointer-events-none">
      {message}
    </div>
  );
}
