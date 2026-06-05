# 公司避雷指南 - 项目规划

## 需求概述
一个面向就业人员的公司「避雷」信息共享平台：
- 用户可以填报公司名称和避雷点（文字描述 + 聊天截图）
- 广场模式浏览所有公司避雷信息
- 搜索公司名称查看是否存在避雷描述

## 技术栈
- 前端: Vite + React 18 + TypeScript + Tailwind CSS v4
- 数据库: WPS 多维表 (DbSheet)
- API: WPS AirScript (Webhook)
- 部署: Cloudflare Pages

## 多维表信息
- file_id: ms1taX6891MkegQouPC91xsBJMBTNK9hP
- 链接: https://www.kdocs.cn/l/cj8KeDz9OKQK?lingxi_file_name=公司避雷指南(1).dbt
- 测试数据: 6条避雷记录

## 进度

### Phase 1: 多维表创建 ✅
- [x] 创建多维表
- [x] 设计并创建字段
- [x] 填充测试数据

### Phase 2: 前端项目 ✅
- [x] 项目初始化 (Vite + React + TS + Tailwind)
- [x] 全局样式与设计系统
- [x] 类型定义和常量
- [x] API 服务层（含 Mock 模式）
- [x] Layout 布局组件
- [x] 广场页面（搜索、筛选、排序）
- [x] 填报页面（表单验证）
- [x] 公司详情页面
- [x] WarningCard 组件
- [x] SkeletonCard 骨架屏

### Phase 3: AirScript 脚本 ✅
- [x] getList - 查询避雷列表
- [x] addRecord - 新增避雷报告
- [x] likeRecord - 点赞
- [x] ping - 健康检查

### Phase 4: 代理配置 ✅
- [x] vite.config.ts 开发代理
- [x] Cloudflare Pages Functions 生产代理
- [x] .env.example 环境变量模板

### Phase 5: 构建验证 ✅
- [x] npm install 成功
- [x] vite build 成功 (211KB JS, 17KB CSS)
- [x] 开发服务器启动正常

## 目录结构
```
company-warning/
├── src/
│   ├── components/
│   │   ├── layout/Layout.tsx
│   │   ├── WarningCard.tsx
│   │   └── SkeletonCard.tsx
│   ├── pages/
│   │   ├── SquarePage.tsx      # 广场页
│   │   ├── ReportPage.tsx      # 填报页
│   │   └── CompanyPage.tsx     # 公司详情页
│   ├── services/
│   │   └── api.ts              # API 服务层
│   ├── types/
│   │   └── index.ts            # 类型定义
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── functions/
│   └── api/airscript/[[path]].js  # CF Pages Functions 代理
├── scripts/
│   └── airscript.js            # AirScript 后端脚本
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── .env.example
└── plan.md
```
