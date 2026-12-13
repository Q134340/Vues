# AGENTS.md — Mini Shelf 全栈项目开发规范

> 本文件是本工作区的**技术契约**。任何代码改动前先读这里；契约需要变更时，先改本文件，再改代码。
<<<<<<< HEAD
> 适用于 `D:\learn\vue1` 下的 `myvuetest`（前端）与 `myvuetest-server`（后端）。`myvue1` 不属于本项目，禁止改动。
=======
> 适用于 `D:\learn\Vues` 下的 `myvuetest`（前端）与 `myvuetest-server`（后端）。`myvue1` 不属于本项目，禁止改动。
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c

## 1. 项目定位

Mini Shelf（书影音收藏馆）是一个**多用户**的书 / 影 / 音收藏管理应用。

- 前端：Vue 3 单页应用，保留现有视觉、页面与交互。
- 后端：Node.js REST API + MySQL，所有业务数据与用户偏好**只存数据库**。
- 每个用户只能看到、修改自己的数据。

## 2. 运行环境（已确认）

| 项 | 值 |
|---|---|
| OS | Windows，PowerShell |
| Node | 22.17.0 |
| npm | 10.9.2（registry: npmmirror） |
| MySQL | 8.0.40，`D:\mysql\mysql-8.0.40-winx64`，端口 **3306** |
| 另一个 MySQL 5.7 | 端口 **33061**，**本项目不得连接、不得操作** |
| 后端端口 | 8080 |
| 前端端口 | 5173（5173 被占用时 Vite 自动顺延） |
| 不使用 Docker | 全部本机运行 |

MySQL 服务器 `character_set_server=utf8mb3`、`max_connections=20`，因此：
- 建库必须显式 `CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`；
- Prisma 连接串必须带 `connection_limit=5`。

## 3. 架构

```
浏览器
  │  http://localhost:5173
  ├─ Vue 3 + Vite（前端，SPA）
  │     └─ /api/* ──Vite 代理──▶ http://localhost:8080
  └─ Express 5（后端）
        └─ Prisma ──▶ MySQL 8.0.40 / mini_shelf
```

生产形态：`myvuetest` 构建出 `dist`，由 Express 静态托管并提供 SPA 回退，单 Node 进程运行。

## 4. 技术栈（锁定，不得擅自替换）

| 层 | 选择 |
|---|---|
| 后端框架 | Express 5 |
| 语言 | JavaScript ESM（不用 TypeScript） |
| ORM | Prisma 6 + `@prisma/client` |
| 数据库 | MySQL 8.0.40 |
| 校验 | Zod |
| 认证 | JWT + httpOnly Cookie + bcryptjs |
| 日志 | morgan |
| 安全 | helmet、cors、cookie-parser |
| 测试 | Vitest + Supertest |
| 前端 | Vue 3.5 + Vue Router 4 + Pinia 3 + Vite 8 |

## 5. 目录结构

```
<<<<<<< HEAD
D:\learn\vue1\
=======
D:\learn\Vues\
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
├─ AGENTS.md
├─ .vscode\                       # 工作区任务、调试、推荐插件
├─ myvuetest\                        # 前端（已存在）
│  ├─ public\covers\*.svg         # 10 张静态封面
│  ├─ scripts\gen-covers.mjs      # 封面生成脚本，输出到 public/covers
│  └─ src\
│     ├─ api\                     # http.js / auth.js / items.js / stats.js
│     ├─ stores\                  # auth.js / shelf.js
│     ├─ views\                   # 含新增 LoginView.vue
│     ├─ components\              # 保留现有组件
<<<<<<< HEAD
│     ├─ directives\tooltip.js    # v-tip 全局悬停提示
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
│     └─ utils\constants.js       # 类型/状态的中文文案与 emoji
└─ myvuetest-server\                 # 后端
   ├─ prisma\
   │  ├─ schema.prisma
   │  ├─ migrations\
   │  ├─ seed.js
   │  └─ seed-data.js             # 10 条示例数据 + 固定 id
   ├─ src\
   │  ├─ app.js                   # 组装 Express，供测试复用
   │  ├─ server.js                # 监听 8080
   │  ├─ config\env.js
   │  ├─ lib\prisma.js / jwt.js / password.js / ApiError.js
   │  ├─ middleware\auth.js / validate.js / error.js
   │  ├─ routes\auth.routes.js / items.routes.js / stats.routes.js
   │  ├─ controllers\
   │  ├─ services\
   │  ├─ schemas\                 # Zod
   │  └─ utils\serialize.js
   ├─ tests\
   ├─ .env                        # 不入库
   ├─ .env.example
   └─ package.json
```

