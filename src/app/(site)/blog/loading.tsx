export default function BlogLoading() {
  return (
    <div className="pt-16 animate-pulse">
      <div className="bg-surface py-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="h-3 w-20 bg-surface-2 rounded mb-4" />
          <div className="h-12 w-64 bg-surface-2 rounded mb-4" />
          <div className="h-4 w-80 bg-surface-2 rounded" />
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="rounded-xl bg-surface overflow-hidden">
              <div className="aspect-[16/9] bg-surface-2" />
              <div className="p-6 space-y-3">
                <div className="h-3 w-20 bg-surface-2 rounded" />
                <div className="h-5 w-full bg-surface-2 rounded" />
                <div className="h-4 w-3/4 bg-surface-2 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
