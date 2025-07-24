import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import bcrypt from 'bcrypt'
import { PrismaClient } from '../generated/prisma/index.js'
import { signupValidator } from './schemas/signup-schema.js'
import { cookieOpts, generateToken } from './helpers.js'
import { deleteCookie, setCookie } from 'hono/cookie'
import { csrf } from 'hono/csrf'
import { jwt } from 'hono/jwt'

const prisma = new PrismaClient()
const app = new Hono()

app.use('*', cors({ origin: 'http://localhost:3000', credentials: true }))



app.use('/api/*', csrf()).use('/api/auth/*',jwt({secret:process.env.JWT_SECRET! , cookie:'authToken'})).post('/api/signup', signupValidator, async (c) => {
  const {email,password} = await c.req.valid('json');
  const data = await c.req.json();

  try {
      const saltRounds = 10
    const hashedPassword = await bcrypt.hash(password, saltRounds)

    const user = await prisma.user.create({
      data: {
        email: email,
        password_Hash: hashedPassword,
        favorite_Color: data.favorite_Color,
        favorite_Animal: data.favorite_Animal
      }
    });

    const userId = user.id.toString();

    const token = await generateToken(userId);

    setCookie(c,'authToken',token,cookieOpts);

    return c.json({
      message:'user created successfully',
      user: {id:user.id , email : user.email}
    })
  } catch (error) {
    return c.text('Error creating user: ' + error, 500)
  }
}).post('/api/login', signupValidator, async(c) =>{
  const {email,password} = await c.req.valid('json');

  try {
    const user = await prisma.user.findUnique({
      where :{ email:email}
    });

    if(!user){
      return c.json({errors :['Invalid credentials']},401);
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password_Hash);

    if(!isPasswordCorrect){
      return c.json({errors :['Invalid credentials']},401);
    }
    const userId = user.id.toString();

    const token = await generateToken(userId);

    setCookie(c,'authToken',token,cookieOpts);

    return c.json({
      message:'login successful',
      user: {id:user.id , email : user.email}
    })

  } catch (error) {
    return c.text('Error login: ' + error, 500)
  }
}).post('/api/logout', (c) =>{
  deleteCookie(c,'authToken',{
    path:'/',
    secure:false,
    sameSite:'Lax',
    httpOnly:true
  })

  return c.json({message:'Logout succesful'});
})

serve(
  {
    fetch: app.fetch,
    port: 4000
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`)
  }
)