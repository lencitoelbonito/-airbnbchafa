import { getConnection } from '../../config/database.js'
import { QueryError } from '../../core/errors/connection.error.js'
import { uuidToBuffer, bufferToUuid } from '../../core/utils/uuid.js'

export class ResenasModel {

  // CREAR RESEÑA
  static async crear({ usuario_id, alojamiento_id, calificacion, comentario }) {
    const conn = await getConnection()

    try {
      const [result] = await conn.query(
        `INSERT INTO resenas (usuario_id, alojamiento_id, calificacion, comentario)
         VALUES (?, ?, ?, ?)`,
        [
          uuidToBuffer(usuario_id),
          uuidToBuffer(alojamiento_id),
          calificacion,
          comentario
        ]
      )

      if (result.affectedRows === 0) {
        throw new QueryError('No se pudo crear la reseña', 502)
      }

      return {
        message: 'Reseña creada correctamente'
      }

    } catch (error) {
      throw new QueryError('Error al crear reseña', 502, error)
    }
  }

  // CONSULTAR RESEÑAS POR ALOJAMIENTO
  static async consultarPorAlojamiento({ alojamiento_id }) {
    const conn = await getConnection()

    try {
      const [rows] = await conn.query(
        `SELECT 
           usuario_id,
           alojamiento_id,
           calificacion,
           comentario,
           created_at
         FROM resenas
         WHERE alojamiento_id = ?`,
        [uuidToBuffer(alojamiento_id)]
      )

      return rows.map(r => ({
        ...r,
        usuario_id: bufferToUuid(r.usuario_id),
        alojamiento_id: bufferToUuid(r.alojamiento_id)
      }))

    } catch (error) {
      throw new QueryError(
        'Error al consultar reseñas por alojamiento',
        502,
        error
      )
    }
  }

}
