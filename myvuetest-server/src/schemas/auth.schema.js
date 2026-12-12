import { z } from 'zod'

export const registerSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, '用户名至少 3 个字符')
      .max(20, '用户名最多 20 个字符')
      .regex(/^[A-Za-z0-9_]+$/, '用户名只能包含字母、数字和下划线'),
    password: z.string().min(6, '密码至少 6 位').max(64, '密码最多 64 位'),
    nickname: z.string().trim().max(50, '昵称最多 50 个字符').optional(),
  })
  .strict()

export const loginSchema = z
  .object({
    username: z.string().trim().min(1, '请输入用户名'),
    password: z.string().min(1, '请输入密码'),
  })
  .strict()

export const themeSchema = z
  .object({
    theme: z.enum(['light', 'dark'], { message: '主题只能是 light 或 dark' }),
  })
  .strict()
