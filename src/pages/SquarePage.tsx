import React, { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { api } from '@/services/api'
import type { WarningRecord } from '@/types'
import { INDUSTRIES, WARNING_TYPES, WARNING_TYPE_COLORS, INDUSTRY_COLORS, CITIES } from '@/types'
import WarningCard from '@/components/WarningCard'
import SkeletonCard from '@/components/SkeletonCard'

export default function SquarePage() {
  const [records, setRecords] = useState<WarningRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState('')
  const [industry, setIndustry] = useState('')
  const [warningType, setWarningType] = useState('')
  const [city, setCity] = useState('')
  const [sortBy, setSortBy] = useState<'newest' | 'popular'>('newest')
  const [showFilters, setShowFilters] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)

  useEffect(() => {
    setLoading(true)
    api.getList({ keyword, industry, warningType, city, sortBy })
      .then(res => {
        if (res.success && res.data) {
          setRecords(res.data.records)
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [keyword, industry, warningType, city, sortBy])

  const activeFilterCount = useMemo(() => {
    let count = 0
    if (industry) count++
    if (warningType) count++
    if (city) count++
    return count
  }, [industry, warningType, city])

  const clearFilters = () => {
    setIndustry('')
    setWarningType('')
    setCity('')
  }

  return (
    <div>
      {/* Hero Banner */}
      <section className="mb-6 animate-in">
        <div
          className="relative overflow-hidden rounded-2xl p-6 sm:p-8"
          style={{
            background: 'linear-gradient(135deg, #E8453C 0%, #F5A623 100%)',
          }}
        >
          {/* 装饰圆 */}
          <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full opacity-10 bg-white" />
          <div className="absolute -right-4 bottom-0 w-24 h-24 rounded-full opacity-10 bg-white" />

          <h2
            className="text-white text-2xl sm:text-3xl font-bold mb-2 relative z-10"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            找工作先避雷
          </h2>
          <p className="text-white/80 text-sm sm:text-base relative z-10 max-w-lg">
            汇集真实打工人的求职避坑经验，搜索公司名称，提前了解公司真实面貌。
          </p>

          {/* 统计数据 */}
          <div className="flex gap-6 mt-4 relative z-10">
            <div>
              <div className="text-white text-xl font-bold">{records.length}</div>
              <div className="text-white/60 text-xs">避雷记录</div>
            </div>
            <div>
              <div className="text-white text-xl font-bold">
                {new Set(records.map(r => r.companyName)).size}
              </div>
              <div className="text-white/60 text-xs">涉及公司</div>
            </div>
            <div>
              <div className="text-white text-xl font-bold">
                {new Set(records.map(r => r.city)).size}
              </div>
              <div className="text-white/60 text-xs">覆盖城市</div>
            </div>
          </div>
        </div>
      </section>

      {/* 搜索栏 */}
      <section className="mb-4 animate-in animate-delay-1">
        <div className="relative">
          <div
            className={`flex items-center gap-2 rounded-xl border-2 px-4 py-2.5 transition-all duration-200 bg-white`}
            style={{
              borderColor: searchFocused ? 'var(--color-primary)' : 'var(--color-border)',
              boxShadow: searchFocused ? '0 0 0 3px rgba(232,69,60,0.1)' : 'none',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="搜索公司名称..."
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="flex-1 outline-none text-sm bg-transparent"
              style={{ color: 'var(--color-text-primary)' }}
            />
            {keyword && (
              <button
                onClick={() => setKeyword('')}
                className="text-xs px-2 py-0.5 rounded-md hover:bg-gray-100 transition-colors"
                style={{ color: 'var(--color-text-muted)' }}
              >
                清除
              </button>
            )}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg transition-colors"
              style={{
                background: showFilters ? 'var(--color-primary-light)' : 'var(--color-bg)',
                color: showFilters ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
              </svg>
              筛选
              {activeFilterCount > 0 && (
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full text-white text-[10px] ml-0.5" style={{ background: 'var(--color-primary)' }}>
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 筛选面板 */}
      {showFilters && (
        <section className="mb-4 p-4 rounded-xl bg-white border animate-in" style={{ borderColor: 'var(--color-border-light)', boxShadow: 'var(--shadow-card)' }}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>筛选条件</span>
            {activeFilterCount > 0 && (
              <button onClick={clearFilters} className="text-xs" style={{ color: 'var(--color-primary)' }}>
                清除全部
              </button>
            )}
          </div>

          {/* 行业 */}
          <div className="mb-3">
            <label className="text-xs font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>行业</label>
            <div className="flex flex-wrap gap-1.5">
              {INDUSTRIES.map(ind => {
                const colors = INDUSTRY_COLORS[ind] || { bg: '#F9FAFB', text: '#4B5563' }
                const isActive = industry === ind
                return (
                  <button
                    key={ind}
                    onClick={() => setIndustry(isActive ? '' : ind)}
                    className="tag-pill"
                    style={{
                      background: isActive ? colors.text : colors.bg,
                      color: isActive ? '#fff' : colors.text,
                      border: `1px solid ${isActive ? colors.text : 'transparent'}`,
                    }}
                  >
                    {ind}
                  </button>
                )
              })}
            </div>
          </div>

          {/* 雷点类型 */}
          <div className="mb-3">
            <label className="text-xs font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>雷点类型</label>
            <div className="flex flex-wrap gap-1.5">
              {WARNING_TYPES.map(wt => {
                const colors = WARNING_TYPE_COLORS[wt] || WARNING_TYPE_COLORS['其他']
                const isActive = warningType === wt
                return (
                  <button
                    key={wt}
                    onClick={() => setWarningType(isActive ? '' : wt)}
                    className="tag-pill"
                    style={{
                      background: isActive ? colors.text : colors.bg,
                      color: isActive ? '#fff' : colors.text,
                      border: `1px solid ${isActive ? colors.text : colors.border}`,
                    }}
                  >
                    {wt}
                  </button>
                )
              })}
            </div>
          </div>

          {/* 城市 */}
          <div>
            <label className="text-xs font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>城市</label>
            <div className="flex flex-wrap gap-1.5">
              {CITIES.map(c => {
                const isActive = city === c
                return (
                  <button
                    key={c}
                    onClick={() => setCity(isActive ? '' : c)}
                    className="tag-pill"
                    style={{
                      background: isActive ? 'var(--color-primary)' : 'var(--color-bg)',
                      color: isActive ? '#fff' : 'var(--color-text-secondary)',
                      border: `1px solid ${isActive ? 'var(--color-primary)' : 'var(--color-border)'}`,
                    }}
                  >
                    {c}
                  </button>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* 排序栏 */}
      <section className="flex items-center justify-between mb-4 animate-in animate-delay-2">
        <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          {loading ? '加载中...' : `共 ${records.length} 条避雷记录`}
        </span>
        <div className="flex items-center gap-1 rounded-lg p-0.5" style={{ background: 'var(--color-bg)' }}>
          {(['newest', 'popular'] as const).map(mode => (
            <button
              key={mode}
              onClick={() => setSortBy(mode)}
              className="px-3 py-1 rounded-md text-xs font-medium transition-all"
              style={{
                background: sortBy === mode ? '#fff' : 'transparent',
                color: sortBy === mode ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                boxShadow: sortBy === mode ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {mode === 'newest' ? '最新' : '最热'}
            </button>
          ))}
        </div>
      </section>

      {/* 卡片列表 */}
      <section className="space-y-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
        ) : records.length === 0 ? (
          <EmptyState keyword={keyword} />
        ) : (
          records.map((record, idx) => (
            <div key={record.id} className="animate-in" style={{ animationDelay: `${idx * 0.05}s`, opacity: 0 }}>
              <WarningCard record={record} />
            </div>
          ))
        )}
      </section>
    </div>
  )
}

function EmptyState({ keyword }: { keyword: string }) {
  return (
    <div className="text-center py-16">
      <div className="text-6xl mb-4">🔍</div>
      <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
        {keyword ? `没有找到与"${keyword}"相关的避雷记录` : '暂无避雷记录'}
      </h3>
      <p className="text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
        {keyword ? '换个关键词试试，或者你可以成为第一个填报者' : '成为第一个分享避雷经验的人吧'}
      </p>
      <Link
        to="/report"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white no-underline transition-all hover:opacity-90"
        style={{ background: 'var(--color-primary)' }}
      >
        填报避雷信息
      </Link>
    </div>
  )
}
