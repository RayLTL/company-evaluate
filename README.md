# 公司避雷指南

打工人的安全灯塔 - 一个面向就业人员的公司避雷信息共享平台。用户可以填报公司的避雷点（文字描述 + 聊天截图），也可以在广场浏览或搜索公司查看是否存在避雷描述。

## 功能特性

- **广场浏览** - 浏览所有避雷报告，支持按行业/雷点类型/城市筛选
- **搜索公司** - 通过公司名称搜索查看是否存在避雷记录
- **填报避雷** - 提交新的避雷报告（公司名称、行业、雷点类型、详细描述、截图证据等）
- **排序方式** - 按最新或最热排序
- **公司详情** - 查看某家公司的所有避雷记录汇总

## 技术栈

- **前端**: Vite 6 + React 18 + TypeScript + Tailwind CSS v4
- **数据库**: WPS 多维表 (DbSheet)
- **API**: WPS AirScript (Webhook)
- **部署**: Cloudflare Pages

## 快速开始

### 环境要求

- Node.js >= 18
- npm >= 9

### 安装与运行

```bash
# 1. 安装依赖
npm install

# 2. 配置环境变量（对接真实多维表时需要）
cp .env.example .env
# 编辑 .env 填入 VITE_AIRSCRIPT_URL 和 VITE_AIRSCRIPT_TOKEN

# 3. 启动开发服务器
npm run dev

# 4. 构建生产版本
npm run build
```

> **注意**: 不配置 `.env` 时，应用会自动使用 Mock 模式运行，内置 6 条测试数据。

## 对接多维表

### 步骤 1: 部署 AirScript 脚本

1. 打开已创建的多维表（公司避雷指南.dbt）
2. 进入 AirScript 编辑器
3. 将 `scripts/airscript.js` 的内容粘贴进去
4. 保存脚本

### 步骤 2: 获取令牌和链接

1. **脚本令牌**: 多维表 → 管理脚本 → 脚本令牌
2. **Webhook 链接**: 脚本右键 → 复制 WebHook 链接

### 步骤 3: 配置环境变量

将获取的值填入 `.env` 文件：

```
VITE_AIRSCRIPT_URL=https://www.kdocs.cn/api/v3/ide/file/YOUR_FILE_ID/script/YOUR_SCRIPT_ID/sync_task
VITE_AIRSCRIPT_TOKEN=your_script_token_here
```

### 步骤 4: 部署到 Cloudflare Pages

1. Build command: `npm run build`
2. Output directory: `dist`
3. 设置 Environment Variables: `VITE_AIRSCRIPT_URL` 和 `VITE_AIRSCRIPT_TOKEN`

## 目录结构

```
company-warning/
├── src/
│   ├── components/          # 共享组件
│   │   ├── layout/          # 布局组件
│   │   ├── WarningCard.tsx  # 避雷卡片
│   │   └── SkeletonCard.tsx # 骨架屏
│   ├── pages/               # 页面组件
│   │   ├── SquarePage.tsx   # 广场页
│   │   ├── ReportPage.tsx   # 填报页
│   │   └── CompanyPage.tsx  # 公司详情页
│   ├── services/            # API 服务层
│   ├── types/               # 类型定义
│   └── index.css            # 全局样式
├── functions/               # Cloudflare Pages Functions
├── scripts/                 # AirScript 后端脚本
└── plan.md                  # 项目规划
```
