import { ApiError } from '../lib/ApiError.js'
import { prisma } from '../lib/prisma.js'
import { seedItems } from '../../prisma/seed-data.js'
import { serializeItem } from '../utils/serialize.js'

const itemInclude = {
  tags: {
    include: { tag: true },
  },
}

function uniqueTags(tags = []) {
  return [...new Set(tags.map((tag) => tag.trim()).filter(Boolean))].slice(0, 20)
}

function tagNestedCreate(tags, userId) {
  return uniqueTags(tags).map((name) => ({
    tag: {
      connectOrCreate: {
        where: { userId_name: { userId, name } },
        create: { userId, name },
      },
    },
  }))
}

async function attachTags(client, mediaItemId, tags, userId) {
  const names = uniqueTags(tags)
  await client.mediaItemTag.deleteMany({ where: { mediaItemId } })

  if (!names.length) return

  const created = []
  for (const name of names) {
    created.push(
      await client.tag.upsert({
        where: { userId_name: { userId, name } },
        update: {},
        create: { userId, name },
      }),
    )
  }

  await client.mediaItemTag.createMany({
    data: created.map((tag) => ({ mediaItemId, tagId: tag.id })),
    skipDuplicates: true,
  })
}

function toCreateData(userId, data) {
<<<<<<< HEAD
  const status = data.status.toUpperCase()
  const now = new Date()

  const startedAt =
    data.startedAt !== undefined
      ? data.startedAt
        ? new Date(data.startedAt)
        : null
      : status === 'DOING' || status === 'DONE'
        ? now
        : null

  const finishedAt =
    data.finishedAt !== undefined
      ? data.finishedAt
        ? new Date(data.finishedAt)
        : null
      : status === 'DONE'
        ? now
        : null

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  return {
    userId,
    title: data.title,
    type: data.type.toUpperCase(),
    creator: data.creator || null,
    releaseYear: data.year ?? null,
<<<<<<< HEAD
    status,
    rating: data.rating,
    note: data.note || null,
    coverUrl: data.coverUrl ?? null,
    startedAt,
    finishedAt,
=======
    status: data.status.toUpperCase(),
    rating: data.rating,
    note: data.note || null,
    coverUrl: data.coverUrl ?? null,
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  }
}

export async function listItems(userId, query) {
<<<<<<< HEAD
  const where = { userId, deletedAt: null }
=======
  const where = { userId }
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c

  if (query.type) where.type = query.type.toUpperCase()
  if (query.status) where.status = query.status.toUpperCase()
  if (query.keyword) {
    where.OR = [
      { title: { contains: query.keyword } },
      { creator: { contains: query.keyword } },
      { note: { contains: query.keyword } },
      { tags: { some: { tag: { name: { contains: query.keyword } } } } },
    ]
  }

  const orderBy =
    query.sort === 'rating'
      ? [{ rating: 'desc' }, { createdAt: 'desc' }]
      : query.sort === 'title'
        ? [{ title: 'asc' }]
        : [{ createdAt: 'desc' }, { id: 'desc' }]

  const [total, items] = await prisma.$transaction([
    prisma.mediaItem.count({ where }),
    prisma.mediaItem.findMany({
      where,
      include: itemInclude,
      orderBy,
      skip: (query.page - 1) * query.size,
      take: query.size,
    }),
  ])

  return {
    items: items.map(serializeItem),
    pagination: {
      page: query.page,
      size: query.size,
      total,
      totalPages: Math.ceil(total / query.size),
    },
  }
}

export async function getItem(userId, id) {
  const item = await prisma.mediaItem.findFirst({
<<<<<<< HEAD
    where: { id, userId, deletedAt: null },
=======
    where: { id, userId },
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    include: itemInclude,
  })

  if (!item) throw ApiError.notFound('找不到这条收藏')
  return serializeItem(item)
}

export async function createItem(userId, data) {
  const { tags = [], ...rest } = data

  const item = await prisma.mediaItem.create({
    data: {
      ...toCreateData(userId, rest),
      tags: { create: tagNestedCreate(tags, userId) },
    },
    include: itemInclude,
  })

  return serializeItem(item)
}

