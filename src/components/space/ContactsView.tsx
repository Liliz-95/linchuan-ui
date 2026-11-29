import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { ContactProfile } from '../../types/life';
import { DEMO_NOTICE } from '../../data/demoData';
import { SubPageHeader } from '../ui/Primitives';

interface ContactsViewProps {
  contacts: ContactProfile[];
  onBack: () => void;
}

export function ContactsView({ contacts, onBack }: ContactsViewProps) {
  const [expandedId, setExpandedId] = useState<string | null>(contacts[0]?.id ?? null);

  return (
    <div className="min-h-full bg-[#F2F3F6] animate-slide-in">
      <SubPageHeader
        title="人物关系"
        subtitle={`轻量关系与事件关联 · ${DEMO_NOTICE}`}
        onBack={onBack}
      />

      <div className="px-4 py-4 pb-12 space-y-3">
        {contacts.map((person, index) => {
          const isOpen = expandedId === person.id;
          const isHighlight = index === 0 || index === 3;
          return (
            <div key={person.id} className="card-soft rounded-[24px] p-4">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : person.id)}
                className="w-full text-left flex items-center gap-3.5"
              >
                <div
                  className={`h-11 w-11 rounded-full flex items-center justify-center text-[15px] font-semibold shrink-0 ${
                    isHighlight
                      ? 'bg-[#0E1015] text-white'
                      : 'bg-[#F2F3F6] text-[#0E1015]'
                  }`}
                >
                  {person.name.slice(0, 1)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[15.5px] font-semibold text-[#0E1015]">{person.name}</p>
                    <span className="px-2 py-0.5 rounded-full bg-[#F2F3F6] text-[11px] font-medium text-[#525866]">
                      {person.relation}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#8C92A0] mt-1 truncate">{person.roleDesc}</p>
                  <p className="text-[11px] text-[#989FA9] mt-0.5">最近联系：{person.lastContact}</p>
                </div>

                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#8C92A0] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#8C92A0] shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="mt-4 pt-3.5 border-t border-[#F0F1F5] space-y-3 text-[13px] animate-view-in">
                  <div>
                    <p className="text-[11px] text-[#8C92A0]">共同话题与兴趣</p>
                    <p className="text-[#0E1015] mt-0.5">{person.sharedInterests}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#8C92A0] mb-1.5">近期关联事件</p>
                    <div className="space-y-2">
                      {person.recentEvents.map((ev, idx) => (
                        <div key={idx} className="p-3 bg-[#F7F8FA] rounded-[16px]">
                          <p className="text-[11px] text-[#8C92A0] font-num">{ev.date}</p>
                          <p className="text-[#0E1015] mt-0.5 leading-relaxed">{ev.summary}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        <p className="text-[11px] text-[#8C92A0] px-1 pt-1 leading-relaxed">
          人物关系仅保存与日常活动关联的摘要记录，不提供模拟即时通讯、多 NPC 聊天或真实通讯录访问。
        </p>
      </div>
    </div>
  );
}
