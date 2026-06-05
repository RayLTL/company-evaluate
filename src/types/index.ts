export interface WarningRecord {
  id: string
  companyName: string
  industry: string
  warningTypes: string[]
  description: string
  attachments: AttachmentItem[]
  city: string
  department: string
  incidentDate: string
  author: string
  likes: number
  createdAt: string
}

export interface AttachmentItem {
  name: string
  url: string
  size: number
  mimeType: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T | null
  message: string
}

export interface PaginatedData<T> {
  records: T[]
  pageToken: string
}

export interface QueryParams {
  keyword?: string
  industry?: string
  warningType?: string
  city?: string
  sortBy?: 'newest' | 'popular'
}

/* 行业选项 */
export const INDUSTRIES = [
  '互联网', '金融', '教育', '制造业', '医疗', '零售', '其他'
] as const

/* 雷点类型选项 */
export const WARNING_TYPES = [
  '加班严重', '薪资拖欠', 'PUA文化', '虚假招聘',
  '合同陷阱', '管理混乱', '环境恶劣', '其他'
] as const

/* 雷点类型对应颜色 */
export const WARNING_TYPE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  '加班严重': { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' },
  '薪资拖欠': { bg: '#FEE2E2', text: '#991B1B', border: '#FCA5A5' },
  'PUA文化': { bg: '#FCE7F3', text: '#9D174D', border: '#F9A8D4' },
  '虚假招聘': { bg: '#DBEAFE', text: '#1E40AF', border: '#93C5FD' },
  '合同陷阱': { bg: '#E0E7FF', text: '#3730A3', border: '#A5B4FC' },
  '管理混乱': { bg: '#F3E8FF', text: '#6B21A8', border: '#C4B5FD' },
  '环境恶劣': { bg: '#D1FAE5', text: '#065F46', border: '#6EE7B7' },
  '其他': { bg: '#F3F4F6', text: '#374151', border: '#D1D5DB' },
}

/* 行业对应颜色 */
export const INDUSTRY_COLORS: Record<string, { bg: string; text: string }> = {
  '互联网': { bg: '#EFF6FF', text: '#1D4ED8' },
  '金融': { bg: '#FFF7ED', text: '#C2410C' },
  '教育': { bg: '#F0FDF4', text: '#15803D' },
  '制造业': { bg: '#FDF4FF', text: '#A21CAF' },
  '医疗': { bg: '#ECFEFF', text: '#0E7490' },
  '零售': { bg: '#FFFBEB', text: '#B45309' },
  '其他': { bg: '#F9FAFB', text: '#4B5563' },
}

export const CITIES = [
  '北京', '上海', '深圳', '广州', '杭州', '成都', '苏州', '南京',
  '武汉', '西安', '重庆', '长沙', '其他'
] as const
