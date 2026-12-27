interface StatBoxProps {
  icon: React.ElementType;
  label: string;
  value: number;
  color: 'yellow' | 'blue' | 'green';
}

export function StatBox({ icon: Icon, label, value, color }: StatBoxProps) {
  const colors = {
    yellow: 'bg-yellow-500/20 text-yellow-400',
    blue: 'bg-blue-500/20 text-blue-400',
    green: 'bg-green-500/20 text-green-400'
  };

  return (
    <div className="stat-box">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${colors[color]}`}>
          <Icon className="w-5 h-5"/>
        </div>
        <div>
          <p className="text-gray-400 text-sm">{label}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
        </div>
      </div>
    </div>
  );
}