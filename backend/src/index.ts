import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import auth from './routes/auth.route.js'
import user from './routes/user.route.js'
import post from './routes/post.route.js'



const app = new Hono()

app.use('*', cors({ origin: 'http://localhost:3000', credentials: true }))

app.route('/',auth);
app.route('/users',user);
app.route('users',post);



serve(
  {
    fetch: app.fetch,
    port: 4000
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`)
  }
)