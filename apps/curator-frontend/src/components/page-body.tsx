export default function PageBody({
  icon,
  title,
  children,
}: {
  icon?: React.ReactNode;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-8 w-full flex-grow-0 flex-shrink-0">
      <div className="flex flex-row items-center gap-3 main-title text-dark-text">
        {icon}
        {title}
      </div>
      {children && <div className="w-full">{children}</div>}
    </div>
  );
}