export async function updateItem(userId, id, patch) {
<<<<<<< HEAD
  const existing = await prisma.mediaItem.findFirst({
    where: { id, userId, deletedAt: null },
  })
=======
  const existing = await prisma.mediaItem.findFirst({ where: { id, userId } })
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  if (!existing) throw ApiError.notFound('找不到这条收藏')

  const data = {}
  let typeChanged = false

  if (patch.title !== undefined) data.title = patch.title
  if (patch.type !== undefined) {
    data.type = patch.type.toUpperCase()
    // 类型变了，原来的静态封面（如“图书”字样）不再匹配，回退到动态封面
    typeChanged = data.type !== existing.type
  }
  if (patch.creator !== undefined) data.creator = patch.creator || null
  if (patch.year !== undefined) data.releaseYear = patch.year ?? null
  if (patch.status !== undefined) data.status = patch.status.toUpperCase()
  if (patch.rating !== undefined) data.rating = patch.rating
  if (patch.note !== undefined) data.note = patch.note || null
  if (patch.coverUrl !== undefined) data.coverUrl = patch.coverUrl || null
  if (typeChanged) data.coverUrl = null

<<<<<<< HEAD
  if (patch.status !== undefined) {
    const now = new Date()
    if (data.status === 'DOING') {
      data.startedAt = existing.startedAt ?? now
      data.finishedAt = null
    } else if (data.status === 'DONE') {
      data.startedAt = existing.startedAt ?? now
      data.finishedAt = existing.finishedAt ?? now
    } else if (data.status === 'WISH') {
      data.startedAt = null
      data.finishedAt = null
    }
  }

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  await prisma.$transaction(async (tx) => {
    await tx.mediaItem.update({ where: { id }, data })
    if (patch.tags !== undefined) {
      await attachTags(tx, id, patch.tags, userId)
    }
  })

  return getItem(userId, id)
}

export async function removeItem(userId, id) {
<<<<<<< HEAD
  const result = await prisma.mediaItem.updateMany({
    where: { id, userId, deletedAt: null },
    data: { deletedAt: new Date() },
  })
  if (result.count === 0) throw ApiError.notFound('找不到这条收藏')
}

export async function listTrash(userId) {
  const items = await prisma.mediaItem.findMany({
    where: { userId, deletedAt: { not: null } },
    include: itemInclude,
    orderBy: [{ deletedAt: 'desc' }, { id: 'desc' }],
  })

  return items.map(serializeItem)
}

export async function restoreItem(userId, id) {
  const result = await prisma.mediaItem.updateMany({
    where: { id, userId, deletedAt: { not: null } },
    data: { deletedAt: null },
  })
  if (result.count === 0) throw ApiError.notFound('回收站里没有这条收藏')
  return getItem(userId, id)
}

export async function deleteItemPermanently(userId, id) {
  const result = await prisma.mediaItem.deleteMany({
    where: { id, userId, deletedAt: { not: null } },
  })
  if (result.count === 0) throw ApiError.notFound('回收站里没有这条收藏')
}

export async function emptyTrash(userId) {
  const result = await prisma.mediaItem.deleteMany({
    where: { userId, deletedAt: { not: null } },
  })
  return result.count
}

=======
  const result = await prisma.mediaItem.deleteMany({ where: { id, userId } })
  if (result.count === 0) throw ApiError.notFound('找不到这条收藏')
}

>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
export async function clearItems(userId) {
  const result = await prisma.mediaItem.deleteMany({ where: { userId } })
  return result.count
}

export async function randomItem(userId) {
  const rows = await prisma.$queryRaw`
    SELECT id FROM media_item
<<<<<<< HEAD
    WHERE user_id = ${userId} AND deleted_at IS NULL
=======
    WHERE user_id = ${userId}
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    ORDER BY RAND()
    LIMIT 1
  `

  if (!rows.length) throw ApiError.notFound('收藏库还是空的')
  return getItem(userId, rows[0].id)
}

export async function exportItems(userId) {
  const items = await prisma.mediaItem.findMany({
<<<<<<< HEAD
    where: { userId, deletedAt: null },
=======
    where: { userId },
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    include: itemInclude,
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
  })

  return items.map(serializeItem)
}

export async function importItems(userId, list) {
  await prisma.$transaction(
    async (tx) => {
<<<<<<< HEAD
      await tx.mediaItem.deleteMany({ where: { userId, deletedAt: null } })
=======
      await tx.mediaItem.deleteMany({ where: { userId } })
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c

      for (const raw of list) {
        const { tags = [], ...rest } = raw
        // 导入不沿用外部 id，避免和别的账号撞主键
        await tx.mediaItem.create({
          data: {
            ...toCreateData(userId, rest),
            tags: { create: tagNestedCreate(tags, userId) },
          },
        })
      }
    },
    { timeout: 30000 },
  )

  return list.length
}

export async function resetItems(userId) {
  await prisma.$transaction(
    async (tx) => {
      await tx.mediaItem.deleteMany({ where: { userId } })

      for (const item of seedItems) {
        await tx.mediaItem.create({
          data: {
            userId,
            title: item.title,
            type: item.type,
            creator: item.creator,
            releaseYear: item.year,
            status: item.status,
            rating: item.rating,
            note: item.note,
            coverUrl: item.coverUrl,
<<<<<<< HEAD
            startedAt: item.startedAt ? new Date(item.startedAt) : null,
            finishedAt: item.finishedAt ? new Date(item.finishedAt) : null,
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
            createdAt: new Date(item.createdAt),
            updatedAt: new Date(item.updatedAt),
            tags: { create: tagNestedCreate(item.tags, userId) },
          },
        })
      }
    },
    { timeout: 30000 },
  )

  return seedItems.length
}