## 6. 数据库契约

库：`mini_shelf`（开发）、`mini_shelf_test`（测试）、`mini_shelf_shadow`（`prisma migrate dev` 的影子库）。账号：`shelf_app@localhost`，仅授权这三个库。
**root 密码不得写入任何项目文件、README 或提交记录。**

### 6.1 表

**app_user**
| 列 | 类型 | 说明 |
|---|---|---|
| id | INT PK AUTO_INCREMENT | |
| username | VARCHAR(50) UNIQUE | 3–20 位字母/数字/下划线 |
| password_hash | VARCHAR(100) | bcrypt，成本 10 |
| nickname | VARCHAR(50) NULL | 展示名 |
| theme | VARCHAR(10) | `light` / `dark`，默认 `light` |
| created_at | DATETIME(3) | |

**media_item**
| 列 | 类型 | 说明 |
|---|---|---|
| id | VARCHAR(32) PK | 种子用固定 id（如 `santi`），新建用 cuid |
| user_id | INT FK → app_user.id | onDelete: Cascade |
| title | VARCHAR(200) NOT NULL | |
| type | ENUM('BOOK','MOVIE','MUSIC') | DB 存大写 |
| creator | VARCHAR(120) NULL | 作者 / 导演 / 歌手 |
| release_year | INT NULL | 1800–2100 |
| status | ENUM('WISH','DOING','DONE') | 默认 WISH |
| rating | TINYINT | 0–5，默认 0 |
| note | TEXT NULL | |
| cover_url | VARCHAR(500) NULL | 如 `/covers/santi.svg` |
<<<<<<< HEAD
| started_at | DATETIME(3) NULL | 开始时间，状态切到 DOING 时自动写入 |
| finished_at | DATETIME(3) NULL | 完成时间，状态切到 DONE 时自动写入 |
| deleted_at | DATETIME(3) NULL | 软删除时间，非空表示在回收站 |
| created_at / updated_at | DATETIME(3) | updated_at 由 Prisma 维护 |

索引：`(user_id, type)`、`(user_id, status)`、`(user_id, created_at)`、`(user_id, deleted_at)`。
=======
| created_at / updated_at | DATETIME(3) | updated_at 由 Prisma 维护 |

索引：`(user_id, type)`、`(user_id, status)`、`(user_id, created_at)`。
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c

**tag**：`id INT PK`、`user_id INT`、`name VARCHAR(50)`，`UNIQUE(user_id, name)`。
**media_item_tag**：`media_item_id` + `tag_id` 联合主键，双向 onDelete: Cascade。

### 6.2 规则

- id 必须是**字符串**返回给前端，保证 `/shelf/santi` 这类链接有效。
- 枚举在数据库用大写，API 出参用小写（`book|movie|music`、`wish|doing|done`）。
- 时间以 ISO 8601 字符串返回。
- 所有条目查询**必须**带 `userId` 条件；写操作必须校验条目归属。
<<<<<<< HEAD
- 普通查询、统计、导出、随机、详情一律排除 `deleted_at` 非空的条目；只有回收站接口可以读取它们。
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
- 迁移一律用 `prisma migrate`，禁止手工改库或用 `db push` 代替正式迁移。

## 7. API 契约

前缀 `/api`。除注册/登录/健康检查外，全部需要登录态。

### 7.1 认证

| 方法 | 路径 | 请求体 | 说明 |
|---|---|---|---|
| POST | `/api/auth/register` | `{ username, password, nickname? }` | 成功即登录 |
| POST | `/api/auth/login` | `{ username, password }` | 写 httpOnly Cookie |
| POST | `/api/auth/logout` | — | 清 Cookie |
| GET | `/api/auth/me` | — | `{ user, theme }` |
| PATCH | `/api/auth/preferences` | `{ theme }` | 保存主题 |

- Cookie 名 `ms_token`，`httpOnly: true`，`sameSite: 'lax'`，`path: '/'`，7 天，生产加 `secure`。
- JWT payload：`{ sub: userId }`，密钥来自 `JWT_SECRET`。
- 不同时返回 token 给前端 JS，避免 XSS 窃取。

