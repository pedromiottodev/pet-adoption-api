//iniciaização
import { app } from './app'
import { env } from './config/env'
import { connectDatabase } from './infra/database/mongo'

async function start() {
  await connectDatabase()

  app.listen(Number(env.PORT), () => {
    console.log(`Server running at PORT ${env.PORT}`)
  })
}

start()

