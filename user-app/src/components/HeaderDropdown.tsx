import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export interface HeaderDropdownItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread?: boolean;
}

interface HeaderDropdownProps {
  title: string;
  items: HeaderDropdownItem[];
  emptyLabel: string;
  onClose: () => void;
  anchorRef: React.RefObject<HTMLElement | null>;
}

export const HeaderDropdown: React.FC<HeaderDropdownProps> = ({
  title,
  items,
  emptyLabel,
  onClose,
  anchorRef,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        panelRef.current?.contains(target) ||
        anchorRef.current?.contains(target)
      ) {
        return;
      }
      onClose();
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose, anchorRef]);

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label={title}
      className="absolute right-0 top-full mt-2 w-80 sm:w-96 max-h-[min(24rem,70vh)] overflow-hidden rounded-2xl bg-[#181930] border border-zinc-800/60 shadow-2xl shadow-black/40 z-50 flex flex-col"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800/50 shrink-0">
        <h3 className="text-sm font-bold text-white">{title}</h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-[#1E2040] text-[#A0A4C0] hover:text-white"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <ul className="overflow-y-auto flex-grow divide-y divide-zinc-800/40">
        {items.length === 0 ? (
          <li className="px-4 py-8 text-center text-xs text-[#A0A4C0]">{emptyLabel}</li>
        ) : (
          items.map((item) => (
            <li
              key={item.id}
              className={`px-4 py-3 hover:bg-[#1E2040]/60 transition-colors ${
                item.unread ? 'bg-[#1E2040]/30' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-white leading-snug">{item.title}</p>
                {item.unread && (
                  <span className="shrink-0 w-2 h-2 rounded-full bg-[#FF4B91] mt-1.5" />
                )}
              </div>
              <p className="text-xs text-[#A0A4C0] mt-1 leading-relaxed">{item.body}</p>
              <p className="text-[10px] text-zinc-500 mt-1.5">{item.time}</p>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};