### 7.2 条目

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/items` | 查询：`type`、`status`、`keyword`、`sort`、`page`、`size` |
| GET | `/api/items/:id` | 详情 |
| POST | `/api/items` | 新增 |
<<<<<<< HEAD
| PATCH | `/api/items/:id` | 局部更新（含 type、标签） |
| DELETE | `/api/items/:id` | 软删除，移入回收站 |
| GET | `/api/items/trash` | 回收站列表（含 `deletedAt`） |
| POST | `/api/items/:id/restore` | 从回收站恢复 |
| DELETE | `/api/items/:id/permanent` | 永久删除回收站中的条目 |
| DELETE | `/api/items/trash` | 清空回收站 |
=======
| PATCH | `/api/items/:id` | 局部更新（含 type） |
| DELETE | `/api/items/:id` | 删除 |
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
| GET | `/api/items/random` | 随机一条，空库 404 |
| GET | `/api/items/export` | 返回原始数组（兼容旧备份文件） |
| POST | `/api/items/import` | 请求体为数组，事务内整体替换 |
| POST | `/api/items/reset` | 恢复该用户的 10 条示例数据 |
| DELETE | `/api/items` | 清空该用户全部条目 |

- `sort` 白名单：`recent`（默认）、`rating`、`title`。
- `page` 从 1 开始，`size` 默认 12、最大 100。
- 列表响应：

```json
{
<<<<<<< HEAD
  "items": [ { "id": "santi", "title": "三体", "type": "book", "creator": "刘慈欣", "year": 2008, "status": "done", "rating": 5, "note": "", "tags": ["科幻"], "coverUrl": "/covers/santi.svg", "startedAt": "...", "finishedAt": "...", "createdAt": "...", "updatedAt": "..." } ],
=======
  "items": [ { "id": "santi", "title": "三体", "type": "book", "creator": "刘慈欣", "year": 2008, "status": "done", "rating": 5, "note": "", "tags": ["科幻"], "coverUrl": "/covers/santi.svg", "createdAt": "...", "updatedAt": "..." } ],
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  "pagination": { "page": 1, "size": 12, "total": 10, "totalPages": 1 }
}
```

- **类型变更时必须把 `cover_url` 置空**，让前端回退到 `CoverArt` 动态封面。
- 更新历史条目（种子固定 id）时保留原 id。
- PATCH 只更新请求体中出现的字段；`tags` 传数组即整体替换。
<<<<<<< HEAD
- 状态切到 `doing` 时若 `started_at` 为空则写入当前时间；切到 `done` 时写入 `finished_at`（`started_at` 为空则一并补上）；切回 `wish` 时清空两个时间，避免旧日期误导。
- 回收站条目只能通过 `/api/items/trash` 读取；`GET /api/items/:id`、更新、随机、导出、统计均不包含已删除条目。
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c

### 7.3 统计

`GET /api/stats/summary` 一次返回统计页与首页需要的全部数据：

```json
{
  "total": 10, "done": 6, "doing": 2, "wish": 2,
<<<<<<< HEAD
  "avgRating": 4.6, "ratedCount": 8, "dataSizeBytes": 3686, "trashCount": 1,
=======
  "avgRating": 4.6, "ratedCount": 8, "dataSizeBytes": 3686,
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  "typeStats": [ { "key": "book", "count": 3 }, { "key": "movie", "count": 5 }, { "key": "music", "count": 2 } ],
  "statusStats": [ { "key": "done", "count": 6 }, { "key": "doing", "count": 2 }, { "key": "wish", "count": 2 } ],
  "ratingStats": [ { "score": 5, "count": 5 } ],
  "monthlyStats": [ { "key": "2026-7", "label": "7月", "count": 1 } ]
}
```

- 中文标签与 emoji 由前端 `utils/constants.js` 提供，后端只返回 key + count。
- 月度统计固定近 6 个月（含当月），按 `Asia/Shanghai` 计算：
  `DATE_FORMAT(CONVERT_TZ(created_at, '+00:00', '+08:00'), '%Y-%m')`。
- `dataSizeBytes` 为近似值（字段字符长度 + 每条固定开销），前端标注“约”。

### 7.4 错误

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "参数不合法", "fields": { "title": "标题不能为空" } } }
```

| HTTP | code |
|---|---|
| 400 | `VALIDATION_ERROR` |
| 401 | `UNAUTHORIZED` |
| 404 | `NOT_FOUND` |
| 409 | `CONFLICT`（用户名已存在） |
| 500 | `INTERNAL_ERROR` |

生产环境不得把堆栈返回给客户端；错误统一由错误中间件兜底。

## 8. 前端契约

### 8.1 API 层

- `src/api/http.js`：统一 `/api` 前缀、`credentials: 'include'`、JSON 解析、错误对象化、401 时跳转 `/login`。
- 页面与 store **不得**直接写 `fetch`，一律经过 api 层。
- 成功后不解包多余层级：列表返回 `{ items, pagination }` 原样使用。

