import { Router } from 'express'
import { ReservasController } from './Reservas.controller.js'
import { 
  validateReservaCreate, 
  validateReservaConsulta, 
  
  errorFlattenError 
} from './Reservas.schema.js'

export const reservasRouter = Router()
const reservasController = new ReservasController()

// Crear reserva
reservasRouter.post('/crear', async (req, res, next) => {
  const result = validateReservaCreate(req.body)
  if (!result.success) {
    return res.status(400).json({
      message: 'Error en los datos enviados',
      error: errorFlattenError(result.error)
    })
  }

  reservasController.crear(req, res, next)
})

// Consultar reserva por ID
reservasRouter.get('/consultar', async (req, res, next) => {
  const result = validateReservaConsulta(req.body)
  if (!result.success) {
    return res.status(400).json({
      message: 'Error en los datos enviados',
      error: errorFlattenError(result.error)
    })
  }

  reservasController.consultar(req, res, next)
})

// Actualizar reserva
reservasRouter.put('/actualizar', async (req, res, next) => {
  const result = validateReservaUpdate(req.body)
  if (!result.success) {
    return res.status(400).json({
      message: 'Error en los datos enviados',
      error: errorFlattenError(result.error)
    })
  }

  reservasController.actualizar(req, res, next)
})

// Eliminar reserva por ID
reservasRouter.delete('/eliminar', async (req, res, next) => {
  const result = validateReservaConsulta(req.body)
  if (!result.success) {
    return res.status(400).json({
      message: 'Error en los datos enviados',
      error: errorFlattenError(result.error)
    })
  }

  reservasController.eliminar(req, res, next)
})

