import * as statsService from '../services/stats.service.js'

export async function summary(req, res) {
  const data = await statsService.summary(req.userId)
  res.json(data)
}
