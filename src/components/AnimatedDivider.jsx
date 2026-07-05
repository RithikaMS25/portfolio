/**
 * A thin horizontal line with a small pulsing dot at its center —
 * the recurring "system" accent used between content blocks.
 */
export default function AnimatedDivider({ className = '', color = 'bg-rust' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-white/15" />
      <span className={`divider-dot h-1.5 w-1.5 rounded-full ${color}`} />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-white/15 to-white/15" />
    </div>
  );
}
