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
import comment from "./routes/comment.route.js";
import poll from "./routes/poll.route.js";
import email from "./routes/email.route.js";
import { authMiddleware } from "./middleware/authMiddleware.js";
import likes from "./routes/likes.route.js";
import room from "./routes/room.route.js";




const app = new Hono()

app.use('*', cors({ origin: 'http://localhost:5000', credentials: true }))

app.route('/',auth);
app.route('/users',user);
app.route('/posts',post);
app.route('/matches',matches);
app.use('/chat/*', authMiddleware);
app.route('/chat', aiChat);
app.route('/comments',comment);
app.route('/polls',poll);
app.route('/email',email);
app.route('/likes',likes);
app.route('/rooms', room);



serve(
  {
    fetch: app.fetch,
    port: 4000
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`)
  }
)