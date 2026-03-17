/*
importar MongoClient
usar database_url
criar função de conexão 
 */

import { MongoClient } from 'mongodb'
import { env } from '../../config/env'

const client = new MongoClient(env.DATABASE_URL)

export async function connectDatabase() {
  await client.connect()
  console.log('Mongo conected')
}

export { client }