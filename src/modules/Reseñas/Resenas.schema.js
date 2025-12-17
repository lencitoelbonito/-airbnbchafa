import z from 'zod'

const hexId = z.string().regex(/^0x[a-fA-F0-9]{32}$/)

const resenaCrearSchema = z.object({
  alojamiento_id: hexId,
  calificacion: z.number().min(1).max(5),
  comentario: z.string().min(1)
})

const resenaConsultarSchema = z.object({
  alojamiento_id: hexId
})

export function validateResenaCrear(input) {
  return resenaCrearSchema.safeParse(input)
}

export function validateResenaConsultar(input) {
  return resenaConsultarSchema.safeParse(input)
}

export function errorFlattenError(error) {
  return error.flatten()
}
