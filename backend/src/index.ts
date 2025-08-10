import dotenv from "dotenv";
dotenv.config();

import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import auth from './routes/auth.route.js'
import user from './routes/user.route.js'
import post from './routes/post.route.js'
import matches from './routes/matches.route.js'
import aiChat from './routes/aiAgent.route.js'




const app = new Hono()

app.use('*', cors({ origin: 'http://localhost:3000', credentials: true }))

app.route('/',auth);
app.route('/users',user);
app.route('/posts',post);
app.route('/matches',matches);
app.route('/chat',aiChat);



serve(
  {
    fetch: app.fetch,
    port: 4000
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`)
  }
)