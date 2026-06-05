/**
 * AirScript API 服务层
 * 
 * 环境变量（.env 文件，不要提交到 git）：
 *   VITE_AIRSCRIPT_URL  = AirScript Webhook 完整链接
 *   VITE_AIRSCRIPT_TOKEN = AirScript 脚本令牌
 */
import type {
  WarningRecord,
  ApiResponse,
  PaginatedData,
  QueryParams,
} from '@/types'

const AIRSCRIPT_FULL_URL = import.meta.env.VITE_AIRSCRIPT_URL || ''
const AIRSCRIPT_URL = AIRSCRIPT_FULL_URL
  ? `/api/airscript${new URL(AIRSCRIPT_FULL_URL).pathname}`
  : ''
const AIRSCRIPT_TOKEN = import.meta.env.VITE_AIRSCRIPT_TOKEN || ''

const MOCK_MODE = !AIRSCRIPT_URL || !AIRSCRIPT_TOKEN

/* ===== Mock 数据 ===== */
const MOCK_RECORDS: WarningRecord[] = [
  {
    id: 'mock-1',
    companyName: '某互娱科技有限公司',
    industry: '互联网',
    warningTypes: ['加班严重', 'PUA文化'],
    description: '入职后被告知试用期6个月，每天强制加班到晚上11点，周末也要随时待命。领导经常用各种方式打压员工，说"外面找不到比这里更好的工作"。加班没有加班费，绩效全凭领导心情打分。',
    attachments: [],
    city: '北京',
    department: '产品部-产品经理',
    incidentDate: '2025-03-15',
    author: '匿名打工人',
    likes: 42,
    createdAt: '2025-04-01',
  },
  {
    id: 'mock-2',
    companyName: '某盛教育集团',
    industry: '教育',
    warningTypes: ['薪资拖欠', '虚假招聘'],
    description: '招聘时承诺底薪8000+提成，入职后才知道底薪是包含各种补贴的全包价，实际到手不到5000。工资经常拖欠半个月到一个月，HR态度恶劣，想离职还要求赔偿培训费。',
    attachments: [],
    city: '上海',
    department: '销售部-课程顾问',
    incidentDate: '2025-01-20',
    author: '前销售小白',
    likes: 67,
    createdAt: '2025-02-10',
  },
  {
    id: 'mock-3',
    companyName: '某创智联科技有限公司',
    industry: '互联网',
    warningTypes: ['合同陷阱', '管理混乱'],
    description: '签合同的时候合同上写的薪资和面试谈的不一样，说系统自动生成的没关系。进去之后发现部门之间互相甩锅，项目经理没有技术背景但喜欢乱指挥。福利说好的五险一金一金按最低基数交。',
    attachments: [],
    city: '深圳',
    department: '技术部-前端开发',
    incidentDate: '2025-05-08',
    author: '资深码农',
    likes: 35,
    createdAt: '2025-05-20',
  },
  {
    id: 'mock-4',
    companyName: '某康医疗器械有限公司',
    industry: '医疗',
    warningTypes: ['环境恶劣', '加班严重'],
    description: '公司位于工业区，周围环境很差，食堂伙食极差且贵。工作内容就是流水线式质检，站一整天不给坐。车间有噪音和化学品气味，劳保用品需要自己花钱买。节假日强制加班不给三倍工资。',
    attachments: [],
    city: '苏州',
    department: '品管部-QC检验员',
    incidentDate: '2025-06-01',
    author: '苏州打工仔',
    likes: 28,
    createdAt: '2025-06-05',
  },
  {
    id: 'mock-5',
    companyName: '某财投资理有限公司',
    industry: '金融',
    warningTypes: ['PUA文化', '虚假招聘', '薪资拖欠'],
    description: '面试时说得天花乱坠，实际上就是个电销公司让你打电话推销理财产品。每天有严格的电话量考核，完不成就留堂培训到晚上。业绩不达标直接扣底薪，第一个月就扣了我2000块。领导天天灌鸡汤PUA，说什么"成功都是熬出来的"。',
    attachments: [],
    city: '广州',
    department: '理财部-理财顾问',
    incidentDate: '2025-02-28',
    author: '被骗进来的',
    likes: 89,
    createdAt: '2025-03-15',
  },
  {
    id: 'mock-6',
    companyName: '某味餐饮管理有限公司',
    industry: '零售',
    warningTypes: ['加班严重', '薪资拖欠', '管理混乱'],
    description: '餐饮连锁，说是排班制实际是随时待命。上班时间不固定，忙的时候一天12小时。工资按小时算但经常少算。店里管理混乱，排班全凭店长心情，请个假比登天还难。离职不结算工资，拖了两个月才给。',
    attachments: [],
    city: '成都',
    department: '运营部-店员',
    incidentDate: '2025-04-10',
    author: '奶茶战士',
    likes: 51,
    createdAt: '2025-04-25',
  },
]

