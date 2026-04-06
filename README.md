<div align="center">

# 简历云 · Open Resume

**免费、开源的在线简历编辑器**

多种精美模板 · 实时预览 · 一键导出 PDF · AI 智能优化（即将开放）

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)](https://www.prisma.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## 目录

- [项目简介](#项目简介)
- [功能特性](#功能特性)
- [技术栈](#技术栈)
- [快速开始](#快速开始)
  - [环境要求](#环境要求)
  - [本地开发配置](#本地开发配置)
  - [配置 GitHub OAuth](#配置-github-oauth)
  - [配置数据库](#配置数据库)
  - [运行项目](#运行项目)
- [Zeabur 一键部署](#zeabur-一键部署)
- [项目架构](#项目架构)
  - [目录结构](#目录结构)
  - [数据流](#数据流)
  - [模板系统](#模板系统)
  - [AI 扩展接口](#ai-扩展接口)
  - [会员系统设计](#会员系统设计)
- [API 文档](#api-文档)
- [数据库 Schema](#数据库-schema)
- [未来规划](#未来规划)
- [贡献指南](#贡献指南)

---

## 项目简介

**简历云**是一个面向求职者的公益在线简历编辑器。所有简历模板对用户**永久免费开放**，帮助每一位求职者用最短的时间制作出最专业的简历。

项目基于 Next.js 16 全栈构建，前后端合一，支持一键部署到 Zeabur。预留了完整的 AI 大模型接口与会员计费体系，后续可低成本开启 AI 智能简历优化功能。

---

## 功能特性

| 功能 | 状态 |
|------|------|
| GitHub / Google OAuth 登录 | ✅ 已上线 |
| 简历 CRUD 管理（Dashboard） | ✅ 已上线 |
| 左右分栏实时编辑器 | ✅ 已上线 |
| 8 种可拖拽简历模块 | ✅ 已上线 |
| 5 套精美简历模板 | ✅ 已上线 |
| 主题色自定义（10 色 + 取色器） | ✅ 已上线 |
| 防抖自动保存（2s） | ✅ 已上线 |
| PDF 导出（@react-pdf/renderer） | ✅ 已上线 |
| 公开分享链接 | ✅ 已上线 |
| AI 智能简历建议 | 🔜 会员功能，开发中 |
| 微信/支付宝会员订阅 | 🔜 规划中 |
| 简历模板投稿社区 | 🔜 规划中 |

---

## 技术栈

| 层级 | 技术选型 | 说明 |
|------|----------|------|
| 框架 | **Next.js 16** (App Router) | 全栈一体，Zeabur 原生支持 |
| 语言 | **TypeScript 5** | 严格类型，杜绝运行时错误 |
| 样式 | **Tailwind CSS v4 + shadcn/ui** | 原子化 CSS + Radix 无障碍组件 |
| 状态管理 | **Zustand 5** | 轻量，编辑器实时同步无延迟 |
| 拖拽排序 | **dnd-kit** | 模块顺序拖拽，无障碍支持 |
| 数据库 | **PostgreSQL + Prisma 7** | Zeabur 托管，类型安全 ORM |
| 认证 | **NextAuth.js v5** | GitHub / Google OAuth |
| PDF | **@react-pdf/renderer 4** | 服务端渲染，精准控制排版 |
| 部署 | **Zeabur** | GitHub 直连，一键部署 |

---

## 快速开始

### 环境要求

- **Node.js** >= 20
- **PostgreSQL** >= 14（本地开发可用 Docker）
- **npm** >= 10

### 本地开发配置

**1. 克隆项目**

```bash
git clone https://github.com/CJWang-bilibili/open-resume.git
cd open-resume
npm install
```

**2. 复制环境变量**

```bash
cp .env.example .env.local
```

然后编辑 `.env.local`，填入以下内容：

```bash
# 数据库连接（见下方"配置数据库"章节）
DATABASE_URL="postgresql://postgres:password@localhost:5432/resume_builder"

# NextAuth — 本地开发固定填 http://localhost:3000
NEXTAUTH_URL="http://localhost:3000"

# 生成随机密钥：node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
NEXTAUTH_SECRET="your-32-char-random-secret"

# GitHub OAuth（见下方"配置 GitHub OAuth"章节）
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"

# Google OAuth（可选）
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# AI 接口（预留，暂不需要填写）
AI_PROVIDER="placeholder"
AI_API_KEY=""
AI_MODEL=""
```

### 配置 GitHub OAuth

1. 打开 [GitHub Developer Settings → OAuth Apps](https://github.com/settings/developers)
2. 点击 **New OAuth App**，填写：
   - **Application name**：简历云（本地开发）
   - **Homepage URL**：`http://localhost:3000`
   - **Authorization callback URL**：`http://localhost:3000/api/auth/callback/github`
3. 创建后复制 **Client ID** 和 **Client Secret** 填入 `.env.local`

> **生产环境**：将 `Homepage URL` 和 `callback URL` 替换为你的 Zeabur 域名，如 `https://resume.zeabur.app`

### 配置数据库

**方式一：Docker（推荐）**

```bash
docker run -d \
  --name resume-db \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=resume_builder \
  -p 5432:5432 \
  postgres:16
```

**方式二：本地 PostgreSQL**

```bash
createdb resume_builder
```

**初始化数据库表**

```bash
npx prisma migrate dev --name init
```

> 如果使用 Prisma v7，迁移命令需要先配置好 `DATABASE_URL`。表结构会自动根据 `prisma/schema.prisma` 创建。

**（可选）打开数据库可视化界面**

```bash
npx prisma studio
# 访问 http://localhost:5555
```

### 运行项目

```bash
npm run dev
# 访问 http://localhost:3000
```

**验证清单**

- [ ] 访问 `http://localhost:3000` 看到落地页
- [ ] 点击「登录」→ GitHub OAuth 跳转正常
- [ ] 登录后进入 Dashboard
- [ ] 新建简历 → 进入编辑器 → 填写信息 → 右侧实时预览更新
- [ ] 拖拽左侧模块调整顺序
- [ ] 点击「模板」按钮切换 5 种模板
- [ ] 点击「导出 PDF」下载 PDF 文件

---

## Zeabur 一键部署

### 步骤

1. **Fork 本仓库**到你的 GitHub 账号

2. **登录 [Zeabur](https://zeabur.com)**，新建 Project

3. **添加 PostgreSQL 服务**
   - 点击 Deploy Service → Database → PostgreSQL
   - 部署完成后，复制 `DATABASE_URL`

4. **添加 Next.js 服务**
   - 点击 Deploy Service → Git → 选择 Fork 的仓库
   - Zeabur 会自动读取 `zeabur.json` 执行构建命令：
     ```bash
     npx prisma generate && npm run build
     ```

5. **填写环境变量**（在 Zeabur 服务的 Variables 面板）

   | 变量 | 值 |
   |------|----|
   | `DATABASE_URL` | PostgreSQL 服务提供的连接串 |
   | `NEXTAUTH_URL` | `https://your-domain.zeabur.app` |
   | `NEXTAUTH_SECRET` | 随机32位字符串 |
   | `GITHUB_CLIENT_ID` | GitHub OAuth App Client ID |
   | `GITHUB_CLIENT_SECRET` | GitHub OAuth App Client Secret |

6. **更新 GitHub OAuth 回调地址**
   - 将 GitHub OAuth App 的 `callback URL` 改为：
     `https://your-domain.zeabur.app/api/auth/callback/github`

7. **绑定域名**（可选）：在 Zeabur 域名面板添加自定义域名

---

## 项目架构

### 目录结构

```
open-resume/
├── app/                          # Next.js App Router
│   ├── (auth)/
│   │   └── login/page.tsx        # 登录页（GitHub / Google OAuth）
│   ├── (main)/
│   │   ├── dashboard/page.tsx    # 简历列表（登录后首页）
│   │   ├── editor/[id]/page.tsx  # 编辑器（服务端鉴权 + 数据注入）
│   │   └── preview/[id]/page.tsx # 公开分享页（只读，无需登录）
│   ├── api/
│   │   ├── auth/[...nextauth]/   # NextAuth 路由
│   │   ├── resumes/              # GET列表 / POST新建
│   │   ├── resumes/[id]/         # GET / PATCH / DELETE
│   │   ├── resumes/[id]/export/  # PDF 导出（Server-only）
│   │   └── ai/suggest/           # AI 建议接口（预留，含会员鉴权）
│   ├── layout.tsx
│   └── page.tsx                  # 落地页（已登录自动跳转 Dashboard）
│
├── components/
│   ├── dashboard/                # 简历卡片、新建按钮
│   ├── editor/
│   │   ├── EditorLayout.tsx      # 编辑器主容器（顶栏 + 左右分栏）
│   │   ├── LeftPanel/            # 模块编辑区
│   │   │   ├── ModuleList.tsx    # dnd-kit 可拖拽列表
│   │   │   ├── ModuleManager.tsx # 添加/隐藏模块弹窗
│   │   │   ├── ModuleEditor.tsx  # 模块类型路由器
│   │   │   └── modules/          # 8 个具体模块组件
│   │   └── RightPanel/
│   │       ├── LivePreview.tsx   # 实时预览（订阅 Zustand store）
│   │       └── AIAssistPanel.tsx # AI 面板（会员 UI 占位）
│   ├── templates/                # 5 套简历模板（纯渲染，无状态）
│   │   ├── TemplateRenderer.tsx  # 模板路由器
│   │   ├── template-utils.ts     # 数据提取工具函数
│   │   └── {classic,modern,geek,minimal,creative}/Template.tsx
│   ├── template-picker/          # 模板选择面板 + 颜色选择器
│   ├── membership/               # 会员升级弹窗（UI 占位）
│   └── ui/                       # shadcn/ui 基础组件
│
├── lib/
│   ├── auth.ts                   # NextAuth 配置（providers + callbacks）
│   ├── prisma.ts                 # Prisma Client 单例（含 PrismaPg adapter）
│   ├── resume-defaults.ts        # 新建简历默认数据工厂
│   ├── pdf-generator.tsx         # @react-pdf/renderer 文档组件
│   ├── ai-client.ts              # AI 供应商工厂（预留，工厂模式）
│   └── utils.ts                  # cn() Tailwind 合并工具
│
├── store/
│   └── resume-store.ts           # Zustand store（编辑器全局状态）
│
├── hooks/
│   ├── useAutoSave.ts            # 防抖 2s 自动保存
│   └── useAIQuota.ts             # AI 配额检查（预留）
│
├── types/
│   ├── resume.ts                 # 核心数据类型
│   ├── ai.ts                     # AI 接口类型（预留）
│   ├── membership.ts             # 会员层级类型（预留）
│   └── next-auth.d.ts            # Session 类型扩展
│
├── prisma/
│   └── schema.prisma             # 数据库 Schema
├── prisma.config.ts              # Prisma v7 配置（adapter-pg）
├── middleware.ts                 # 路由鉴权（未登录重定向 /login）
└── zeabur.json                   # Zeabur 部署配置
```

### 数据流

```
用户操作
   │
   ▼
[LeftPanel 模块组件]
   │  调用 Zustand action（updateModule / updateBasicInfo 等）
   ▼
[resume-store.ts]  ←── 唯一数据源（Single Source of Truth）
   │                    isDirty = true → 触发 useAutoSave
   │
   ├──► [LivePreview]   订阅 store，直接重渲染（无需 prop drilling）
   │
   └──► [useAutoSave]   debounce 2s → PATCH /api/resumes/[id]
                                            │
                                            ▼
                                      [Prisma + PostgreSQL]
```

**设计原则**：

- **模板与数据完全解耦**：模板组件只接收 `resume` 和 `themeColor`，不感知编辑器状态
- **Server Component 鉴权**：编辑器页面在服务端完成鉴权和数据加载，客户端组件仅接收序列化数据
- **乐观 UI**：Zustand store 立即更新本地状态，auto-save 在后台异步持久化

### 模板系统

每套模板实现同一 `TemplateProps` 接口，**完全解耦**，可独立开发和测试：

```typescript
interface TemplateProps {
  resume: Resume
  themeColor: string
  isPdfMode?: boolean   // true 时禁用阴影等屏幕专属样式
}
```

**模板路由器**（`TemplateRenderer.tsx`）根据 `resume.templateId` 选择对应模板，新增模板只需：
1. 在 `components/templates/` 下新建目录和 `Template.tsx`
2. 在 `TemplateRenderer.tsx` 的 `TEMPLATES` 映射表中注册
3. 在 `TemplatePicker.tsx` 的 `TEMPLATES` 数组中添加元信息

**5 套内置模板**：

| 模板 ID | 风格 | 适用场景 |
|---------|------|---------|
| `classic` | 经典黑白，分区线分割 | 通用岗位、校招 |
| `modern` | 彩色顶部横幅，卡片布局 | 互联网、产品、运营 |
| `geek` | 深色终端风格，等宽字体 | 开发、算法工程师 |
| `minimal` | 极简留白，大字间距 | 设计师、艺术类 |
| `creative` | 彩色左侧边栏，双栏布局 | 市场、创意类 |

### AI 扩展接口

项目已预置完整的 AI 功能骨架，激活时**无需修改业务代码**：

**`lib/ai-client.ts`** — 工厂模式，支持多供应商：

```typescript
// 已定义接口，切换供应商只需实现此接口
interface AIProvider {
  suggest(request: AIRequest): Promise<AISuggestion[]>
}

// 通过 AI_PROVIDER 环境变量选择供应商
// 目前返回占位错误，激活时替换实现即可
export function createAIClient(): AIProvider
```

**支持的供应商**（激活时按需实现）：

| 供应商 | 环境变量 | 说明 |
|--------|----------|------|
| OpenAI | `AI_PROVIDER=openai` | GPT-4o，效果最佳 |
| Anthropic | `AI_PROVIDER=anthropic` | Claude，中文理解优秀 |
| 通义千问 | `AI_PROVIDER=qwen` | 国内访问，无需代理 |
| 智谱 AI | `AI_PROVIDER=zhipu` | 国产模型，成本低 |

**`app/api/ai/suggest/route.ts`** — 已实现完整的权限检查链路：

```
POST /api/ai/suggest
  ├── 验证登录（NextAuth session）
  ├── 检查 membershipTier !== 'free'
  ├── 检查 aiQuotaUsed < aiQuotaLimit
  ├── 调用 createAIClient().suggest()    ← 激活时填充此处
  └── 递增 aiQuotaUsed
```

### 会员系统设计

数据库中已为会员功能预留字段，**业务逻辑插槽清晰**，接入支付时仅需实现对应 API：

```prisma
model User {
  membershipTier String    @default("free")  // free | pro | enterprise
  aiQuotaUsed    Int       @default(0)       // 本月已用 AI 次数
  aiQuotaLimit   Int       @default(0)       // 配额上限（free=0）
  membershipExp  DateTime?                   // 会员到期时间
}
```

**会员层级**：

| 层级 | AI 配额/月 | 价格（规划） |
|------|-----------|------------|
| Free | 0 次 | 永久免费 |
| Pro | 50 次 | ¥19/月 |
| Enterprise | 500 次 | ¥99/月 |

---

## API 文档

### 简历接口

| 方法 | 路径 | 说明 | 需要登录 |
|------|------|------|---------|
| `GET` | `/api/resumes` | 获取当前用户的简历列表 | ✅ |
| `POST` | `/api/resumes` | 新建简历（使用默认模板数据） | ✅ |
| `GET` | `/api/resumes/:id` | 获取单个简历详情 | ✅ |
| `PATCH` | `/api/resumes/:id` | 更新简历（auto-save 调用此接口） | ✅ |
| `DELETE` | `/api/resumes/:id` | 删除简历 | ✅ |
| `GET` | `/api/resumes/:id/export` | 导出 PDF（服务端渲染） | 可选（公开简历无需登录） |

### AI 接口（预留）

| 方法 | 路径 | 说明 | 需要 Pro |
|------|------|------|---------|
| `POST` | `/api/ai/suggest` | 获取 AI 简历优化建议 | ✅ |

**请求体**：

```json
{
  "resumeData": { /* Resume 对象 */ },
  "targetJob": "前端工程师"
}
```

**响应体**：

```json
[
  {
    "moduleId": "abc123",
    "field": "description",
    "original": "负责前端开发",
    "suggested": "主导前端架构设计与核心模块开发，推动页面性能提升 40%",
    "reason": "量化成果更具说服力，使用主动动词展示领导力"
  }
]
```

---

## 数据库 Schema

```prisma
model User {
  id             String    @id @default(cuid())
  email          String    @unique
  name           String?
  avatar         String?
  membershipTier String    @default("free")
  aiQuotaUsed    Int       @default(0)
  aiQuotaLimit   Int       @default(0)
  membershipExp  DateTime?
  resumes        Resume[]
  accounts       Account[]
  sessions       Session[]
  createdAt      DateTime  @default(now())
}

model Resume {
  id         String   @id @default(cuid())
  userId     String
  title      String   @default("我的简历")
  templateId String   @default("classic")
  themeColor String   @default("#4F46E5")
  modules    Json     // ResumeModule[] JSON 序列化
  isPublic   Boolean  @default(false)
  shareToken String?  @unique
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
}
```

`modules` 字段以 JSON 形式存储模块数组，每个模块结构：

```typescript
interface ResumeModule {
  id: string          // nanoid 生成
  type: ModuleType    // basicInfo | advantage | workExp | education | project | skills | awards | custom
  title: string       // 模块标题（用户可自定义）
  visible: boolean    // 控制模板中是否渲染
  order: number       // 拖拽排序依据
  data: Record<string, unknown>  // 各模块自定义数据结构
}
```

---

## 未来规划

### 近期（v1.1）

- [ ] **AI 智能优化**：接入 Claude / 通义千问，提供针对 JD 的简历改写建议
- [ ] **会员订阅**：微信支付 / 支付宝，Pro 会员开启 AI 功能
- [ ] **头像上传**：集成 S3/R2 存储，个人信息模块支持头像
- [ ] **Google OAuth**：完善第二登录渠道

### 中期（v1.2）

- [ ] **简历版本管理**：保存历史快照，支持回滚
- [ ] **模板社区**：用户投稿模板，经审核后上架
- [ ] **岗位适配评分**：粘贴 JD 后 AI 给出简历与岗位的匹配度评分
- [ ] **多语言简历**：中英文双版本一键切换

### 长期（v2.0）

- [ ] **简历投递追踪**：记录投递记录，追踪面试进度
- [ ] **协作编辑**：多人实时协作修改同一份简历（WS + CRDT）
- [ ] **移动端适配**：PWA + 响应式编辑器
- [ ] **企业版**：批量制作标准化简历，HR 筛选工具

---

## 贡献指南

欢迎任何形式的贡献！

### 开发流程

```bash
# Fork 并克隆
git clone https://github.com/your-fork/open-resume.git
cd open-resume
npm install

# 创建功能分支
git checkout -b feat/your-feature

# 开发并确保类型检查通过
npx tsc --noEmit

# 提交 PR
```

### 新增简历模板

1. 在 `components/templates/` 下新建目录，参考 `classic/Template.tsx`
2. 实现 `TemplateProps` 接口（`resume` + `themeColor` + `isPdfMode`）
3. 在 `TemplateRenderer.tsx` 的 `TEMPLATES` 中注册
4. 在 `TemplatePicker.tsx` 的 `TEMPLATES` 数组中添加元信息
5. 提交 PR，附上模板截图

### 接入新 AI 供应商

1. 在 `lib/ai-client.ts` 中实现 `AIProvider` 接口
2. 在 `createAIClient()` 的 switch 中添加 case
3. 在 `.env.example` 中说明所需环境变量

---

## License

[MIT](LICENSE) © 简历云 Open Resume

---

<div align="center">

如果这个项目对你有帮助，请给一个 ⭐ Star，这是对我们最大的支持！

</div>
