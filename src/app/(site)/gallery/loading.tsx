export default function GalleryLoading() {
  return (
    <div className="min-h-screen bg-background pt-16 animate-pulse">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 pt-12 pb-6">
        <div className="h-3 w-20 bg-surface-2 rounded mb-3" />
        <div className="h-10 w-48 bg-surface-2 rounded mb-3" />
        <div className="h-3 w-32 bg-surface-2 rounded" />
      </div>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-3 p-4 md:p-6">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="break-inside-avoid rounded-xl bg-surface-2 mb-3"
            style={{ aspectRatio: i % 3 === 0 ? '3/4' : '16/10' }}
          />
        ))}
      </div>
    </div>
  )
}
