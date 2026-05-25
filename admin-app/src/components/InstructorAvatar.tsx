import React from 'react';
import {
  Trophy,
  Code2,
  Zap,
  Clapperboard,
  Landmark,
  GraduationCap,
  type LucideIcon,
} from 'lucide-react';
import type { ProfessionIconId } from '../data/mockData';

const ICON_MAP: Record<ProfessionIconId, LucideIcon> = {
  trophy: Trophy,
  code: Code2,
  zap: Zap,
  film: Clapperboard,
  landmark: Landmark,
};

interface InstructorAvatarProps {
  icon: ProfessionIconId;
  accentColor: string;
  size?: 'sm' | 'md';
}

export const InstructorAvatar: React.FC<InstructorAvatarProps> = ({
  icon,
  accentColor,
  size = 'md',
}) => {
  const Icon = ICON_MAP[icon] ?? GraduationCap;
  const sizeClass =
    size === 'sm'
      ? 'w-10 h-10 rounded-xl [&_svg]:w-5 [&_svg]:h-5'
      : 'w-12 h-12 rounded-full [&_svg]:w-6 [&_svg]:h-6';

  return (
    <div
      className={`shrink-0 flex items-center justify-center border ${sizeClass}`}
      style={{
        backgroundColor: `${accentColor}22`,
        borderColor: `${accentColor}55`,
        color: accentColor,
      }}
      aria-hidden
    >
      <Icon strokeWidth={2.25} />
    </div>
  );
};
