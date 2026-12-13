import * as itemsService from '../services/items.service.js'

export async function list(req, res) {
  const data = await itemsService.listItems(req.userId, req.validated.query)
  res.json(data)
}

export async function detail(req, res) {
  const item = await itemsService.getItem(req.userId, req.params.id)
  res.json(item)
}

export async function create(req, res) {
  const item = await itemsService.createItem(req.userId, req.validated.body)
  res.status(201).json(item)
}

export async function update(req, res) {
  const item = await itemsService.updateItem(req.userId, req.params.id, req.validated.body)
  res.json(item)
}

export async function remove(req, res) {
  await itemsService.removeItem(req.userId, req.params.id)
  res.status(204).end()
}

<<<<<<< HEAD
export async function trash(req, res) {
  const items = await itemsService.listTrash(req.userId)
  res.json({ items })
}

export async function restore(req, res) {
  const item = await itemsService.restoreItem(req.userId, req.params.id)
  res.json(item)
}

export async function removePermanently(req, res) {
  await itemsService.deleteItemPermanently(req.userId, req.params.id)
  res.status(204).end()
}

export async function emptyTrash(req, res) {
  const deleted = await itemsService.emptyTrash(req.userId)
  res.json({ deleted })
}

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
export async function random(req, res) {
  const item = await itemsService.randomItem(req.userId)
  res.json(item)
}

export async function exportAll(req, res) {
  const items = await itemsService.exportItems(req.userId)
  res.json(items)
}

export async function importAll(req, res) {
  const imported = await itemsService.importItems(req.userId, req.validated.body)
  res.json({ imported })
}

export async function reset(req, res) {
  const imported = await itemsService.resetItems(req.userId)
  res.json({ imported })
}

export async function clear(req, res) {
  const deleted = await itemsService.clearItems(req.userId)
  res.json({ deleted })
}
