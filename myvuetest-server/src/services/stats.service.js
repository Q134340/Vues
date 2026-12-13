import { prisma } from '../lib/prisma.js'

const TYPE_KEYS = ['book', 'movie', 'music']
const STATUS_KEYS = ['done', 'doing', 'wish']

// 固定按 Asia/Shanghai 计算最近 6 个月
function recentMonths(count = 6) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
  })
  const parts = formatter.formatToParts(new Date())
  const year = Number(parts.find((part) => part.type === 'year')?.value)
  const month = Number(parts.find((part) => part.type === 'month')?.value)

  const months = []
  for (let offset = count - 1; offset >= 0; offset -= 1) {
    const date = new Date(Date.UTC(year, month - 1 - offset, 1))
    const y = date.getUTCFullYear()
    const m = date.getUTCMonth() + 1
    months.push({ key: `${y}-${m}`, label: `${m}月` })
  }
  return months
}

export async function summary(userId) {
<<<<<<< HEAD
  const where = { userId, deletedAt: null }

  const [
    total,
    typeGroups,
    statusGroups,
    ratingGroups,
    ratedCount,
    avg,
    sizeRows,
    monthRows,
    trashCount,
  ] = await Promise.all([
    prisma.mediaItem.count({ where }),
    prisma.mediaItem.groupBy({ by: ['type'], where, _count: { _all: true } }),
    prisma.mediaItem.groupBy({ by: ['status'], where, _count: { _all: true } }),
    prisma.mediaItem.groupBy({ by: ['rating'], where, _count: { _all: true } }),
    prisma.mediaItem.count({ where: { userId, deletedAt: null, rating: { gt: 0 } } }),
    prisma.mediaItem.aggregate({
      where: { userId, deletedAt: null, rating: { gt: 0 } },
      _avg: { rating: true },
    }),
    prisma.$queryRaw`
      SELECT COALESCE(SUM(
        CHAR_LENGTH(title)
        + CHAR_LENGTH(COALESCE(creator, ''))
        + CHAR_LENGTH(COALESCE(note, ''))
        + CHAR_LENGTH(COALESCE(cover_url, ''))
        + 96
      ), 0) AS bytes
      FROM media_item
      WHERE user_id = ${userId} AND deleted_at IS NULL
    `,
    prisma.$queryRaw`
      SELECT DATE_FORMAT(CONVERT_TZ(created_at, '+00:00', '+08:00'), '%Y-%m') AS ym,
             COUNT(*) AS total
      FROM media_item
      WHERE user_id = ${userId} AND deleted_at IS NULL
      GROUP BY ym
    `,
    prisma.mediaItem.count({ where: { userId, deletedAt: { not: null } } }),
  ])
=======
  const where = { userId }

  const [total, typeGroups, statusGroups, ratingGroups, ratedCount, avg, sizeRows, monthRows] =
    await Promise.all([
      prisma.mediaItem.count({ where }),
      prisma.mediaItem.groupBy({ by: ['type'], where, _count: { _all: true } }),
      prisma.mediaItem.groupBy({ by: ['status'], where, _count: { _all: true } }),
      prisma.mediaItem.groupBy({ by: ['rating'], where, _count: { _all: true } }),
      prisma.mediaItem.count({ where: { userId, rating: { gt: 0 } } }),
      prisma.mediaItem.aggregate({
        where: { userId, rating: { gt: 0 } },
        _avg: { rating: true },
      }),
      prisma.$queryRaw`
        SELECT COALESCE(SUM(
          CHAR_LENGTH(title)
          + CHAR_LENGTH(COALESCE(creator, ''))
          + CHAR_LENGTH(COALESCE(note, ''))
          + CHAR_LENGTH(COALESCE(cover_url, ''))
          + 96
        ), 0) AS bytes
        FROM media_item
        WHERE user_id = ${userId}
      `,
      prisma.$queryRaw`
        SELECT DATE_FORMAT(CONVERT_TZ(created_at, '+00:00', '+08:00'), '%Y-%m') AS ym,
               COUNT(*) AS total
        FROM media_item
        WHERE user_id = ${userId}
        GROUP BY ym
      `,
    ])
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c

  const typeCounts = Object.fromEntries(
    typeGroups.map((row) => [row.type.toLowerCase(), row._count._all]),
  )
  const statusCounts = Object.fromEntries(
    statusGroups.map((row) => [row.status.toLowerCase(), row._count._all]),
  )
  const ratingCounts = Object.fromEntries(ratingGroups.map((row) => [row.rating, row._count._all]))
  // MySQL 的 %m 会补零（2026-07），接口统一返回不补零的 key（2026-7）
  const monthlyCounts = Object.fromEntries(
    monthRows.map((row) => {
      const [year, month] = String(row.ym).split('-')
      return [`${Number(year)}-${Number(month)}`, Number(row.total)]
    }),
  )

  const months = recentMonths(6)

  return {
    total,
    done: statusCounts.done || 0,
    doing: statusCounts.doing || 0,
    wish: statusCounts.wish || 0,
    avgRating: avg._avg.rating ? Number(avg._avg.rating.toFixed(1)) : 0,
    ratedCount,
    dataSizeBytes: Number(sizeRows[0]?.bytes || 0),
<<<<<<< HEAD
    trashCount,
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    typeStats: TYPE_KEYS.map((key) => ({ key, count: typeCounts[key] || 0 })),
    statusStats: STATUS_KEYS.map((key) => ({ key, count: statusCounts[key] || 0 })),
    ratingStats: [5, 4, 3, 2, 1].map((score) => ({ score, count: ratingCounts[score] || 0 })),
    monthlyStats: months.map((month) => ({
      ...month,
      count: monthlyCounts[month.key] || 0,
    })),
  }
}
