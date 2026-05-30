export default function Loading() {
  return (
    <div className="min-h-screen bg-background animate-pulse">
      <div className="h-screen bg-surface-2" />
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-20">
        <div className="h-4 w-24 bg-surface-2 rounded mb-4" />
        <div className="h-12 w-2/3 bg-surface-2 rounded mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-[4/3] bg-surface-2 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  )
}
