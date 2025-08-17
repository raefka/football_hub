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
});

matches.get('/prediction/:id', async (c) => {
  const id = c.req.param('id');

  try {
    const prediction = await axios.get(`https://v3.football.api-sports.io/predictions?fixture=${id}`, {
      headers: {
        'x-apisports-key': process.env.API_KEY!
      }
    });

    return c.json(prediction.data.response, 200);
  } catch (error) {
    return c.json({ message: 'Failed to fetch prediction' }, 500);
  }
});


matches.get('/match/:id', async (c) => {
  const id = c.req.param('id');

  try {
    const match = await axios.get(`https://v3.football.api-sports.io/?fixture=${id}`, {
      headers: {
        'x-apisports-key': process.env.API_KEY!
      }
    });

    return c.json(match.data.response, 200);
  } catch (error) {
    return c.json({ message: 'Failed to fetch match' }, 500);
  }
});

export default matches