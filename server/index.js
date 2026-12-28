import express from 'express'

import {
  connections,
  getConnection,
  getPool,
  closeAllPools,
} from './db.js'

import employeesRouter from './routes/employees.js'

const app = express()
const port = 3001

app.use(express.json())

// ========================================
// Available database connections
// ========================================

app.get('/api/connections', (req, res) => {
  res.json(
    connections.map((connection) => ({
      id: connection.id,
      name: connection.name,
      server: connection.server,
      database: connection.database,
    })),
  )
})

// ========================================
// Test database connection
// ========================================

app.get('/api/test', async (req, res) => {
  const connectionId = req.query.id
  const connection = getConnection(connectionId)

  if (!connection) {
    return res.status(400).json({
      connected: false,
      error: 'Select a valid connection first.',
    })
  }

  try {
    const pool = await getPool(connectionId)

    const result = await pool
      .request()
      .query('SELECT DB_NAME() AS databaseName')

    res.json({
      connected: true,
      name: connection.name,
      database: result.recordset[0].databaseName,
    })
  } catch (error) {
    console.error('SQL connection failed:', error)

    res.status(503).json({
      connected: false,
      error:
        'Could not connect. Check the selected server, login, and network.',
    })
  }
})

// ========================================
// Module API routes
// ========================================

app.use('/api/employees', employeesRouter)

// Future modules:
// app.use('/api/selling-price', sellingPriceRouter)
// app.use('/api/alteration', alterationRouter)

// ========================================
// Start backend
// ========================================

const server = app.listen(port, '127.0.0.1', () => {
  console.log(
    `Backend running at http://127.0.0.1:${port}`,
  )
})

// ========================================
// Graceful shutdown
// ========================================

function shutdown() {
  server.close(async () => {
    await closeAllPools()
    process.exit(0)
  })
}

process.once('SIGINT', shutdown)
process.once('SIGTERM', shutdown)