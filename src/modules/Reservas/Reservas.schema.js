import z from 'zod'

const reservaCreateSchema = z.object({
  alojamiento_id: z.string().min(1),
  fecha_inicio: z.string().min(1),
  fecha_fin: z.string().min(1)
})

const reservaConsultaSchema = z.object({
  id: z.string().min(1)
})

export function validateReservaCreate(input) {
  return reservaCreateSchema.safeParse(input)
}

export function validateReservaConsulta(input) {
  return reservaConsultaSchema.safeParse(input)
}

export function errorFlattenError(error) {
  return error.flatten()
}
