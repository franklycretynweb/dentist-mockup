import { SVGProps } from "react";

export function ToothIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 20.5c-1.5 0-2.5-1.5-3-3l-1.5-6a4.5 4.5 0 0 1 9 0l-1.5 6c-.5 1.5-1.5 3-3 3z" />
      <path d="M7.5 11.5c-2.5 0-4.5-2-4.5-4.5S5 2.5 7.5 2.5a4.5 4.5 0 0 1 4.5 4.5" />
      <path d="M16.5 11.5c2.5 0 4.5-2 4.5-4.5S19 2.5 16.5 2.5a4.5 4.5 0 0 0-4.5 4.5" />
      <path d="M12 7v4" />
    </svg>
  );
}

export function ShineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <path d="M6.3 6.3l11.4 11.4" />
      <path d="M6.3 17.7l11.4-11.4" />
      <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.2" />
    </svg>
  );
}

export function ShieldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

// Circular Text Badge (pieczęć na zdjęcia)
export function CircularBadge({ text, className }: { text: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_15s_linear_infinite]">
        <path
          id="circlePath"
          d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
          fill="transparent"
        />
        <text className="text-[12px] font-medium uppercase tracking-[0.2em] fill-current">
          <textPath href="#circlePath" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      {/* Wewnętrzny kwiatek/gwiazdka */}
      <div className="absolute inset-0 flex items-center justify-center">
        <ShineIcon className="w-6 h-6" />
      </div>
    </div>
  );
}
