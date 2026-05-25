import { Info } from 'lucide-react';

interface AiDisclaimerProps {
  compact?: boolean;
  className?: string;
}

export const AiDisclaimer: React.FC<AiDisclaimerProps> = ({
  compact = false,
  className = '',
}) => (
  <p
    className={`flex items-start gap-2 text-[#A0A4C0] ${
      compact ? 'text-[10px] leading-snug' : 'text-xs leading-relaxed'
    } ${className}`}
  >
    <Info className={`shrink-0 text-[#FF7A00] ${compact ? 'w-3 h-3 mt-0.5' : 'w-4 h-4 mt-0.5'}`} />
    <span>
      Simulated AI instructor for demo purposes only. Voice and video are AI-generated
      placeholders and are not affiliated with, endorsed by, or spoken by any real person.
    </span>
  </p>
);
