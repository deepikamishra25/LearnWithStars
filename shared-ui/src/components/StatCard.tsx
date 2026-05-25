interface StatCardProps {
  label: string;
  value: number | string;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value }) => (
  <div className="bg-[#181930] border border-zinc-800/60 rounded-2xl p-6">
    <p className="text-sm text-[#A0A4C0]">{label}</p>
    <p className="text-3xl font-bold text-white mt-2">{value}</p>
  </div>
);
