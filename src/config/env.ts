/*
ler variáveis de ambiente do .env
validar com zod
exportar config pronta 
 */

import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  PORT: z.string().default("3333"),
  DATABASE_URL: z.string(),
  JWT_SECRET: z.string()
})

const _env = envSchema.safeParse(process.env)

if (!_env.success) {
  console.error('Erro nas variáveis de ambiente')
  throw new Error()
}

export const env = _env.data