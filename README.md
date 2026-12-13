# Mini Shelf · 书影音收藏馆

多用户的书 / 影 / 音收藏管理应用。前端 Vue 3 + Vite，后端 Express 5 + Prisma + MySQL 8，所有收藏、评分、备注和主题偏好都保存在数据库里。

## 目录

```
<<<<<<< HEAD
D:\learn\vue1\
=======
D:\learn\Vues\
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
├─ myvuetest\          # 前端（Vue 3 + Vue Router + Pinia + Vite）
├─ myvuetest-server\   # 后端（Express 5 + Prisma + MySQL）
├─ AGENTS.md        # 技术契约，改代码前先读
└─ .vscode\         # 任务、调试配置
```

## 首次运行

### 1. 准备数据库

用 MySQL 8.0.40 的 root 账号登录（密码不要写进任何文件），执行：

```sql
CREATE DATABASE IF NOT EXISTS mini_shelf
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS mini_shelf_test
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- prisma migrate dev 的影子库，建好并授权即可，不用手动建表
CREATE DATABASE IF NOT EXISTS mini_shelf_shadow
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'shelf_app'@'localhost' IDENTIFIED BY '换成你自己的密码';
GRANT ALL PRIVILEGES ON mini_shelf.* TO 'shelf_app'@'localhost';
GRANT ALL PRIVILEGES ON mini_shelf_test.* TO 'shelf_app'@'localhost';
GRANT ALL PRIVILEGES ON mini_shelf_shadow.* TO 'shelf_app'@'localhost';
FLUSH PRIVILEGES;
```

> 影子库和测试库都不参与日常运行，只在迁移和测试时使用。`DATABASE_URL`、`TEST_DATABASE_URL`、`SHADOW_DATABASE_URL` 三个连接串都要在 `.env` 里填好。

### 2. 配置后端环境变量

```bash
cd myvuetest-server
copy .env.example .env
```

编辑 `.env`：

- `DATABASE_URL` / `TEST_DATABASE_URL` / `SHADOW_DATABASE_URL` 里的密码改成上一步设置的密码；
- `JWT_SECRET` 换成 32 位以上的随机字符串（不要用示例值）；
- 端口默认 `8080`，前端代理默认指向它。

### 3. 安装依赖并初始化数据

```bash
# 后端
cd myvuetest-server
npm install
npm run db:migrate     # 建表
npm run db:seed        # 写入演示账号与 10 条示例数据

# 前端（另开一个终端）
cd ..\myvuetest
npm install
```

### 4. 启动

```bash
# 终端 A
cd myvuetest-server
npm run dev            # http://localhost:8080

# 终端 B
cd myvuetest
npm run dev            # http://localhost:5173
```

浏览器打开 <http://localhost:5173>，用演示账号登录：

| 用户名 | 密码 |
| --- | --- |
| `demo` | `demo123456` |

也可以直接在登录页注册新账号，新账号的收藏库是空的。

> VS Code 里按 `Ctrl+Shift+P`，运行「Tasks: Run Task」，选择「开发：同时启动前后端」即可一键启动；调试面板里也有「全栈：前后端一起启动」。

## 常用命令

### 后端（`myvuetest-server`）

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务（`node --watch`，端口 8080） |
| `npm start` | 以生产模式启动 |
| `npm run db:migrate` | 创建 / 更新数据库结构 |
| `npm run db:seed` | 写入演示数据（幂等） |
| `npm run db:reset` | 重置数据库并重新迁移（仅开发） |
| `npm test` | Vitest + Supertest，使用 `mini_shelf_test` 库 |
| `npm run db:studio` | 打开 Prisma Studio 查看数据 |

### 前端（`myvuetest`）

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | Vite 开发服务器（5173，占用时自动顺延） |
| `npm run build` | 构建到 `dist` |
| `npm run preview` | 预览构建结果 |
| `npm run gen:covers` | 重新生成 `public/covers` 下的 SVG 封面 |

## 生产部署

```bash
cd myvuetest
npm run build
cd ..\myvuetest-server
$env:NODE_ENV = 'production'
npm start
```

后端在 `NODE_ENV=production` 时会静态托管 `../myvuetest/dist`，并用正则做 SPA 回退，`/api` 之外的路径都返回 `index.html`。数据库仍使用本机 MySQL，无需 Docker。

## 功能

- 注册 / 登录 / 退出，JWT 放在 httpOnly Cookie 中，不同账号数据完全隔离；
<<<<<<< HEAD
- 首页：统计概览、最近添加（支持卡片 / 列表切换）、随机轮换封面、随机一条、按类型浏览、进行中 / 未开始 / 评分最高快捷入口；
- 收藏库：服务端搜索（250ms 防抖）、类型 / 状态筛选、排序、分页「加载更多」，支持卡片 / 列表两种展示形态，视图记在 URL `?view=list`；
- 标签：新增与编辑标签，点击标签可直接筛选收藏库；
- 详情：状态切换、星级评分、备注自动保存（600ms）、标题 / 类型 / 作者 / 年份编辑、标签编辑、开始与完成时间、删除二次确认；
- 回收站：删除先进入回收站，可恢复、永久删除或一键清空；
- 统计：类型、状态、评分分布与近 6 个月新增（按 Asia/Shanghai 计算），并显示回收站数量；
- 设置：主题持久化到账号、JSON 导入导出、恢复示例数据、清空收藏、回收站入口；
- 全局悬停提示（`v-tip`），支持键盘聚焦与视口边缘翻转；
=======
- 首页：统计概览、最近添加、随机一条、按类型浏览；
- 收藏库：服务端搜索（250ms 防抖）、类型 / 状态筛选、排序、分页「加载更多」；
- 详情：状态切换、星级评分、备注自动保存（600ms）、标题 / 类型 / 作者 / 年份编辑、删除二次确认；
- 统计：类型、状态、评分分布与近 6 个月新增（按 Asia/Shanghai 计算）；
- 设置：主题持久化到账号、JSON 导入导出、恢复示例数据、清空收藏；
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
- 亮 / 暗主题、响应式布局、404 页、页面过渡；
- 类型切换后自动回退到按条目生成的渐变封面。

## 说明

- 接口契约、数据库结构和代码规范见根目录 `AGENTS.md`；
- 业务数据不写入 localStorage / sessionStorage；
- 封面 SVG 位于 `myvuetest/public/covers/`，数据库只保存 `/covers/<id>.svg` 这样的稳定路径。
