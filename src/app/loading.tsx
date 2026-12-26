export default function Loading() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-navy px-6"
      role="status"
      aria-label="Loading StackNova"
    >
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 rounded-full border-2 border-line-strong" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-purple-electric border-r-gold" />
      </div>
      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.26em] text-text-secondary">
        Loading StackNova
      </p>
    </div>
  );
}
