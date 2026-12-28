import dotenv from 'dotenv'
import sql from 'mssql'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

dotenv.config({
  path: fileURLToPath(new URL('../.env', import.meta.url)),
})

export const connections = JSON.parse(
  readFileSync(new URL('./connections.json', import.meta.url), 'utf8'),
)

// Store connection pool promises by connection ID
const pools = new Map()

export function getConnection(connectionId) {
  return connections.find((item) => item.id === connectionId)
}

export async function getPool(connectionId) {
  const connection = getConnection(connectionId)

  if (!connection) {
    throw new Error('Invalid database connection.')
  }

  // Return existing connection pool
  if (pools.has(connectionId)) {
    return pools.get(connectionId)
  }

  const password = process.env[connection.passwordEnv]

  if (!password) {
    throw new Error('The password for this connection is missing in .env.')
  }

  const pool = new sql.ConnectionPool({
    server: connection.server,
    database: connection.database,
    user: connection.user,
    password,
    port: connection.port ?? 1433,

    options: {
      encrypt: true,
      trustServerCertificate: true,
    },

    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis: 30000,
    },

    connectionTimeout: 10000,
    requestTimeout: 10000,
  })

  pool.on('error', (error) => {
    console.error(`SQL pool error [${connectionId}]:`, error.code)
  })

  const poolPromise = pool.connect().catch(async (error) => {
    pools.delete(connectionId)
    await pool.close().catch(() => {})
    throw error
  })

  pools.set(connectionId, poolPromise)

  return poolPromise
}

export async function closeAllPools() {
  const pendingPools = [...pools.values()]

  pools.clear()

  await Promise.allSettled(
    pendingPools.map(async (poolPromise) => {
      const pool = await poolPromise
      await pool.close()
    }),
  )
}
