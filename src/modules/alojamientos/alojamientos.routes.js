import { Router } from 'express'
import { AlojamientosController } from './alojamientos.controller.js'
import { authCookieMiddleware } from '../../core/middlewares/authCookie.js'

export const alojamientosRouter = () => {
  const router = Router()
  const alojamientosController = new AlojamientosController()

  // CONSULTAR (todos o por id)
  router.get(
    '/consultar',
    authCookieMiddleware,
    (req, res, next) => alojamientosController.consultar(req, res, next)
  )

  // CREAR ALOJAMIENTO
  router.post(
    '/crear',
    authCookieMiddleware,
    (req, res, next) => alojamientosController.crear(req, res, next)
  )

  // EDITAR ALOJAMIENTO
  router.put(
    '/editar',
    authCookieMiddleware,
    (req, res, next) => alojamientosController.editar(req, res, next)
  )

  // ELIMINAR ALOJAMIENTO
  router.delete(
    '/eliminar',
    authCookieMiddleware,
    (req, res, next) => alojamientosController.eliminar(req, res, next)
  )

  return router
}
