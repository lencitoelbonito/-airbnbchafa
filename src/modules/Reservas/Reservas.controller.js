import { ReservasService } from './reservas.service.js'

export class ReservasController {

  static async crear(req, res, next) {
    try {
      const resultado = await ReservasService.crear(req.body)

      return res.status(201).json({
        status: 'success',
        message: 'Reserva creada',
        data: resultado
      })

    } catch (error) {
      next(error)
    }
  }

  static async consultar(req, res, next) {
    try {
      const resultado = await ReservasService.consultar(req.body)

      return res.status(200).json({
        status: 'success',
        data: resultado
      })

    } catch (error) {
      next(error)
    }
  }

}