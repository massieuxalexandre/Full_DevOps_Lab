/**
 * GET /boom → triggers an error to exercise the global error handler.
 */
import { Router } from 'express'

const router = Router()

/**
 * Creates a standardized 500 Error for testing the global error handler.
 */
export function createBoomError (message = 'Boom!') {
  const err = new Error(message)
  err.status = 500
  return err
}

router.get('/boom', (_req, _res, next) => {
  next(createBoomError())
})

export default router
