import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import type { WarningRecord } from '@/types'
import { WARNING_TYPE_COLORS, INDUSTRY_COLORS } from '@/types'

export default function WarningCard({ record }: { record: WarningRecord }) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(record.likes)
  const [expanded, setExpanded] = useState(false)
  const isLong = record.description.length > 120

  const handleLike = () => {
    setLiked(prev => !prev)
    setLikeCount(prev => prev + (liked ? -1 : 1))
  }

  return (
    <Link
      to={`/company/${encodeURIComponent(record.companyName)}`}
      className="block rounded-xl border bg-white overflow-hidden card-hover no-underline"
      style={{ borderColor: 'var(--color-border-light)', boxShadow: 'var(--shadow-card)' }}
    >
      {/* 头部 */}
      <div className="p-5">
        {/* 公司名称 + 行业 */}
        <div className="flex items-start justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <h3
              className="text-base font-bold"
              style={{ color: 'var(--color-text-primary)' }}
            >
              {record.companyName}
            </h3>
            {record.industry && (
              <span
                className="tag-pill text-[11px]"
                style={{
                  background: (INDUSTRY_COLORS[record.industry] || INDUSTRY_COLORS['其他']).bg,
                  color: (INDUSTRY_COLORS[record.industry] || INDUSTRY_COLORS['其他']).text,
                }}
              >
                {record.industry}
              </span>
            )}
          </div>
          <div
            className="flex items-center gap-1 text-xs px-2 py-1 rounded-lg"
            style={{ background: 'var(--color-primary-ghost)', color: 'var(--color-primary)' }}
          >
            👍 {likeCount}
          </div>
        </div>

        {/* 雷点标签 */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {record.warningTypes.map(wt => (
            <span
              key={wt}
              className="tag-pill text-[11px]"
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
        <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
          {isLong && !expanded ? record.description.slice(0, 120) + '...' : record.description}
          {isLong && (
            <button
              onClick={e => {
                e.preventDefault()
                e.stopPropagation()
                setExpanded(!expanded)
              }}
              className="ml-1 text-xs font-medium no-underline"
              style={{ color: 'var(--color-primary)' }}
            >
              {expanded ? '收起' : '展开'}
            </button>
          )}
        </p>

        {/* 截图缩略图 */}
        {record.attachments && record.attachments.length > 0 && (
          <div className="flex gap-2 mt-3">
            {record.attachments.slice(0, 3).map((att, idx) => (
              <div
                key={idx}
                className="w-16 h-16 rounded-lg overflow-hidden border flex-shrink-0"
                style={{ borderColor: 'var(--color-border-light)' }}
              >
                <img
                  src={att.url}
                  alt={att.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {record.attachments.length > 3 && (
              <div
                className="w-16 h-16 rounded-lg flex items-center justify-center text-xs font-medium flex-shrink-0"
                style={{ background: 'var(--color-bg)', color: 'var(--color-text-muted)' }}
              >
                +{record.attachments.length - 3}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 底部 */}
      <div
        className="flex items-center justify-between px-5 py-2.5 border-t"
        style={{ borderColor: 'var(--color-border-light)', background: 'var(--color-bg)' }}
      >
        <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--color-text-muted)' }}>
          {record.city && <span>📍 {record.city}</span>}
          {record.department && <span>🏢 {record.department}</span>}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            👤 {record.author || '匿名'}
          </span>
          <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            📅 {record.incidentDate || record.createdAt}
          </span>
        </div>
      </div>
    </Link>
  )
}
