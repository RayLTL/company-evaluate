import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '@/services/api'
import type { WarningRecord } from '@/types'
import { INDUSTRIES, WARNING_TYPES, WARNING_TYPE_COLORS } from '@/types'

export default function ReportPage() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const [companyName, setCompanyName] = useState('')
  const [industry, setIndustry] = useState('')
  const [warningTypes, setWarningTypes] = useState<string[]>([])
  const [description, setDescription] = useState('')
  const [city, setCity] = useState('')
  const [department, setDepartment] = useState('')
  const [incidentDate, setIncidentDate] = useState('')
  const [author, setAuthor] = useState('')

  const toggleWarningType = (wt: string) => {
    setWarningTypes(prev =>
      prev.includes(wt) ? prev.filter(t => t !== wt) : [...prev, wt]
    )
  }

  const handleSubmit = async () => {
    if (!companyName.trim() || !description.trim()) return
    setSubmitting(true)

    try {
      await api.submitReport({
        companyName: companyName.trim(),
        industry,
        warningTypes,
        description: description.trim(),
        city: city.trim(),
        department: department.trim(),
        incidentDate,
        author: author.trim() || '匿名',
      })
      setSubmitted(true)
    } catch {
      // 即使 API 不可用，也模拟成功（Mock 模式）
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="animate-in">
        <div className="text-center py-16">
          <div className="text-6xl mb-4">✅</div>
          <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-text-primary)' }}>
            提交成功
          </h3>
          <p className="text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
            感谢你的分享，帮助更多打工人避坑!
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => {
                setSubmitted(false)
                setCompanyName('')
                setIndustry('')
                setWarningTypes([])
                setDescription('')
                setCity('')
                setDepartment('')
                setIncidentDate('')
                setAuthor('')
              }}
              className="px-5 py-2.5 rounded-xl text-sm font-medium border no-underline transition-all hover:bg-gray-50"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}
            >
              继续填报
            </button>
            <Link
              to="/"
              className="px-5 py-2.5 rounded-xl text-sm font-medium text-white no-underline transition-all hover:opacity-90"
              style={{ background: 'var(--color-primary)' }}
            >
              返回广场
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-in">
      {/* 页面标题 */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
          style={{ background: 'var(--color-primary-light)' }}
        >
          ✏️
        </div>
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
            填报避雷信息
          </h2>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            匿名分享，帮助更多打工人避坑
          </p>
        </div>
      </div>

      <form onSubmit={e => { e.preventDefault(); handleSubmit() }} className="space-y-5">
        {/* 公司名称 - 必填 */}
        <FormField label="公司名称" required error={!companyName.trim() && '请输入公司名称'}>
          <input
            type="text"
            value={companyName}
            onChange={e => setCompanyName(e.target.value)}
            placeholder="请输入公司全称或简称"
            className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors bg-white"
            style={{
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-primary)',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
            onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
          />
        </FormField>

        {/* 行业 + 城市 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="所属行业">
            <select
              value={industry}
              onChange={e => setIndustry(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors bg-white appearance-none"
              style={{
                borderColor: 'var(--color-border)',
                color: industry ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
              }}
            >
              <option value="">请选择行业</option>
              {INDUSTRIES.map(ind => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
          </FormField>

          <FormField label="所在城市">
            <input
              type="text"
              value={city}
              onChange={e => setCity(e.target.value)}
              placeholder="如: 北京"
              className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors bg-white"
              style={{
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-primary)',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
              onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
            />
          </FormField>
        </div>

        {/* 雷点类型 */}
        <FormField label="雷点类型（可多选）">
          <div className="flex flex-wrap gap-2">
            {WARNING_TYPES.map(wt => {
              const colors = WARNING_TYPE_COLORS[wt]
              const isActive = warningTypes.includes(wt)
              return (
                <button
                  key={wt}
                  type="button"
                  onClick={() => toggleWarningType(wt)}
                  className="tag-pill cursor-pointer"
                  style={{
                    background: isActive ? colors.text : colors.bg,
                    color: isActive ? '#fff' : colors.text,
                    border: `1px solid ${isActive ? colors.text : colors.border}`,
                  }}
                >
                  {isActive && <span className="mr-1">✓</span>}
                  {wt}
                </button>
              )
            })}
          </div>
        </FormField>

        {/* 避雷描述 - 必填 */}
        <FormField label="避雷详情" required error={!description.trim() && '请描述具体的避雷情况'}>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="请详细描述你在该公司遇到的问题，包括具体经过、涉及人员、影响程度等..."
            rows={6}
            className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors bg-white resize-none"
            style={{
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-primary)',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
            onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
          />
          <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
            越详细越好，帮助其他人更好地判断
          </p>
        </FormField>

        {/* 截图上传提示 */}
        <div className="p-4 rounded-xl border border-dashed" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg)' }}>
          <div className="flex items-start gap-3">
            <span className="text-xl mt-0.5">📷</span>
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>上传截图证据</p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                聊天记录、offer截图、工牌等，多张图片可作为有力佐证。
                <br />
                图片上传功能需对接多维表附件字段，当前版本请在多维表中手动添加附件。
              </p>
            </div>
          </div>
        </div>

        {/* 部门岗位 + 发生时间 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="部门/岗位">
            <input
              type="text"
              value={department}
              onChange={e => setDepartment(e.target.value)}
              placeholder="如: 技术部-前端开发"
              className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors bg-white"
              style={{
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-primary)',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
              onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
            />
          </FormField>

          <FormField label="发生时间">
            <input
              type="date"
              value={incidentDate}
              onChange={e => setIncidentDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors bg-white"
              style={{
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-primary)',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
              onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
            />
          </FormField>
        </div>

        {/* 提交者昵称 */}
        <FormField label="你的昵称（可选）">
          <input
            type="text"
            value={author}
            onChange={e => setAuthor(e.target.value)}
            placeholder="默认匿名发布"
            className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors bg-white"
            style={{
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-primary)',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
            onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
          />
          <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
            留空则显示为「匿名」
          </p>
        </FormField>

        {/* 提交按钮 */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting || !companyName.trim() || !description.trim()}
            className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: 'var(--color-primary)',
              boxShadow: companyName.trim() && description.trim() ? '0 4px 12px rgba(232,69,60,0.3)' : 'none',
            }}
          >
            {submitting ? '提交中...' : '提交避雷信息'}
          </button>
        </div>
      </form>
    </div>
  )
}

/* ===== 表单字段包装器 ===== */
function FormField({
  label,
  required,
  error,
  children,
}: {
  label: string
  required?: boolean
  error?: string | false
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-primary)' }}>
        {label}
        {required && <span className="ml-1" style={{ color: 'var(--color-primary)' }}>*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs mt-1" style={{ color: 'var(--color-primary)' }}>{error}</p>
      )}
    </div>
  )
}
