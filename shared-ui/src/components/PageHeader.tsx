import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  action?: ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, action }) => (
  <div className="flex items-center justify-between gap-4">
    <h1 className="text-3xl font-bold text-white">{title}</h1>
    {action}
  </div>
);