### 8.2 Store

- `stores/auth.js`：`user`、`theme`、`ready`、`login`、`register`、`logout`、`bootstrap`、`setTheme`。
- `stores/shelf.js`：异步。
<<<<<<< HEAD
  - 状态：`items`、`pagination`、`summary`、`recentItems`、`trashItems`、`loading`、`error`。
  - 方法：`loadItems(params)`、`loadMore()`、`loadSummary()`、`loadRecent()`、`fetchItem(id)`、`addItem`、`updateItem`、`removeItem`、`loadTrash()`、`restoreItem(id)`、`deletePermanently(id)`、`emptyTrash()`、`randomItem`、`exportData`、`importData`、`resetData`、`clearData`。
=======
  - 状态：`items`、`pagination`、`summary`、`recentItems`、`loading`、`error`。
  - 方法：`loadItems(params)`、`loadMore()`、`loadSummary()`、`loadRecent()`、`fetchItem(id)`、`addItem`、`updateItem`、`removeItem`、`randomItem`、`exportData`、`importData`、`resetData`、`clearData`。
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  - 所有写操作成功后刷新 `summary` 与当前查询。
- 收藏库的搜索/筛选/排序/分页**全部走服务端**；输入框保留 250ms 防抖。
- 详情页按路由 id 单独请求，不依赖列表是否加载过。

### 8.3 路由与登录

- 新增 `/login`（登录 / 注册两个 Tab）。
<<<<<<< HEAD
- `meta.requiresAuth: true` 保护 `/`、`/shelf`、`/shelf/:id`、`/stats`、`/settings`、`/trash`。
=======
- `meta.requiresAuth: true` 保护 `/`、`/shelf`、`/shelf/:id`、`/stats`、`/settings`。
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
- 全局守卫：未登录 → `/login?redirect=原路径`；已登录访问 `/login` → `/`。
- 启动时调用一次 `/api/auth/me`；共享 Promise，避免重复请求。
- 导航栏显示昵称与退出按钮。

### 8.4 数据存储禁令

- **禁止**把收藏、统计、主题等业务数据写入 `localStorage` / `sessionStorage`。
- 现有 `myvuetest:shelf`、`myvuetest:theme` 的读写逻辑必须删除。
- 主题只存 `app_user.theme`，通过 `/api/auth/me` 和 `/api/auth/preferences` 读写。

### 8.5 UI 不变量

- 保留现有视觉：配色、圆角、卡片、渐变 Hero、亮/暗主题、响应式断点。
- 保留：搜索防抖、Enter 提交、星级评分、备注自动保存（600ms）、删除二次确认、导入导出、恢复/清空确认、404 页、页面过渡、标题随路由变化。
- 新增：登录页、编辑信息表单（标题/类型/作者/年份）、加载状态、错误提示、加载更多。
<<<<<<< HEAD
- 新增：按钮、导航、卡片等可交互元素的悬停提示（`v-tip` 指令，全局单例浮层，支持键盘聚焦与视口边缘翻转）。
- 新增：标签编辑与标签筛选、开始/完成时间、回收站（恢复 / 永久删除 / 清空）。
- 新增：首页「最近添加」与收藏库均支持「卡片 / 列表」两种展示形态，默认卡片；列表为“详细信息”风格，一行一条，复用状态、评分与标签信息。
- 首页 Hero 展示三张收藏封面，从收藏中随机抽取并每 5 秒左右轮换一次（悬停或键盘聚焦时暂停），点击封面进入对应详情；没有静态封面时用 `CoverArt` 动态封面兜底。提供「进行中 / 还没开始 / 评分最高」快捷入口，进入收藏库时沿用当前列表 / 卡片形态。
- 首页加载时显示统计与列表骨架屏；空库时 Hero 改为添加引导，随机按钮禁用。
- 视图写在 URL `?view=list`，默认卡片时不带参数；刷新、前进后退、外部链接都要保持视图，**不得**写入浏览器存储。
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
- 详情页类型切换后，封面必须回退为 `CoverArt` 动态封面，不能出现“图书”封面配“音乐”类型。
- 状态文案按载体区分：书用“想读/在读/读完”，影视用“想看/在看/看完”，音乐用“想听/在听/听完”；类型不明确的混合场景（统计、筛选标签）用“未开始/进行中/已完成”。实现见 `src/utils/constants.js` 的 `statusMeta(key, type)` 与 `GENERIC_STATUS_LABELS`。

