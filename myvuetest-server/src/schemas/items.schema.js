import { z } from 'zod'

const typeEnum = z.enum(['book', 'movie', 'music'], { message: '类型只能是 book、movie 或 music' })
const statusEnum = z.enum(['wish', 'doing', 'done'], { message: '状态只能是 wish、doing 或 done' })
const tagSchema = z.string().trim().min(1, '标签不能为空').max(50, '单个标签最多 50 个字符')

const titleSchema = z.string().trim().min(1, '标题不能为空').max(200, '标题最多 200 个字符')
const creatorSchema = z.string().trim().max(120, '作者最多 120 个字符')
const yearSchema = z
  .number({ message: '年份必须是数字' })
  .int('年份必须是整数')
  .min(1800, '年份不能早于 1800')
  .max(2100, '年份不能晚于 2100')
const ratingSchema = z.number({ message: '评分必须是数字' }).int().min(0).max(5)
const noteSchema = z.string().max(10000, '备注最多 10000 个字符')
const tagsSchema = z.array(tagSchema).max(20, '最多 20 个标签')
const coverUrlSchema = z.string().trim().max(500, '封面地址最多 500 个字符')

<<<<<<< HEAD
const itemCreateBaseSchema = z
=======
export const itemCreateSchema = z
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  .object({
    title: titleSchema,
    type: typeEnum.default('book'),
    creator: creatorSchema.optional().default(''),
    year: yearSchema.nullable().optional().default(null),
    status: statusEnum.default('wish'),
    rating: ratingSchema.optional().default(0),
    note: noteSchema.optional().default(''),
    tags: tagsSchema.optional().default([]),
    coverUrl: coverUrlSchema.nullable().optional(),
  })
  .strict()

<<<<<<< HEAD
export const itemCreateSchema = itemCreateBaseSchema

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
export const itemUpdateSchema = z
  .object({
    title: titleSchema.optional(),
    type: typeEnum.optional(),
    creator: creatorSchema.optional(),
    year: yearSchema.nullable().optional(),
    status: statusEnum.optional(),
    rating: ratingSchema.optional(),
    note: noteSchema.optional(),
    tags: tagsSchema.optional(),
    coverUrl: coverUrlSchema.nullable().optional(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, { message: '没有需要更新的字段' })

export const itemQuerySchema = z.object({
  type: typeEnum.optional(),
  status: statusEnum.optional(),
  keyword: z.string().trim().max(100).optional(),
  sort: z.enum(['recent', 'rating', 'title']).default('recent'),
  page: z.coerce.number().int().min(1).default(1),
  size: z.coerce.number().int().min(1).max(100).default(12),
})

<<<<<<< HEAD
// 导入要兼容本应用导出的文件：额外带上 id 与时间字段时保留可识别的时间
const itemImportItemSchema = itemCreateBaseSchema.extend({
  id: z.string().max(32).optional(),
  startedAt: z.string().datetime({ offset: true }).nullable().optional(),
  finishedAt: z.string().datetime({ offset: true }).nullable().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  deletedAt: z.string().nullable().optional(),
=======
// 导入要兼容本应用导出的文件：额外带上 id 与时间字段时忽略它们
const itemImportItemSchema = itemCreateSchema.extend({
  id: z.string().max(32).optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
})

export const itemImportSchema = z
  .array(itemImportItemSchema)
  .min(0)
  .max(1000, '一次最多导入 1000 条收藏')
