import { ResenasModel } from './resenas.model.js'

export class ResenasService {

  static async crear({ usuario_id, alojamiento_id, calificacion, comentario }) {
    return await ResenasModel.crear({
      usuario_id,
      alojamiento_id,
      calificacion,
      comentario
    })
  }

  static async consultarPorAlojamiento({ alojamiento_id }) {
    return await ResenasModel.obtenerPorAlojamiento({ alojamiento_id })
  }
}
