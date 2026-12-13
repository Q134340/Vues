// 示例数据：与 myvuetest/src/data/items.js 保持一致
// id 固定，保证 /shelf/santi 这类旧链接依然有效
export const demoAccount = {
  username: 'demo',
  password: 'demo123456',
  nickname: '演示用户',
}

export const seedItems = [
  {
    id: 'santi',
    title: '三体',
    type: 'book',
    creator: '刘慈欣',
    year: 2008,
    status: 'done',
    rating: 5,
    note: '“弱小和无知不是生存的障碍，傲慢才是。”读完抬头看夜空，感觉都不一样了。',
    tags: ['科幻', '中国科幻'],
    createdAt: '2026-07-12T12:00:00.000Z',
    updatedAt: '2026-07-20T12:00:00.000Z',
<<<<<<< HEAD
    startedAt: '2026-07-12T12:00:00.000Z',
    finishedAt: '2026-07-20T12:00:00.000Z',
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  },
  {
    id: 'huozhe',
    title: '活着',
    type: 'book',
    creator: '余华',
    year: 1993,
    status: 'done',
    rating: 5,
    note: '平静的叙述里藏着巨大的力量。福贵的一生，是忍耐也是活着本身。',
    tags: ['文学', '经典'],
    createdAt: '2026-08-03T12:00:00.000Z',
    updatedAt: '2026-08-08T12:00:00.000Z',
<<<<<<< HEAD
    startedAt: '2026-08-03T12:00:00.000Z',
    finishedAt: '2026-08-08T12:00:00.000Z',
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  },
  {
    id: 'bainiangudu',
    title: '百年孤独',
    type: 'book',
    creator: '加西亚·马尔克斯',
    year: 1967,
    status: 'doing',
    rating: 4,
    note: '人名有点多，做了个家族谱系表才读得下去。魔幻现实主义确实上头。',
    tags: ['文学', '拉美'],
    createdAt: '2026-09-18T12:00:00.000Z',
    updatedAt: '2026-10-02T12:00:00.000Z',
<<<<<<< HEAD
    startedAt: '2026-09-18T12:00:00.000Z',
    finishedAt: null,
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  },
  {
    id: 'interstellar',
    title: '星际穿越',
    type: 'movie',
    creator: '克里斯托弗·诺兰',
    year: 2014,
    status: 'done',
    rating: 5,
    note: '五刷。每次看到书架后面的空间，还是会起鸡皮疙瘩。配乐一响就绷不住。',
    tags: ['科幻', '电影'],
    createdAt: '2026-06-21T12:00:00.000Z',
    updatedAt: '2026-06-22T12:00:00.000Z',
<<<<<<< HEAD
    startedAt: '2026-06-21T12:00:00.000Z',
    finishedAt: '2026-06-21T12:00:00.000Z',
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  },
  {
    id: 'farewell-concubine',
    title: '霸王别姬',
    type: 'movie',
    creator: '陈凯歌',
    year: 1993,
    status: 'done',
    rating: 5,
    note: '不疯魔不成活。程蝶衣的一生，比戏还像戏。',
    tags: ['国产', '经典'],
    createdAt: '2025-12-30T12:00:00.000Z',
    updatedAt: '2026-01-03T12:00:00.000Z',
<<<<<<< HEAD
    startedAt: '2025-12-30T12:00:00.000Z',
    finishedAt: '2025-12-30T12:00:00.000Z',
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  },
  {
    id: 'spirited-away',
    title: '千与千寻',
    type: 'movie',
    creator: '宫崎骏',
    year: 2001,
    status: 'wish',
    rating: 0,
    note: '一直听说很治愈，准备找个周末补上。',
    tags: ['动画', '吉卜力'],
    createdAt: '2026-10-05T12:00:00.000Z',
    updatedAt: '2026-10-05T12:00:00.000Z',
  },
  {
    id: 'the-matrix',
    title: '黑客帝国',
    type: 'movie',
    creator: '沃卓斯基姐妹',
    year: 1999,
    status: 'doing',
    rating: 4,
    note: '红药丸还是蓝药丸？看到一半已经开始怀疑现实了。',
    tags: ['科幻', '赛博朋克'],
    createdAt: '2026-11-11T12:00:00.000Z',
    updatedAt: '2026-11-13T12:00:00.000Z',
<<<<<<< HEAD
    startedAt: '2026-11-11T12:00:00.000Z',
    finishedAt: null,
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  },
  {
    id: 'fantasy',
    title: '范特西',
    type: 'music',
    creator: '周杰伦',
    year: 2001,
    status: 'done',
    rating: 5,
    note: '童年背景音乐。现在再听《双截棍》还是能跟着哼完。',
    tags: ['华语', '流行'],
    createdAt: '2026-05-20T12:00:00.000Z',
    updatedAt: '2026-05-20T12:00:00.000Z',
<<<<<<< HEAD
    startedAt: '2026-05-20T12:00:00.000Z',
    finishedAt: '2026-05-20T12:00:00.000Z',
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  },
  {
    id: 'ordinary-road',
    title: '平凡之路',
    type: 'music',
    creator: '朴树',
    year: 2014,
    status: 'wish',
    rating: 0,
    note: '朋友推荐的单曲循环曲目，先收进想看列表。',
    tags: ['民谣', '华语'],
    createdAt: '2026-12-01T12:00:00.000Z',
    updatedAt: '2026-12-01T12:00:00.000Z',
  },
  {
    id: 'legend-of-1900',
    title: '海上钢琴师',
    type: 'movie',
    creator: '朱塞佩·托纳多雷',
    year: 1998,
    status: 'done',
    rating: 4,
    note: '钢琴上的对决那段太浪漫了。陆地是一艘太大的船。',
    tags: ['经典', '音乐'],
    createdAt: '2026-08-25T12:00:00.000Z',
    updatedAt: '2026-08-26T12:00:00.000Z',
<<<<<<< HEAD
    startedAt: '2026-08-25T12:00:00.000Z',
    finishedAt: '2026-08-25T12:00:00.000Z',
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  },
].map((item) => ({
  ...item,
  type: item.type.toUpperCase(),
  status: item.status.toUpperCase(),
  coverUrl: `/covers/${item.id}.svg`,
}))
