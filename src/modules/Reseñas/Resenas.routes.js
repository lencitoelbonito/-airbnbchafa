import { Router } from 'express'
import { ResenasController } from './Resenas.controller.js'
import {
  validateResenaCrear,
  validateResenaConsultar,
  errorFlattenError
} from './Resenas.schema.js'

// ⚠️ COMENTA auth mientras avanzas (opcional)
// import { authCookieMiddleware } from '../../core/middlewares/auth.middleware.js'

export const ResenasRouter = Router()
const resenasController = new ResenasController()

// Crear reseña
ResenasRouter.post('/crear', /* authCookieMiddleware, */ (req, res, next) => {
  const result = validateResenaCrear(req.body)

  if (!result.success) {
    return res.status(400).json({
      status: 'error_bad_request',
      error: errorFlattenError(result.error)
    })
  }

  return resenasController.crear(req, res, next)
})

// Consultar reseña
ResenasRouter.get('/consultar', (req, res, next) => {
  const result = validateResenaConsultar(req.body)

  if (!result.success) {
    return res.status(400).json({
      status: 'error_bad_request',
      error: errorFlattenError(result.error)
    })
  }

  return resenasController.consultar(req, res, next)
})
