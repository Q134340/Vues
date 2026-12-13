// 标签输入统一用逗号、顿号或分号分隔
export function parseTags(value) {
  return [
    ...new Set(
      String(value || '')
        .split(/[,，、;；]/)
        .map((tag) => tag.trim())
        .filter(Boolean),
    ),
  ].slice(0, 20)
}

export function formatTags(tags = []) {
  return tags.join('、')
}