/* ===== 核心请求函数 ===== */
async function airscriptFetch<T>(
  action: string,
  params: Record<string, unknown> = {}
): Promise<ApiResponse<T>> {
  if (MOCK_MODE) {
    console.warn('[API] Mock mode active. Configure VITE_AIRSCRIPT_URL and VITE_AIRSCRIPT_TOKEN in .env')
    return mockHandler(action, params) as ApiResponse<T>
  }

  const payload = {
    Context: {
      argv: {
        b: [action, JSON.stringify(params)]
      }
    }
  }

  const res = await fetch(AIRSCRIPT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'AirScript-Token': AIRSCRIPT_TOKEN,
    },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    throw new Error(`AirScript request failed: ${res.status}`)
  }

  const rawData = await res.json()
  const scriptResult = rawData?.data?.result
  if (!scriptResult) {
    return { success: false, data: null, message: 'Empty response' }
  }
  if (typeof scriptResult === 'string') {
    return JSON.parse(scriptResult)
  }
  return scriptResult as ApiResponse<T>
}

/* ===== Mock 处理 ===== */
function mockHandler<T>(action: string, params: Record<string, unknown>): ApiResponse<T> {
  const keyword = (params.keyword as string) || ''
  const industry = (params.industry as string) || ''
  const warningType = (params.warningType as string) || ''
  const city = (params.city as string) || ''
  const sortBy = (params.sortBy as string) || 'newest'

  let filtered = [...MOCK_RECORDS]

  if (keyword) {
    const kw = keyword.toLowerCase()
    filtered = filtered.filter(r =>
      r.companyName.toLowerCase().includes(kw) ||
      r.description.toLowerCase().includes(kw)
    )
  }
  if (industry) {
    filtered = filtered.filter(r => r.industry === industry)
  }
  if (warningType) {
    filtered = filtered.filter(r => r.warningTypes.includes(warningType))
  }
  if (city) {
    filtered = filtered.filter(r => r.city === city)
  }

  if (sortBy === 'popular') {
    filtered.sort((a, b) => b.likes - a.likes)
  } else {
    filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  return {
    success: true,
    data: { records: filtered, pageToken: '' } as unknown as T,
    message: `查询成功, 共${filtered.length}条`,
  } as ApiResponse<T>
}

/* ===== Public API ===== */
export const api = {
  /** 获取避雷列表（带筛选） */
  getList(params: QueryParams = {}): Promise<ApiResponse<PaginatedData<WarningRecord>>> {
    return airscriptFetch('getList', params as unknown as Record<string, unknown>)
  },

  /** 提交避雷报告 */
  submitReport(data: Partial<WarningRecord>): Promise<ApiResponse<{ id: string }>> {
    return airscriptFetch('addRecord', data as unknown as Record<string, unknown>)
  },

  /** 点赞 */
  likeRecord(id: string): Promise<ApiResponse<{ likes: number }>> {
    return airscriptFetch('likeRecord', { recordId: id })
  },

  /** 健康检查 */
  ping(): Promise<ApiResponse<string>> {
    return airscriptFetch('ping', {})
  },
}
