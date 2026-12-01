/** Suspense fallback shown while an admin page's session/data resolves. */
export function PanelFallback() {
  return (
    <p
      role="status"
      className="border-4 border-soot p-6 font-display text-2xl tracking-widest uppercase"
    >
      Загрузка… / Loading
    </p>
  );
}
