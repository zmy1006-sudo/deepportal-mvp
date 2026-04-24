# DeepPortal - AI 大模型集成门户

## 项目概述

DeepPortal 是一个 AI 大模型集成门户（Multi-LLM Decision Operating System），通过并行调用多个顶尖大模型，自动比较、分析冲突、识别风险，并给出综合最优结论，大幅提升决策质量和效率。

## 核心功能

- 统一输入中心：支持文本输入，多轮上下文
- 多模型路由：同时调用 DeepSeek、通义千问、豆包、Kimi
- 并行请求：异步非阻塞，大幅减少响应时间
- API 密钥管理：前端动态配置，无需重启
- 结果卡片式展示：支持 Markdown 渲染
- 对话历史存储：PostgreSQL 持久化
- Redis 缓存：提升高频问题响应速度

## 技术架构

- 前端：Next.js + React + TypeScript + TailwindCSS
- 后端：FastAPI (Python 3.11)
- 数据库：PostgreSQL + Redis
- 部署：Docker Compose

## 快速开始

### 前置要求

- 安装 Docker 和 Docker Compose（>= 1.29）
- 获取阿里百炼 API Key（https://bailian.console.aliyun.com/）
- 获取火山方舟 Access Key（https://console.volcengine.com/ark/）

### 启动服务

```bash
# 1. 进入项目目录
cd deepportal-mvp

# 2. 启动所有服务
docker-compose up -d

# 3. 等待镜像构建完成（首次约 3-5 分钟）

# 4. 打开浏览器访问 http://localhost:3000
```

### 配置 API 密钥

首次访问时，点击页面右上角「API 设置」，默认已预填以下密钥：

- 阿里百炼：`sk-279e8fdb2b4846718ef5b6005e64591a`
- 火山方舟 Access Key：`ark-6ca300ca-1eaa-4c8a-8eac-1b8ecc7a0439-5b468`

你也可以修改为自己的密钥。

### 验证运行

在输入框中输入任意问题（如“介绍一下人工智能的发展历程”），点击「同时提问」。约 10-15 秒后，页面会显示四个模型的并行回答。

### 停止服务

```bash
docker-compose down
```

## 项目结构

```
deepportal-mvp/
├── backend/          # 后端 FastAPI 服务
├── frontend/         # 前端 Next.js 应用
├── docker-compose.yml # Docker Compose 配置
├── .gitignore
└── README.md
```

## 后续开发计划

### Phase 2（核心壁垒 – 6周）

实现 **AI Judge Engine**：
- 匿名化处理（剥除模型标签）
- 交叉评估（每个模型对其他模型的答案进行评分）
- 投票聚合与排序
- 主席模型（如 DeepSeek）生成最终综合分析结论
- 报告导出（PDF/Word）

### Phase 3（企业版 – 3个月）

- 私有知识库（RAG，基于 Qdrant）
- 团队协作与多租户
- 审计日志
- 自定义模型组合（付费用户）
- 开放 API 供第三方集成

## 商业模式

| 套餐 | 价格 | 核心权益 |
|------|------|----------|
| 免费版 | ¥0 | 每日 50 次调用，默认四模型，基础并排结果 |
| 专业版 | ¥99/月 | 无限调用，自定义模型组合，高级仲裁+报告导出 |
| 企业版 | ¥1999/月起 | 私有知识库、团队协作、私有部署、专属支持 |
| 私有部署 | ¥10 万+ | 全量代码、定制开发、独立服务器部署 |

## 常见问题

**Q1: 为什么不用 Playwright 爬取免费网页版？**
A: 违反服务条款、稳定性差、维护成本极高。我们采用官方 API 免费额度，合规且稳定。

**Q2: 免费额度用完了怎么办？**
A: 可以注册多个账号（阿里百炼、火山方舟）获取多份免费额度，或在界面中更换自己的 API Key。

**Q3: 能否添加其他模型（如 GPT-4o, Claude）？**
A: 可以。在 Phase 2 之后，付费用户可以通过配置自己的付费 API Key 来接入任何 OpenAI 兼容的模型。

**Q4: 生产环境如何扩展？**
A: 使用 Kubernetes 部署多个后端副本，前端使用负载均衡。数据库和 Redis 可选用云托管服务。

## 总结

DeepPortal MVP 已经成功构建了一个可工作的基础版本：**一次输入，四个顶尖模型并行回答，并提供可扩展的架构**。该版本已经具备：

- 完整的前后端分离架构
- 动态 API 密钥管理
- 缓存与持久化
- 一键 Docker 部署

下一步的核心是 **AI Judge Engine**，它将成为产品的护城河，让 DeepPortal 从“多模型展示器”升级为“智能决策系统”。