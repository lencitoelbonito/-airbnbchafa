import { ResenasService } from './Resenas.service.js'

export class ResenasController {

  crear = async (req, res, next) => {
    try {
      // ⚠️ CAMBIO CLAVE AQUÍ
      if (!req.usuario) {
        return res.status(401).json({
          status: 'error',
          message: 'Usuario no autenticado'
        })
      }

      const userId = req.usuario.id

      const resultado = await ResenasService.crear({
        usuario_id: userId,
        ...req.body
      })

      return res.status(201).json({
        status: 'success',
        message: 'Reseña creada',
        data: resultado
      })

    } catch (error) {
      next(error)
    }
  }

  consultar = async (req, res, next) => {
    try {
      const resultado = await ResenasService.consultarPorAlojamiento(req.body)

      return res.status(200).json({
        status: 'success',
        data: resultado
      })

    } catch (error) {
      next(error)
    }
  }
}
