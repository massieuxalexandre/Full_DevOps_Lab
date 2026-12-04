/**
 * GET /info → merges two small helpers for easy unit testing.
 * Returns: { name, version, node, uptime }
 */
import { Router } from 'express'
import { getPackageInfo, getRuntimeInfo } from '../../utils/appInfo.js'

const router = Router()

/**
 * Builds the /info JSON payload by merging package and runtime metadata.
 */
export function buildInfoPayload () {
  return { ...getPackageInfo(), ...getRuntimeInfo() }
}

router.get('/info', (_req, res) => {
  res.status(200).json(buildInfoPayload())
})

export default router
