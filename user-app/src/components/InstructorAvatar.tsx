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
  icon: ProfessionIconId | undefined;
  accentColor: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<InstructorAvatarProps['size']>, string> = {
  xs: 'w-5 h-5 rounded-full [&_svg]:w-2.5 [&_svg]:h-2.5',
  sm: 'w-10 h-10 rounded-xl [&_svg]:w-5 [&_svg]:h-5',
  md: 'w-14 h-14 rounded-full [&_svg]:w-7 [&_svg]:h-7',
  lg: 'w-20 h-20 rounded-2xl [&_svg]:w-10 [&_svg]:h-10',
  xl: 'w-24 h-24 rounded-2xl [&_svg]:w-12 [&_svg]:h-12',
};

export const InstructorAvatar: React.FC<InstructorAvatarProps> = ({
  icon,
  accentColor,
  size = 'md',
  className = '',
}) => {
  const Icon = ICON_MAP[icon ?? 'code'] ?? GraduationCap;

  return (
    <div
      className={`shrink-0 flex items-center justify-center border border-zinc-800/60 ${SIZE_CLASSES[size]} ${className}`}
      style={{
        backgroundColor: `${accentColor}22`,
        borderColor: `${accentColor}55`,
        color: accentColor,
      }}
      aria-hidden
    >
      <Icon className="text-current" strokeWidth={2.25} />
    </div>
  );
};
