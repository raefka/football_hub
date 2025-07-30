import { Hono } from 'hono'
import axios from 'axios'

const matches = new Hono()

matches.get('/', async (c) => {
  const date = c.req.query('date') 

  try {
    const response = await axios.get('https://v3.football.api-sports.io/fixtures', {
      params: { date },
      headers: {
        'x-apisports-key': process.env.API_KEY!
      }
    })
    return c.json(response.data.response, 200)
  } catch (error) {
    return c.json({ message: 'Failed to fetch matches' }, 500)
  }
})

export default matches