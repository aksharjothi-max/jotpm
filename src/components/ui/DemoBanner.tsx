export function DemoBanner({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="note"
      className="border-b border-gold/40 bg-gold/10 px-4 py-3 text-center text-sm text-gold"
    >
      {children}
    </div>
  );
}
