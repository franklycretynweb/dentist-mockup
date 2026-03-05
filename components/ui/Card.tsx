interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-card rounded-[18px] border border-border overflow-hidden shadow-[0_8px_24px_rgba(20,19,18,0.06)] ${className}`}
    >
      {children}
    </div>
  );
}
