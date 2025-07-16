import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import bcrypt from 'bcrypt'
import { PrismaClient } from '../generated/prisma/index.js'
import { signupValidator } from './schemas/signup-schema.js'
import { cookieOpts, generateToken } from './helpers.js'
import { setCookie } from 'hono/cookie'

const prisma = new PrismaClient()
const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.post('/api/signup', signupValidator, async (c) => {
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
})

app.post('/api/login', signupValidator, async(c) =>{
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
})

serve(
  {
    fetch: app.fetch,
    port: 3000
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`)
  }
)