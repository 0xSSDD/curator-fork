interface EditorsDashboardCardProps {
  icon: React.ReactNode;
  title: string;
  counter: string | number;
}

export default function EditorsDashboardCard({ icon, title, counter }: EditorsDashboardCardProps) {
  return (
    <div
      className="flex flex-row justify-between items-center
      sm:flex-col sm:justify-center sm:items-center
      gap-2.5 px-5 pt-5 pb-[18px] h-auto
      bg-accent-purple-bg rounded-[16px]"
    >
      {/* Info row */}
      <div className="flex flex-row items-center gap-1.5">
        {icon}

        <span className="items-center text-dark-text tag-text">{title}</span>
      </div>

      {/* Main number */}
      <div className="medium-title items-center justify-center text-dark-text text-center">{counter}</div>
    </div>
  );
}
