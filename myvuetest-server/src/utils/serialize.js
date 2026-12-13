export function serializeItem(item) {
  return {
    id: item.id,
    title: item.title,
    type: item.type.toLowerCase(),
    creator: item.creator || '',
    year: item.releaseYear ?? null,
    status: item.status.toLowerCase(),
    rating: item.rating,
    note: item.note || '',
    tags: (item.tags || []).map((entry) => entry.tag.name),
    coverUrl: item.coverUrl || '',
<<<<<<< HEAD
    startedAt: item.startedAt ? item.startedAt.toISOString() : null,
    finishedAt: item.finishedAt ? item.finishedAt.toISOString() : null,
    deletedAt: item.deletedAt ? item.deletedAt.toISOString() : null,
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
  }
}

export function serializeUser(user) {
  return {
    id: user.id,
    username: user.username,
    nickname: user.nickname || user.username,
  }
}
