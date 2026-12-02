/** Keep loading announced once, with the placeholder shapes out of the accessibility tree. */
export function LoadingSkeleton({ label, cards = false }: { label: string; cards?: boolean }) {
  return <div role="status">
    <span className="sr-only">{label}</span>
    <div className={cards ? 'loading-skeleton loading-skeleton-cards grid6' : 'loading-skeleton'} aria-hidden="true">
      {Array.from({ length: cards ? 4 : 3 }, (_, index) => <div className="loading-skeleton-item" key={index}>
        <span className="loading-skeleton-cover" />
        <span className="loading-skeleton-copy"><span /><span /></span>
      </div>)}
    </div>
  </div>
}
