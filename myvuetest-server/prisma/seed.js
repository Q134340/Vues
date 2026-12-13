import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'
import { demoAccount, seedItems } from './seed-data.js'

const prisma = new PrismaClient()

async function main() {
  const passwordHash = await bcrypt.hash(demoAccount.password, 10)

  const user = await prisma.user.upsert({
    where: { username: demoAccount.username },
    update: { nickname: demoAccount.nickname },
    create: {
      username: demoAccount.username,
      passwordHash,
      nickname: demoAccount.nickname,
      theme: 'light',
    },
  })

  // 幂等：每次执行都让演示账号回到 10 条示例数据
  await prisma.mediaItem.deleteMany({ where: { userId: user.id } })

  for (const item of seedItems) {
<<<<<<< HEAD
    const {
      tags,
      year,
      type,
      status,
      createdAt,
      updatedAt,
      id,
      startedAt,
      finishedAt,
      ...rest
    } = item
=======
    const { tags, year, type, status, createdAt, updatedAt, id, ...rest } = item
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c

    await prisma.mediaItem.create({
      data: {
        ...rest,
        id,
        userId: user.id,
        type,
        status,
        releaseYear: year,
<<<<<<< HEAD
        startedAt: startedAt ? new Date(startedAt) : null,
        finishedAt: finishedAt ? new Date(finishedAt) : null,
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
        createdAt: new Date(createdAt),
        updatedAt: new Date(updatedAt),
        tags: {
          create: tags.map((name) => ({
            tag: {
              connectOrCreate: {
                where: { userId_name: { userId: user.id, name } },
                create: { userId: user.id, name },
              },
            },
          })),
        },
      },
    })
  }

  console.log(`种子数据完成：${demoAccount.username} / ${demoAccount.password}，共 ${seedItems.length} 条收藏`)
}

main()
  .catch((error) => {
    console.error('种子数据写入失败', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
