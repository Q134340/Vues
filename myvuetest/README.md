# myvuetest · 前端

Vue 3 + Vue Router 4 + Pinia 3 + Vite 8 的单页应用，配合 `../myvuetest-server` 使用。

## 开发

```bash
npm install
npm run dev
```

开发服务器在 5173（被占用时自动顺延），`/api` 请求由 Vite 代理到 `http://localhost:8080`，浏览器侧保持同源，登录 Cookie 才能正常携带。

```bash
npm run build    # 构建到 dist
npm run preview  # 预览构建结果
```

## 页面

| 路由 | 说明 |
| --- | --- |
| `/login` | 登录 / 注册（两个 Tab），支持 demo 账号一键填入 |
<<<<<<< HEAD
| `/` | 首页：统计卡片、最近添加（卡片 / 列表切换）、随机轮换封面、随机一条、快捷筛选、按类型浏览 |
| `/shelf` | 收藏库：服务端搜索、筛选、排序、分页加载更多、添加弹窗、卡片 / 列表切换 |
| `/shelf/:id` | 详情：状态、评分、备注自动保存、标签、信息编辑、删除确认（移入回收站） |
| `/stats` | 统计：类型 / 状态 / 评分分布、近 6 个月新增 |
| `/settings` | 设置：账号信息、主题、导入导出、恢复 / 清空、回收站入口 |
| `/trash` | 回收站：恢复、永久删除、清空 |

除 `/login` 与 404 外，全部路由都要求登录；未登录访问会跳转到 `/login?redirect=原路径`。

## 展示形态

首页「最近添加」和收藏库都支持「卡片 / 列表」两种形态，默认卡片：

- 卡片：封面网格，沿用 4 / 3 / 2 / 1 列的响应式断点；
- 列表：一行一条，展示封面、标题、类型 / 年份、作者、状态、评分、标签与更新时间；
- 切换结果写入 URL（`/?view=list` 或 `/shelf?view=list`），刷新、前进后退、分享链接都会保持，不写入 `localStorage` / `sessionStorage`。

=======
| `/` | 首页：统计卡片、最近添加、随机一条、按类型浏览 |
| `/shelf` | 收藏库：服务端搜索、筛选、排序、分页加载更多、添加弹窗 |
| `/shelf/:id` | 详情：状态、评分、备注自动保存、信息编辑、删除确认 |
| `/stats` | 统计：类型 / 状态 / 评分分布、近 6 个月新增 |
| `/settings` | 设置：账号信息、主题、导入导出、恢复 / 清空 |

除 `/login` 与 404 外，全部路由都要求登录；未登录访问会跳转到 `/login?redirect=原路径`。

>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
## 目录

```
src\
├─ api\          # http.js 统一 /api 前缀、credentials: 'include'
<<<<<<< HEAD
├─ components\   # NavBar / MediaCard / MediaRow / CoverArt / StarRating / BaseModal...
├─ composables\  # useTheme（只改 DOM，主题值由 auth store 存数据库）
├─ directives\   # tooltip.js（v-tip 全局单例提示）
├─ router\       # 路由与登录守卫
├─ stores\       # auth（用户 / 主题）、shelf（列表 / 统计 / 增删改查 / 回收站）
├─ utils\        # 常量、标签解析与封面配色
└─ views\        # 8 个页面（含登录、回收站与 404）
=======
├─ components\   # NavBar / MediaCard / CoverArt / StarRating / BaseModal...
├─ composables\  # useTheme（只改 DOM，主题值由 auth store 存数据库）
├─ router\       # 路由与登录守卫
├─ stores\       # auth（用户 / 主题）、shelf（列表 / 统计 / 增删改查）
├─ utils\        # 常量与封面配色
└─ views\        # 7 个页面
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
```

## 封面

10 张示例封面是脚本生成的 SVG，位于 `public/covers/`，通过 `/covers/<id>.svg` 访问：

```bash
npm run gen:covers
```

数据源在 `src/data/items.js`（与后端 `prisma/seed-data.js` 保持一致）。数据库里的封面只保存稳定路径，不含构建哈希。没有封面或图片加载失败时，`CoverArt.vue` 会根据条目 `id` / `type` 生成渐变占位封面。

## 数据

前端不使用 `localStorage` / `sessionStorage` 保存任何业务数据。收藏、统计、主题全部通过 `/api` 读写 MySQL。
