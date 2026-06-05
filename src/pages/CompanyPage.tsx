import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '@/services/api'
import type { WarningRecord } from '@/types'
import { WARNING_TYPE_COLORS, INDUSTRY_COLORS } from '@/types'
import SkeletonCard from '@/components/SkeletonCard'

export default function CompanyPage() {
  const { name } = useParams<{ name: string }>()
  const [records, setRecords] = useState<WarningRecord[]>([])
  const [loading, setLoading] = useState(true)
  const decodedName = decodeURIComponent(name || '')

  useEffect(() => {
    if (!decodedName) return
    setLoading(true)
    api.getList({ keyword: decodedName })
      .then(res => {
        if (res.success && res.data) {
          setRecords(res.data.records)
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [decodedName])

  return (
    <div className="animate-in">
      {/* 面包屑 */}
      <div className="flex items-center gap-2 text-xs mb-4" style={{ color: 'var(--color-text-muted)' }}>
        <Link to="/" className="no-underline hover:underline" style={{ color: 'var(--color-text-muted)' }}>广场</Link>
        <span>/</span>
        <span style={{ color: 'var(--color-text-primary)' }}>{decodedName}</span>
      </div>

      {/* 公司标题 */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
            {decodedName}
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
            {loading ? '加载中...' : `共 ${records.length} 条避雷记录`}
          </p>
        </div>
        <Link
          to="/report"
          className="inline-flex items-center gap-1 px-4 py-2 rounded-lg text-xs font-medium text-white no-underline transition-all hover:opacity-90"
          style={{ background: 'var(--color-primary)' }}
        >
          填报
        </Link>
      </div>

      {/* 避雷记录列表 */}
      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 2 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : records.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
            暂无避雷记录
          </h3>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            目前没有关于这家公司的避雷信息，可能是一家好公司!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {records.map((record, idx) => (
            <div key={record.id} className="animate-in" style={{ animationDelay: `${idx * 0.05}s`, opacity: 0 }}>
              <CompanyRecordCard record={record} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function CompanyRecordCard({ record }: { record: WarningRecord }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = record.description.length > 150

  return (
    <div
      className="rounded-xl border bg-white p-5 card-hover"
      style={{ borderColor: 'var(--color-border-light)', boxShadow: 'var(--shadow-card)' }}
    >
      {/* 头部：标签 */}
      <div className="flex flex-wrap items-center gap-2 mb-3">
        {record.industry && (
          <span
            className="tag-pill"
            style={{
              background: (INDUSTRY_COLORS[record.industry] || INDUSTRY_COLORS['其他']).bg,
              color: (INDUSTRY_COLORS[record.industry] || INDUSTRY_COLORS['其他']).text,
            }}
          >
            {record.industry}
          </span>
        )}
        {record.warningTypes.map(wt => (
          <span
            key={wt}
            className="tag-pill"
            style={{
              background: (WARNING_TYPE_COLORS[wt] || WARNING_TYPE_COLORS['其他']).bg,
              color: (WARNING_TYPE_COLORS[wt] || WARNING_TYPE_COLORS['其他']).text,
              border: `1px solid ${(WARNING_TYPE_COLORS[wt] || WARNING_TYPE_COLORS['其他']).border}`,
            }}
          >
            {wt}
          </span>
        ))}
      </div>

      {/* 描述 */}
      <div className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-primary)' }}>
        {isLong && !expanded ? record.description.slice(0, 150) + '...' : record.description}
        {isLong && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="ml-2 text-xs font-medium no-underline transition-colors"
            style={{ color: 'var(--color-primary)' }}
          >
            {expanded ? '收起' : '展开全文'}
          </button>
        )}
      </div>

      {/* 截图证据 */}
      {record.attachments && record.attachments.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-medium mb-2" style={{ color: 'var(--color-text-secondary)' }}>截图证据</p>
          <div className="flex flex-wrap gap-2">
            {record.attachments.map((att, idx) => (
              <a
                key={idx}
                href={att.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-20 h-20 rounded-lg overflow-hidden border"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <img
                  src={att.url}
                  alt={att.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* 底部信息 */}
      <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: 'var(--color-border-light)' }}>
        <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--color-text-muted)' }}>
          {record.city && <span>📍 {record.city}</span>}
          {record.department && <span>🏢 {record.department}</span>}
          {record.incidentDate && <span>📅 {record.incidentDate}</span>}
        </div>
        <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--color-text-muted)' }}>
          <span>👤 {record.author || '匿名'}</span>
          <span className="flex items-center gap-1">
            👍 {record.likes}
          </span>
        </div>
      </div>
    </div>
  )
}