## 9. 封面

- 10 张 SVG 放 `myvuetest/public/covers/`，通过 `/covers/<id>.svg` 访问。
- 数据库存稳定路径，不含构建哈希。
- `scripts/gen-covers.mjs` 输出目录改为 `public/covers`。
- 删除 `src/data/seed.js`、`hydrateCover` 以及 `src/assets/covers/`。
- 无封面或加载失败时由 `CoverArt.vue` 按 `id`/`type` 生成渐变封面。

## 10. 种子数据

- 演示账号：`demo / demo123456`，昵称「演示用户」。
- 10 条收藏沿用现有 `myvuetest/src/data/items.js` 的内容，固定 id：
  `santi`、`huozhe`、`bainiangudu`、`interstellar`、`farewell-concubine`、
  `spirited-away`、`the-matrix`、`fantasy`、`ordinary-road`、`legend-of-1900`。
- 封面分别指向 `/covers/<id>.svg`。
- `prisma/seed.js` 需幂等：重复执行不产生重复用户或条目。

## 11. 命令

后端（`myvuetest-server`）：

```bash
npm run dev          # node --watch src/server.js，端口 8080
npm run db:migrate   # prisma migrate dev
npm run db:seed      # prisma db seed
npm run db:reset     # prisma migrate reset --force（仅开发）
npm test             # Vitest + Supertest
```

前端（`myvuetest`）：

```bash
npm run dev          # Vite，5173
npm run build        # 产出 dist
npm run gen:covers   # 重新生成封面到 public/covers
```

首次运行顺序：建库建账号 → `npm install`（两端）→ `db:migrate` → `db:seed` → 起后端 → 起前端。

## 12. 环境变量（`myvuetest-server/.env`）

```
DATABASE_URL="mysql://shelf_app:<password>@localhost:3306/mini_shelf?connection_limit=5&charset=utf8mb4"
TEST_DATABASE_URL="mysql://shelf_app:<password>@localhost:3306/mini_shelf_test?connection_limit=5&charset=utf8mb4"
SHADOW_DATABASE_URL="mysql://shelf_app:<password>@localhost:3306/mini_shelf_shadow?connection_limit=5&charset=utf8mb4"
JWT_SECRET="<随机长字符串>"
PORT=8080
CLIENT_ORIGIN="http://localhost:5173"
NODE_ENV=development
```

`.env` 必须加入 `.gitignore`；仓库只保留 `.env.example`。

## 13. 测试与验收

后端测试至少覆盖：

1. 注册、重复用户名（409）、登录、错误密码（401）、登出。
2. 未登录访问条目接口返回 401。
3. 条目 CRUD；类型变更后 `coverUrl` 为空。
4. 两个用户的数据互不可见（列表、详情、更新、删除均验证）。
5. 筛选 / 搜索 / 排序 / 分页边界（size 上限、超出页码）。
6. 导入事务：非法数据整体失败，库中数据不变。
7. 统计数字与库中数据一致。

每个阶段完成的标志：

- 后端：`npm test` 全绿；
- 前端：`npm run build` 通过；
- 手工：登录两个账号，互相看不到数据；新增/编辑/删除/导入导出/主题刷新后仍正确。

## 14. 部署

1. `cd myvuetest && npm run build`
2. 后端 `express.static` 指向 `../myvuetest/dist`
3. SPA 回退使用 Express 5 正则：`app.get(/^(?!\/api).*/, ...)`，**不能**用 `'*'`
4. `node src/server.js`，MySQL 保持本机服务

## 15. 代码规范

- ESM；2 空格缩进；单引号；**不写分号**（与现有前端一致）。
- 文件名小写，多词用点号或短横线（`items.controller.js`）。
- 变量/函数英文，界面文案与注释中文。
- 路由只做参数解析与响应，业务在 service，校验在 Zod schema。
- 不引入新依赖除非确有必要，并在本文件第 4 节登记。
- 提交前自查：无 `console.log` 调试残留、无硬编码密码、无未使用导入。

## 16. 禁止事项

- 禁止改动 `myvue1`。
- 禁止删除或重做现有页面与视觉设计。
- 禁止把业务数据放回浏览器存储。
- 禁止跳过 `userId` 过滤。
- 禁止在响应中返回 `password_hash`。
- 禁止把 root 密码写入文件或文档。
- 禁止连接 33061 的 MySQL 5.7 实例。
- 禁止使用 `db push` 代替迁移。
- 禁止静默修改 API 契约；如需变更，先更新本文件。
