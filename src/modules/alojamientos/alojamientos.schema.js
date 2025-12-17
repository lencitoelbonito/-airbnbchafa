import z from 'zod'

// CREAR
const alojamientoCrearSchema = z.object({
  nombre: z.string().min(1),
  direccion: z.string().min(1),
  precio: z.coerce.number().positive(),
  disponible: z.coerce.boolean()
})

// CONSULTAR
const alojamientoConsultarSchema = z.object({
  id: z.string().uuid()
})

// ELIMINAR
const alojamientoEliminarSchema = z.object({
  id: z.string().uuid()
})

// EDITAR
const alojamientoEditarSchema = z.object({
  id: z.string().uuid(),
  nombre: z.string().min(1),
  direccion: z.string().min(1),
  precio: z.coerce.number().positive(),
  activo: z.coerce.boolean()
})

// VALIDADORES
export function validateAlojamientoCrear(input) {
  return alojamientoCrearSchema.safeParse(input)
}

export function validateAlojamientoConsultar(input) {
  return alojamientoConsultarSchema.safeParse(input)
}

export function validateAlojamientoEliminar(input) {
  return alojamientoEliminarSchema.safeParse(input)
}

export function validateAlojamientoEditar(input) {
  return alojamientoEditarSchema.safeParse(input)
}

// ERRORES
export function errorFlattenError(error) {
  return error.flatten()
}
