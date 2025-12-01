export default function PageBody({
  icon,
  title,
  children,
  rightHeaderContent,
}: {
  icon?: React.ReactNode;
  title: React.ReactNode;
  children: React.ReactNode;
  rightHeaderContent?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-8 w-full grow-0 shrink-0 max-w-5xl">
      <div className="flex flex-row justify-between items-center w-full">
        <div className="flex flex-row items-center gap-3 main-title text-dark-text">
          {icon}
          {title}
        </div>
        {rightHeaderContent && <div>{rightHeaderContent}</div>}
      </div>
      {children && <div className="w-full">{children}</div>}
    </div>
  );
}
