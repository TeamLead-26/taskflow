// TEST SERVER for local development. This is NOT a real Backend.
// It follows docs/api-contract-draft.md so the frontend can be developed and checked before the real API exists.
// Data lives in memory and is lost when the server stops. No dependencies: Node.js built-ins only.
import { createServer } from 'node:http'
import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto'

const PORT = Number(process.env.PORT ?? 3000)
// token  = login returns a Bearer token. cookie = login sets an httpOnly cookie and returns no token.
const AUTH_MODE = process.env.AUTH_MODE === 'cookie' ? 'cookie' : 'token'
const COOKIE_NAME = 'taskflow_session'

// ---- Passwords are always hashed, never stored as plain text ----
function hashPassword(password) {
  const salt = randomBytes(16)
  return { salt, hash: scryptSync(password, salt, 64) }
}

function verifyPassword(password, stored) {
  return timingSafeEqual(scryptSync(password, stored.salt, 64), stored.hash)
}

const DUMMY = hashPassword('not-a-real-password') // so unknown emails take as long to check as known ones

// ---- In-memory data (same demo accounts as the frontend mock mode) ----
const accounts = [
  ['u-1', 'Lina Haddad', 'lead@taskflow.test', 'team_lead', 'Lead#12345', 'active'],
  ['u-2', 'Omar Saleh', 'member@taskflow.test', 'team_member', 'Member#12345', 'active'],
  ['u-3', 'Rana Aziz', 'pending@taskflow.test', 'team_member', 'Pending#12345', 'pending'],
  ['u-4', 'Sami Nasser', 'rejected@taskflow.test', 'team_member', 'Rejected#12345', 'rejected'],
].map(([id, fullName, email, role, password, status]) => ({
  user: { id, fullName, email, role },
  password: hashPassword(password),
  status,
}))

const sessions = new Map() // token -> user id

// ---- Small helpers ----
function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Test-Server': 'true', // visible in the browser Network tab
    ...res.extraHeaders,
  })
  res.end(body === undefined ? undefined : JSON.stringify(body))
}

function sendError(res, status, code, message) {
  send(res, status, { code, message })
}

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > 100_000) throw new Error('too large')
    chunks.push(chunk)
  }
  const text = Buffer.concat(chunks).toString('utf8')
  const data = text ? JSON.parse(text) : {}
  if (typeof data !== 'object' || data === null) throw new Error('not an object')
  return data
}

function getToken(req) {
  if (AUTH_MODE === 'cookie') {
    const match = /(?:^|;\s*)taskflow_session=([^;]+)/.exec(req.headers.cookie ?? '')
    return match ? match[1] : null
  }
  const header = req.headers.authorization ?? ''
  return header.startsWith('Bearer ') ? header.slice(7) : null
}

function getSessionUser(req) {
  const token = getToken(req)
  const userId = token ? sessions.get(token) : undefined
  return accounts.find((account) => account.user.id === userId && account.status === 'active')?.user ?? null
}

const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== ''
const normalizeEmail = (value) => value.trim().toLowerCase()

// ---- Routes (see docs/api-contract-draft.md) ----
const routes = {
  'POST /api/auth/login': async (req, res) => {
    const body = await readJson(req)
    if (!isNonEmptyString(body.email) || !isNonEmptyString(body.password)) {
      return sendError(res, 400, 'VALIDATION_ERROR', 'Email and password are required.')
    }
    const account = accounts.find((item) => item.user.email === normalizeEmail(body.email))
    const passwordOk = verifyPassword(body.password, account ? account.password : DUMMY)
    if (!account || !passwordOk) return sendError(res, 401, 'INVALID_CREDENTIALS', 'Incorrect email or password.')
    // Only approved accounts can sign in. The server decides, not the frontend.
    if (account.status === 'pending') return sendError(res, 403, 'ACCOUNT_PENDING', 'Account is waiting for approval.')
    if (account.status === 'rejected') return sendError(res, 403, 'ACCOUNT_REJECTED', 'Access request was rejected.')

    const token = randomBytes(24).toString('hex')
    sessions.set(token, account.user.id)
    if (AUTH_MODE === 'cookie') {
      res.extraHeaders = { 'Set-Cookie': `${COOKIE_NAME}=${token}; HttpOnly; SameSite=Lax; Path=/` }
      return send(res, 200, { user: account.user })
    }
    return send(res, 200, { user: account.user, token })
  },

  'POST /api/auth/request-access': async (req, res) => {
    const body = await readJson(req)
    const validName = isNonEmptyString(body.fullName) && body.fullName.trim().length >= 2
    const validEmail = isNonEmptyString(body.email) && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email.trim())
    const validPassword = typeof body.password === 'string' && body.password.length >= 8 && body.password.length <= 64
    if (!validName || !validEmail || !validPassword) {
      return sendError(res, 400, 'VALIDATION_ERROR', 'Check the name, email and password.')
    }
    const email = normalizeEmail(body.email)
    if (accounts.some((item) => item.user.email === email)) {
      return sendError(res, 409, 'EMAIL_ALREADY_EXISTS', 'This email already has an account or a request.')
    }
    // The role is never read from the request: the server always assigns Team Member, as Pending.
    accounts.push({
      user: { id: randomUUID(), fullName: body.fullName.trim(), email, role: 'team_member' },
      password: hashPassword(body.password),
      status: 'pending',
    })
    return send(res, 201)
  },

  'GET /api/auth/me': async (req, res) => {
    const user = getSessionUser(req)
    if (!user) return sendError(res, 401, 'UNAUTHORIZED', 'Not signed in.')
    return send(res, 200, user)
  },

  'POST /api/auth/logout': async (req, res) => {
    const token = getToken(req)
    if (token) sessions.delete(token)
    if (AUTH_MODE === 'cookie') {
      res.extraHeaders = { 'Set-Cookie': `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0` }
    }
    return send(res, 204)
  },
}

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost')
  res.on('finish', () => {
    const time = new Date().toTimeString().slice(0, 8)
    console.log(`${time}  ${req.method} ${pathname}  ->  ${res.statusCode}`)
  })

  const handler = routes[`${req.method} ${pathname}`]
  if (!handler) return sendError(res, 404, 'NOT_FOUND', 'No such endpoint.')
  try {
    await handler(req, res)
  } catch {
    // Bad JSON, oversized body, and so on. Never leak internals.
    if (!res.headersSent) sendError(res, 400, 'VALIDATION_ERROR', 'The request body is not valid JSON.')
  }
})

server.listen(PORT, () => {
  console.log('')
  console.log('  TASKFLOW TEST SERVER  (not a real Backend)')
  console.log(`  http://localhost:${PORT}   auth mode: ${AUTH_MODE}`)
  console.log('  Data is kept in memory and is lost when this server stops.')
  console.log('')
})
