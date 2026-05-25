import { Sparkles } from 'lucide-react';

interface InstructorToastProps {
  message: string;
  onDismiss: () => void;
}

export const InstructorToast: React.FC<InstructorToastProps> = ({
  message,
  onDismiss,
}) => (
  <div
    className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#181930] border border-[#00E5A3]/40 shadow-lg shadow-[#00E5A3]/10 max-w-md animate-fade-in"
    role="status"
  >
    <Sparkles className="w-5 h-5 text-[#00E5A3] shrink-0" />
    <p className="text-sm font-semibold text-white">{message}</p>
    <button
      type="button"
      onClick={onDismiss}
      className="text-[#A0A4C0] hover:text-white text-xs font-bold ml-2 shrink-0"
    >
      OK
    </button>
  </div>
);
