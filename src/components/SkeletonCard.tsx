export default function SkeletonCard() {
  return (
    <div
      className="rounded-xl border bg-white overflow-hidden"
      style={{ borderColor: 'var(--color-border-light)', boxShadow: 'var(--shadow-card)' }}
    >
      <div className="p-5">
        {/* 公司名称 */}
        <div className="flex items-center gap-3 mb-3">
          <div className="skeleton h-5 w-36 rounded-md" />
          <div className="skeleton h-5 w-14 rounded-full" />
        </div>

        {/* 雷点标签 */}
        <div className="flex gap-1.5 mb-3">
          <div className="skeleton h-6 w-16 rounded-full" />
          <div className="skeleton h-6 w-16 rounded-full" />
        </div>

        {/* 描述 */}
        <div className="space-y-2">
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-3/4" />
        </div>
      </div>

      {/* 底部 */}
      <div className="flex items-center justify-between px-5 py-2.5 border-t" style={{ borderColor: 'var(--color-border-light)', background: 'var(--color-bg)' }}>
        <div className="flex gap-3">
          <div className="skeleton h-4 w-16" />
          <div className="skeleton h-4 w-24" />
        </div>
        <div className="skeleton h-4 w-20" />
      </div>
    </div>
  )
}
