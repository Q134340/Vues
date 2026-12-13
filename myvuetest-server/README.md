# myvuetest-server · 后端

Express 5 + Prisma 6 + MySQL 8 的 REST API，为 `../myvuetest` 提供认证、收藏、统计与设置接口。

## 配置

复制 `.env.example` 为 `.env`，填写：

| 变量 | 说明 |
| --- | --- |
| `DATABASE_URL` | 开发库，必须带 `connection_limit=5&charset=utf8mb4` |
| `TEST_DATABASE_URL` | 测试库，`npm test` 使用 |
| `SHADOW_DATABASE_URL` | `migrate dev` 使用的影子库，建好并授权即可 |
| `JWT_SECRET` | 32 位以上随机字符串 |
| `PORT` | 默认 8080 |
| `CLIENT_ORIGIN` | 默认 `http://localhost:5173` |
| `NODE_ENV` | `development` / `test` / `production` |

`.env` 已在 `.gitignore` 中，不要提交。

## 初始化

```bash
npm install
npm run db:migrate    # prisma migrate dev
<<<<<<< HEAD
npm run db:seed       # 演示账号 demo / demo123456 + 10 条数据（含起止时间）
=======
npm run db:seed       # 演示账号 demo / demo123456 + 10 条数据
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
```

## 开发

```bash
npm run dev      # node --watch src/server.js
npm test         # Vitest + Supertest，跑在 mini_shelf_test
```

## 目录

```
prisma\
├─ schema.prisma   # User / MediaItem / Tag / MediaItemTag
├─ migrations\
├─ seed-data.js    # 10 条示例数据，固定 id 与 /covers/<id>.svg
└─ seed.js         # 幂等种子脚本
src\
├─ app.js          # 组装 Express，测试复用；生产托管 ../myvuetest/dist
├─ server.js       # 监听端口、优雅退出
├─ config\env.js   # Zod 校验环境变量
├─ lib\            # prisma / jwt / password / ApiError
├─ middleware\     # auth / validate / error
├─ routes\         # auth / items / stats
├─ controllers\
├─ services\
├─ schemas\        # Zod
└─ utils\serialize.js
<<<<<<< HEAD
tests\             # auth / items（含统计、隔离、回收站、导入回滚）
=======
tests\             # auth / items / stats / 隔离 / 导入回滚
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
```

## API 摘要

- `POST /api/auth/register`、`POST /api/auth/login`、`POST /api/auth/logout`
- `GET /api/auth/me`、`PATCH /api/auth/preferences`
- `GET /api/items`（`type` / `status` / `keyword` / `sort` / `page` / `size`）
<<<<<<< HEAD
- `GET /api/items/:id`、`POST /api/items`、`PATCH /api/items/:id`
- `DELETE /api/items/:id`（软删除，移入回收站）
- `GET /api/items/trash`、`POST /api/items/:id/restore`、`DELETE /api/items/:id/permanent`、`DELETE /api/items/trash`
- `GET /api/items/random`、`GET /api/items/export`、`POST /api/items/import`
- `POST /api/items/reset`、`DELETE /api/items`
- `GET /api/stats/summary`（含 `trashCount`）

枚举在数据库存大写，接口出入参使用小写；所有条目操作都带 `userId` 过滤。普通查询、统计、导出与随机只包含未删除条目。详细契约见根目录 `AGENTS.md`。

## 数据规则

- 状态切到 `doing` 时自动写入 `startedAt`，切到 `done` 时自动写入 `finishedAt`，切回 `wish` 时清空两者；
- 删除为软删除，条目进入回收站；只有 `/api/items/trash` 能读到已删除条目，恢复后回到普通列表；
- 类型变更时清空 `cover_url`，由前端回退到动态封面。
=======
- `GET /api/items/:id`、`POST /api/items`、`PATCH /api/items/:id`、`DELETE /api/items/:id`
- `GET /api/items/random`、`GET /api/items/export`、`POST /api/items/import`
- `POST /api/items/reset`、`DELETE /api/items`
- `GET /api/stats/summary`

枚举在数据库存大写，接口出入参使用小写；所有条目操作都带 `userId` 过滤。详细契约见根目录 `AGENTS.md`。
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
