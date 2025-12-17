import { AlojamientosModel } from './alojamientos.model.js'
import { AlojamientosError } from './alojamientos.error.js'

export class AlojamientosService {

  // CONSULTAR POR ID
  static async consultarPorId(id) {
    const alojamiento = await AlojamientosModel.obtenerAlojamientoPorId({ id })

    if (!alojamiento) {
      throw new AlojamientosError('Alojamiento no encontrado', 404)
    }

    return alojamiento
  }

  // CONSULTAR TODOS
  static async consultarTodos() {
    return await AlojamientosModel.obtenerTodos()
  }

  // CREAR
  static async crear({ nombre, direccion, precio, disponible }) {
    const nuevoId = await AlojamientosModel.crearAlojamiento({
      nombre,
      direccion,
      precio,
      disponible
    })

    return nuevoId
  }

  // ELIMINAR
  static async eliminar(id) {
    const existe = await AlojamientosModel.obtenerAlojamientoPorId({ id })

    if (!existe) {
      throw new AlojamientosError('El alojamiento no existe', 404)
    }

    await AlojamientosModel.eliminarAlojamiento({ id })

    return true
  }

  // EDITAR
  static async editar({ id, nombre, direccion, precio, activo }) {
    const existe = await AlojamientosModel.obtenerAlojamientoPorId({ id })

    if (!existe) {
      throw new AlojamientosError('El alojamiento no existe', 404)
    }

    await AlojamientosModel.editarAlojamiento({
      id,
      nombre,
      direccion,
      precio,
      activo
    })

    return {
      id,
      nombre,
      direccion,
      precio,
      activo
    }
  }
}
