import {
  validateAlojamientoCrear,
  validateAlojamientoConsultar,
  validateAlojamientoEditar,
  errorFlattenError
} from './alojamientos.schema.js'

import { AlojamientosService } from './alojamientos.service.js'

export class AlojamientosController {

  // CONSULTAR (todos o por id)
  consultar = async (req, res, next) => {
    try {
      const { id } = req.query
      let resultado

      if (id) {
        const result = validateAlojamientoConsultar({ id })
        if (!result.success) {
          return res.status(400).json({
            status: 'error_bad_request',
            error: errorFlattenError(result.error)
          })
        }

        resultado = await AlojamientosService.consultarPorId(id)
      } else {
        resultado = await AlojamientosService.consultarTodos()
      }

      return res.status(200).json({
        status: 'success',
        data: resultado
      })

    } catch (error) {
      next(error)
    }
  }

  // CREAR
  crear = async (req, res, next) => {
    const result = validateAlojamientoCrear(req.body)

    if (!result.success) {
      return res.status(400).json({
        status: 'error_bad_request',
        error: errorFlattenError(result.error)
      })
    }

    try {
      const { nombre, direccion, precio, disponible } = req.body

      const alojamientoId = await AlojamientosService.crear({
        nombre,
        direccion,
        precio,
        disponible
      })

      return res.status(201).json({
        status: 'success',
        id: alojamientoId
      })

    } catch (error) {
      next(error)
    }
  }

  // ELIMINAR
  eliminar = async (req, res, next) => {
    try {
      const result = validateAlojamientoConsultar(req.body)

      if (!result.success) {
        return res.status(400).json({
          status: 'error_bad_request',
          error: errorFlattenError(result.error)
        })
      }

      const { id } = req.body
      await AlojamientosService.eliminar(id)

      return res.status(200).json({
        status: 'success',
        message: 'Alojamiento eliminado'
      })

    } catch (error) {
      next(error)
    }
  }

  // EDITAR
  editar = async (req, res, next) => {
    try {
      const result = validateAlojamientoEditar(req.body)

      if (!result.success) {
        return res.status(400).json({
          status: 'error_bad_request',
          error: errorFlattenError(result.error)
        })
      }

      const { id, nombre, direccion, precio, activo } = req.body

      await AlojamientosService.editar({
        id,
        nombre,
        direccion,
        precio,
        activo
      })

      return res.status(200).json({
        status: 'success',
        message: 'Alojamiento actualizado correctamente'
      })

    } catch (error) {
      next(error)
    }
  }
}
