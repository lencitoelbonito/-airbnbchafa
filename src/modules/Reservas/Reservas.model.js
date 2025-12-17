import crypto from 'node:crypto'
import { getConnection } from '../../config/database.js'
import { QueryError } from '../../core/errors/connection.error.js'
import { uuidToBuffer, bufferToUuid } from "../../core/utils/uuid.js";

export class ReservasModel {

  // -----------------------------
  // Crear reserva
  // -----------------------------
  static async crearReserva({ alojamiento_id, usuario_id, fecha_inicio, fecha_fin, numero_personas, notas }) {
    const uuid = crypto.randomUUID()
    const conn = await getConnection()

    try {
      const [result] = await conn.query(
        `INSERT INTO Reservas 
          (id, alojamiento_id, usuario_id, fecha_inicio, fecha_fin, numero_personas, notas) 
         VALUES (?, ?, ?, ?, ?, ?, ?);`,
        [
          uuidToBuffer(uuid),
          uuidToBuffer(alojamiento_id),
          uuidToBuffer(usuario_id),
          fecha_inicio,
          fecha_fin,
          numero_personas,
          notas ?? null
        ]
      )

      if (result.affectedRows === 0) {
        throw new QueryError("No se pudo crear la reserva", 502)
      }

      return uuid

    } catch (error) {
      throw new QueryError("Error al crear la reserva", 502, error)
    }
  }

  // -----------------------------
  // Obtener una reserva por ID
  // -----------------------------
  static async obtenerReserva({ id }) {
    const conn = await getConnection()

    try {
      const [rows] = await conn.query(
        `SELECT 
            bufferToUuid(id) AS id,
            bufferToUuid(alojamiento_id) AS alojamiento_id,
            bufferToUuid(usuario_id) AS usuario_id,
            fecha_inicio,
            fecha_fin,
            numero_personas,
            notas
         FROM reservas
         WHERE id = ?`,
        [uuidToBuffer(id)]
      )

      if (rows.length === 0) return null
      return rows[0]

    } catch (error) {
      throw new QueryError("Error al obtener la reserva", 502, error)
    }
  }

  // -----------------------------
  // Actualizar reserva
  // -----------------------------
  static async actualizarReserva({ id, fecha_inicio, fecha_fin, numero_personas, notas }) {
    const conn = await getConnection()

    try {
      const [result] = await conn.query(
        `UPDATE Reservas
         SET 
            fecha_inicio = COALESCE(?, fecha_inicio),
            fecha_fin = COALESCE(?, fecha_fin),
            numero_personas = COALESCE(?, numero_personas),
            notas = COALESCE(?, notas)
         WHERE id = ?;`,
        [
          fecha_inicio ?? null,
          fecha_fin ?? null,
          numero_personas ?? null,
          notas ?? null,
          uuidToBuffer(id)
        ]
      )

      if (result.affectedRows === 0) {
        throw new QueryError("No se pudo actualizar la reserva", 502)
      }

      return await this.obtenerReserva({ id })

    } catch (error) {
      throw new QueryError("Error al actualizar la reserva", 502, error)
    }
  }

  // -----------------------------
  // Eliminar reserva
  // -----------------------------
  static async eliminarReserva({ id }) {
    const conn = await getConnection()

    try {
      const [result] = await conn.query(
        `DELETE FROM Reservas WHERE id = ?;`,
        [uuidToBuffer(id)]
      )

      if (result.affectedRows === 0) {
        throw new QueryError("No se pudo eliminar la reserva", 502)
      }

      return true

    } catch (error) {
      throw new QueryError("Error al eliminar la reserva", 502, error)
    }
  }

  // -----------------------------
  // Listar reservas
  // -----------------------------
  static async listarReservas() {
    const conn = await getConnection()

    try {
      const [rows] = await conn.query(
        `SELECT 
            bufferToUuid(id) AS id,
            bufferToUuid(alojamiento_id) AS alojamiento_id,
            bufferToUuid(usuario_id) AS usuario_id,
            fecha_inicio,
            fecha_fin,
            numero_personas,
            notas
         FROM reservas
         ORDER BY fecha_inicio DESC;`
      )

      return rows

    } catch (error) {
      throw new QueryError("Error al listar las reservas", 502, error)
    }
  }

}
