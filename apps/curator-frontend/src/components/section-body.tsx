export default function SectionBody({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-5 w-full flex-grow-0 flex-shrink-0">
      {/* Title */}
      <h2 className="w-full medium-title flex items-center text-dark-text flex-grow-0">{title}</h2>

      {/* Custom content (optional) */}
      {children && <div className="w-full">{children}</div>}
    </div>
  );
}
