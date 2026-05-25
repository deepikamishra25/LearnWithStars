import { X, Star, Check } from 'lucide-react';
import type { AI_Teacher } from '../data/mockData';
import { InstructorAvatar } from './InstructorAvatar';

interface SwitchInstructorModalProps {
  celebrities: AI_Teacher[];
  activeCelebrityId: string;
  onSelect: (celebrityId: string) => void;
  onClose: () => void;
}

export const SwitchInstructorModal: React.FC<SwitchInstructorModalProps> = ({
  celebrities,
  activeCelebrityId,
  onSelect,
  onClose,
}) => (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4"
    role="dialog"
    aria-modal="true"
    aria-labelledby="switch-instructor-title"
  >
    <div className="bg-[#181930] border border-zinc-700 rounded-2xl w-full max-w-lg max-h-[85vh] overflow-hidden flex flex-col shadow-2xl">
      <div className="flex items-center justify-between p-4 border-b border-zinc-800">
        <div>
          <h2 id="switch-instructor-title" className="text-lg font-bold text-white">
            Switch Instructor
          </h2>
          <p className="text-xs text-[#A0A4C0] mt-0.5">
            Same lesson — new AI voice & video presentation
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-[#1E2040] text-[#A0A4C0] hover:text-white"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 overflow-y-auto space-y-2">
        {celebrities.map((c) => {
          const isActive = c.id === activeCelebrityId;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelect(c.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
                isActive
                  ? 'bg-[#1E2040] scale-[1.01]'
                  : 'bg-[#12132A] border-zinc-800/60 hover:bg-[#1E2040] hover:border-zinc-600'
              }`}
              style={
                isActive
                  ? {
                      borderColor: `${c.accentColor}99`,
                      boxShadow: `0 0 16px ${c.accentColor}30`,
                    }
                  : undefined
              }
            >
              <InstructorAvatar
                icon={c.professionIcon}
                accentColor={c.accentColor}
                size="sm"
              />
              <div className="flex-grow min-w-0">
                <p className="font-bold text-white text-sm truncate">{c.name}</p>
                <p className="text-[10px] text-[#A0A4C0] truncate">{c.role}</p>
                <div className="flex items-center gap-1 mt-1 text-[#FFD600] text-[10px] font-bold">
                  <Star className="w-3 h-3 fill-[#FFD600]" />
                  {c.rating.toFixed(2)}
                </div>
              </div>
              {isActive && (
                <span
                  className="flex items-center gap-1 text-[10px] font-bold uppercase shrink-0"
                  style={{ color: c.accentColor }}
                >
                  <Check className="w-4 h-4" />
                  Active
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="p-4 border-t border-zinc-800 bg-[#12132A]/50">
        <p className="text-[10px] text-zinc-500 text-center">
          Tip: Try Virat for CSS, Salman for MERN — each uses a different demo video.
        </p>
      </div>
    </div>
  </div>
);
