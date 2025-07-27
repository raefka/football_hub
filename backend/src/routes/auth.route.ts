import { Hono } from "hono";
import bcrypt from 'bcrypt'
import { PrismaClient } from '../../generated/prisma/index.js'
import { signupValidator } from '../schemas/signup-schema.js'
import { cookieOpts, generateToken } from '../helpers.js'
import { deleteCookie, setCookie } from 'hono/cookie'
import { csrf } from 'hono/csrf'
import { jwt } from 'hono/jwt'

const auth = new Hono();

const prisma = new PrismaClient()

auth.use('/api/*', csrf()).use('/api/auth/*',jwt({secret:process.env.JWT_SECRET! , cookie:'authToken'})).post('/api/signup', signupValidator, async (c) => {
  const {email,password} = await c.req.valid('json');
  // const data = await c.req.json();

  try {
      const saltRounds = 10
    const hashedPassword = await bcrypt.hash(password, saltRounds)

    const user = await prisma.user.create({
      data: {
        email: email,
        password_Hash: hashedPassword,
        first_Name: '',
        last_Name: '',
        image:'',
        role:'user',
        friend_List: []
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
      user: {id:user.id , email : user.email , role: user.role, firstName: user.first_Name, lastName: user.last_Name, image: user.image}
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


export default auth;