import express from 'express'
import sql from 'mssql'
import { getPool, getConnection } from '../db.js'

const router = express.Router()

router.get('/', async (req, res) => {
  const { connectionId, name, active } = req.query

  if (!getConnection(connectionId)) {
    return res.status(400).json({
      error: 'Invalid database connection.',
    })
  }

  // Validate employee name
  if (name !== undefined && (typeof name !== 'string' || name.length > 100)) {
    return res.status(400).json({
      error: 'Invalid employee name.',
    })
  }

  // Convert active filter to SQL BIT
  let activeValue = null

  if (active === '1') {
    activeValue = true
  } else if (active === '0') {
    activeValue = false
  } else if (active !== undefined && active !== '') {
    return res.status(400).json({
      error: 'Invalid employee status.',
    })
  }

  try {
    const pool = await getPool(connectionId)

    const result = await pool
      .request()
      .input('Name', sql.VarChar(100), name || null)
      .input('Active', sql.Bit, activeValue)
      .execute('dbo.spw_EmployeeSearch')

    // Explicitly allow only necessary employee fields.
    const employees = result.recordset.map((row) => ({
      ENo: row.ENo,
      Name: row.Name,
      Nickname: row.Nickname,
      Contact: row.Contact,
      Email: row.Email,
      Code: row.Code,
      PosId: row.PosId,
      Position: row.Position,
      AccessDivision: row.AccessDivision,
      DivId: row.DivId,
      Active: row.Active,
    }))

    res.json(employees)
  } catch (error) {
    console.error('Employee search failed:', error)

    res.status(500).json({
      error: 'Failed to retrieve employee records.',
    })
  }
})

export default router
