interface PillProps {
  children: React.ReactNode;
  className?: string;
}

export default function Pill({ children, className = "" }: PillProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[999px] bg-white/80 border border-border px-4 py-1.5 text-[13px] font-medium text-ink backdrop-blur-sm ${className}`}
    >
      {children}
    </span>
  );
}
