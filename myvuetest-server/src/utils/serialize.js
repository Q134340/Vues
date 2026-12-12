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
