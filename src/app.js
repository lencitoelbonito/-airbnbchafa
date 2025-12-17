import express from 'express'
import cookieParser from 'cookie-parser'
import { corsMiddleware } from './core/middlewares/cors.js'
import { errorHandlerMiddleware } from './core/middlewares/errorHandler.js'

import { authRouter } from './modules/auth/auth.routes.js'
import { alojamientosRouter } from './modules/alojamientos/alojamientos.routes.js'
// import { ResenasRouter } from './modules/Resenas/Resenas.routes.js'
//import { ReservasRouter } from './modules/Reservas/Reservas.routes.js'

const app = express()

// 🔴 1. JSON SIEMPRE PRIMERO
app.use(express.json())

// 🔴 2. Luego cookies y cors
app.use(cookieParser())
app.use(corsMiddleware()) // ← aquí SÍ va ()

app.disable('x-powered-by')

// 🔴 3. Routers (SIN paréntesis)
app.use('/auth', authRouter())
app.use('/alojamiento', alojamientosRouter())
//app.use('/Reservas', ReservasRouter())
// app.use('/resenas', ResenasRouter)

// 🔴 4. Error handler AL FINAL
app.use(errorHandlerMiddleware)

app.listen(process.env.PORT, () => {
  console.log(`server listening on port http://localhost:${process.env.PORT}`)
})
