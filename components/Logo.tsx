export default function Logo({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Arrow going right, arrow going left — overcorrection */}
      <path d="M4 14 L16 20 L4 26" stroke="#ff6b35" strokeWidth="3" strokeLinejoin="round" fill="none"/>
      <path d="M36 14 L24 20 L36 26" stroke="#35b5ff" strokeWidth="3" strokeLinejoin="round" fill="none"/>
      <line x1="16" y1="20" x2="24" y2="20" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="2 2"/>
    </svg>
  )
}
