import crypto from 'node:crypto'
import { getConnection } from '../../config/database.js'
import { QueryError } from '../../core/errors/connection.error.js'
import { uuidToBuffer, bufferToUuid } from '../../core/utils/uuid.js'

export class AlojamientosModel {

  // Obtener alojamiento por ID
  static async obtenerAlojamientoPorId({ id }) {
    const conn = await getConnection()

    try {
      const [rows] = await conn.query(
        'SELECT id, titulo, descripcion, precio FROM alojamientos WHERE id = ?',
        [uuidToBuffer(id)]
      )

      if (rows.length === 0) return null

      const alojamiento = rows[0]
      alojamiento.id = bufferToUuid(alojamiento.id)

      return alojamiento

    } catch (error) {
      throw new QueryError('Error al buscar un alojamiento por id', 502, error)
    }
  }

  // Obtener todos
  static async obtenerTodos() {
    const conn = await getConnection()

    try {
      const [rows] = await conn.query(
        'SELECT id, titulo, descripcion, precio FROM alojamientos ORDER BY titulo'
      )

      return rows.map(a => ({
        ...a,
        id: bufferToUuid(a.id)
      }))

    } catch (error) {
      throw new QueryError('Error al consultar alojamientos', 502, error)
    }
  }

  // Verificar existencia por título
  static async existeAlojamiento({ titulo }) {
    const conn = await getConnection()

    try {
      const [rows] = await conn.query(
        'SELECT EXISTS(SELECT 1 FROM alojamientos WHERE titulo = ?) AS existe',
        [titulo]
      )

      return rows[0].existe === 1

    } catch (error) {
      throw new QueryError('Error al consultar si existe el alojamiento', 502, error)
    }
  }

  // Crear alojamiento
  static async crearAlojamiento({ nombre, direccion, precio, disponible }) {
    const conn = await getConnection()
    const uuid = crypto.randomUUID()

    try {
      const [result] = await conn.query(
        `INSERT INTO alojamientos (id, titulo, direccion, precio, activo)
         VALUES (?, ?, ?, ?, ?)`,
        [uuidToBuffer(uuid), nombre, direccion, precio, disponible]
      )

      if (result.affectedRows === 0) {
        throw new QueryError('No se pudo crear el alojamiento', 502)
      }

      return uuid

    } catch (error) {
      throw new QueryError('Error al crear un alojamiento', 502, error)
    }
  }

  // Eliminar alojamiento
  static async eliminarAlojamiento({ id }) {
    const conn = await getConnection()

    try {
      const [result] = await conn.query(
        'DELETE FROM alojamientos WHERE id = ?',
        [uuidToBuffer(id)]
      )

      if (result.affectedRows === 0) {
        throw new QueryError('Alojamiento no encontrado', 404)
      }

      return true

    } catch (error) {
      throw new QueryError('Error al eliminar alojamiento', 502, error)
    }
  }

  // Editar alojamiento
  static async editarAlojamiento({ id, nombre, direccion, precio, activo }) {
    const conn = await getConnection()

    try {
      const [result] = await conn.query(
        `UPDATE alojamientos
         SET titulo = ?, direccion = ?, precio = ?, activo = ?
         WHERE id = ?`,
        [nombre, direccion, precio, activo, uuidToBuffer(id)]
      )

      if (result.affectedRows === 0) {
        throw new QueryError('No se pudo actualizar el alojamiento', 404)
      }

      return true

    } catch (error) {
      throw new QueryError('Error al editar alojamiento', 502, error)
    }
  }
}
