import { database } from './database.js'

const DELAY_MS = 300

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function sendJson(res, status, data) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(data))
}

export default function apiMiddleware() {
  return {
    name: 'api-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.method === 'OPTIONS') {
          res.setHeader('Access-Control-Allow-Origin', '*')
          res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH')
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
          res.statusCode = 204
          res.end()
          return
        }

        if (req.method === 'GET' && req.url === '/api/booking/today') {
          await delay(DELAY_MS)
          sendJson(res, 200, database.today)
          return
        }

        if (req.method === 'GET' && req.url.startsWith('/api/slots')) {
          await delay(DELAY_MS)
          const url = new URL(req.url, `http://\${req.headers.host}`)
          const day = parseInt(url.searchParams.get('day'))
          const month = parseInt(url.searchParams.get('month'))
          const year = parseInt(url.searchParams.get('year'))
          const isEven = day % 2 === 0
          const slots = isEven ? database.slotsEvenDay : database.slotsOddDay
          sendJson(res, 200, { date: { day, month, year }, slots })
          return
        }

        next()
      })
    }
  }
}
