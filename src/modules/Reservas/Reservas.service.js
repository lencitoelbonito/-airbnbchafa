import { ReservasModel } from './Reservas.model.js'
import { ReservasError } from './Reservas.error.js'

export class ReservasService {

  static async crearReserva({ alojamiento_id, usuario_id, fecha_inicio, fecha_fin, numero_personas, notas }) {

    // Validación extra opcional: fecha_fin > fecha_inicio
    if (new Date(fecha_fin) < new Date(fecha_inicio)) {
      throw new ReservasError("La fecha de fin no puede ser menor a la fecha de inicio", 400)
    }

    try {
      const nuevaReserva = await ReservasModel.crearReserva({
        alojamiento_id,
        usuario_id,
        fecha_inicio,
        fecha_fin,
        numero_personas,
        notas
      })

      return nuevaReserva

    } catch (error) {
      throw new ReservasError("No se pudo crear la reserva", 500, error)
    }
  }

  static async obtenerReserva({ id }) {
    try {
      const reserva = await ReservasModel.obtenerReserva({ id })

      if (!reserva) {
        throw new ReservasError("La reserva no existe", 404)
      }

      return reserva

    } catch (error) {
      throw new ReservasError("Error al obtener la reserva", 500, error)
    }
  }

  static async actualizarReserva({ id, fecha_inicio, fecha_fin, numero_personas, notas }) {
    try {
      const existe = await ReservasModel.obtenerReserva({ id })

      if (!existe) {
        throw new ReservasError("La reserva no existe", 404)
      }

      if (fecha_inicio && fecha_fin) {
        if (new Date(fecha_fin) < new Date(fecha_inicio)) {
          throw new ReservasError("La fecha de fin no puede ser menor a la fecha de inicio", 400)
        }
      }

      const reservaActualizada = await ReservasModel.actualizarReserva({
        id,
        fecha_inicio,
        fecha_fin,
        numero_personas,
        notas
      })

      return reservaActualizada

    } catch (error) {
      throw new ReservasError("Error al actualizar la reserva", 500, error)
    }
  }

  static async eliminarReserva({ id }) {
    try {

      const existe = await ReservasModel.obtenerReserva({ id })
      if (!existe) {
        throw new ReservasError("La reserva no existe", 404)
      }

      await ReservasModel.eliminarReserva({ id })
      return true

    } catch (error) {
      throw new ReservasError("Error al eliminar la reserva", 500, error)
    }
  }

  static async listarReservas() {
    try {
      return await ReservasModel.listarReservas()
    } catch (error) {
      throw new ReservasError("Error al listar las reservas", 500, error)
    }
  }

}
