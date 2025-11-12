import { Hono } from "hono";
import bcrypt from 'bcrypt'
import { PrismaClient } from '../../generated/prisma/index.js'
import { signupValidator } from '../schemas/signup-schema.js'
import { cookieOpts, generateRefreshToken, generateToken, refreshTokenCookieOpts } from '../helpers.js'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import { csrf } from 'hono/csrf'
import { jwt, verify } from 'hono/jwt'
import { generateCode } from "./email.route.js";
import { OAuth2Client } from "google-auth-library";

const auth = new Hono();
const client = new OAuth2Client();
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

    if(!user){
      return c.json({errors :['Error creating user']},500);
    }

    await generateCode(email);

    const userId = user.id.toString();

    const token = await generateToken(userId);
    const refreshToken = await generateRefreshToken(userId);

    const hashedRefreshToken = await bcrypt.hash(refreshToken, saltRounds); 

    await prisma.refreshToken.create({
      data:{
        token: hashedRefreshToken,
        userId: user.id
      }
    })

    setCookie(c,'authToken',token,cookieOpts);
    setCookie(c,'refreshToken',refreshToken,refreshTokenCookieOpts);

    return c.json({
      message:'user created successfully',
      user: {id:user.id , email : user.email , role: user.role, firstName: user.first_Name, lastName: user.last_Name, image: user.image, isVerified :user.isVerified, provider:user.provider}
    })
  } catch (error) {
    return c.text('Error creating user: ' + error, 500)
  }
}).post('api/signup/google',async (c) =>{
  const {credential, client_id} = await c.req.json();

  try {
    const ticket = await client.verifyIdToken({
      idToken:credential,
      audience:client_id
    });

    const payload = ticket.getPayload();

    const {email,email_verified , family_name, given_name} = payload as {email:string, email_verified:boolean, family_name:string, given_name:string};

    const existUser = await prisma.user.findUnique({
      where: {email:email}
    });

    if(!existUser){
      const newUser = await prisma.user.create({
        data:{
          email:email,
          first_Name:given_name,
          last_Name:family_name,
          isVerified: email_verified,
          image:'',
          provider:'google',
          role:'user',
          friend_List:[]
        }
      });

      const userId = newUser.id.toString();

    const token = await generateToken(userId);
    const refreshToken = await generateRefreshToken(userId);

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10); 

    await prisma.refreshToken.create({
      data:{
        token: hashedRefreshToken,
        userId: newUser.id
      }
    })

    setCookie(c,'authToken',token,cookieOpts);
    setCookie(c,'refreshToken',refreshToken,refreshTokenCookieOpts);

    return c.json({
      message:'user created successfully',
      user: {id:newUser.id , email : newUser.email , role: newUser.role, firstName: newUser.first_Name, lastName: newUser.last_Name, image: newUser.image, isVerified :newUser.isVerified, provider:newUser.provider}
    })


    }

  } catch (error) {
    return c.text('Error with google signup: ' + error, 500);
  }
}).post('api/login/google',async (c) =>{
  const {credential, client_id} = await c.req.json();

  try {
    const ticket = await client.verifyIdToken({
      idToken:credential,
      audience:client_id
    });

    const payload = ticket.getPayload();

    const {email} = payload as {email:string};

    const user = await prisma.user.findUnique({
      where :{ email:email}
    });

    if(!user){
      return c.json({errors :['Invalid credentials']},401);
    }

    const isAccountInUse = await prisma.refreshToken.findUnique({
      where : {userId : user.id}
    });

    if(isAccountInUse){
      return c.json({errors :['account is already in use']},403);
    }
    const userId = user.id.toString();

    const token = await generateToken(userId);
    const refreshToken = await generateRefreshToken(userId);

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10); 

    await prisma.refreshToken.create({
      data:{
        token: hashedRefreshToken,
        userId: user.id
      }
    })

    setCookie(c,'authToken',token,cookieOpts);
    setCookie(c,'refreshToken',refreshToken,refreshTokenCookieOpts);

    return c.json({
      message:'login successful',
      user: {id:user.id , email : user.email , role: user.role, firstName: user.first_Name, lastName: user.last_Name, image: user.image, isVerified :user.isVerified, provider:user.provider}
    })


  } catch (error) {
    return c.text('Error with google login'+ error, 500);
  }
})
.post('/api/login', signupValidator, async(c) =>{
  const {email,password} = await c.req.valid('json');

  try {
    const user = await prisma.user.findUnique({
      where :{ email:email}
    });

    if(!user){
      return c.json({errors :['Invalid credentials']},401);
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password_Hash!);

    if(!isPasswordCorrect){
      return c.json({errors :['Invalid credentials']},401);
    }

    const isAccountInUse = await prisma.refreshToken.findUnique({
      where : {userId : user.id}
    });

    if(isAccountInUse){
      return c.json({errors :['account is already in use']},403);
    }
    const userId = user.id.toString();

    const token = await generateToken(userId);
    const refreshToken = await generateRefreshToken(userId);

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10); 

    await prisma.refreshToken.create({
      data:{
        token: hashedRefreshToken,
        userId: user.id
      }
    })

    setCookie(c,'authToken',token,cookieOpts);
    setCookie(c,'refreshToken',refreshToken,refreshTokenCookieOpts);

    return c.json({
      message:'login successful',
      user: {id:user.id , email : user.email , role: user.role, firstName: user.first_Name, lastName: user.last_Name, image: user.image, isVerified :user.isVerified, provider:user.provider}
    })

  } catch (error ) {
    return c.text('Error login: ' + error, 500)
  }
}).post('/api/logout', async(c) =>{
  const {id} = await c.req.json();

  try {
        deleteCookie(c,'authToken',{
        path:'/',
        secure:false,
        sameSite:'Lax',
        httpOnly:true
      })

      deleteCookie(c,'refreshToken',{
        path:'/',
        secure:false,
        sameSite:'Lax',
        httpOnly:true
      })

      await prisma.refreshToken.delete({
        where:{userId:id}
      });

      return c.json({message:'Logout succesful'});
  } catch (error) {
      return c.json({message:'Error logging out', status: 500});
  }
 
}).post('/api/refresh', async (c) => {
  const refreshToken = getCookie(c, 'refreshToken');
  console.log('Refresh token:', refreshToken);

  if (!refreshToken) {
    return c.json({ error: 'Missing refresh token' }, 401);
  }

  try {
    const payload = await verify(refreshToken, process.env.REFRESH_SECRET!);

    if (payload.type !== 'refresh') {
      return c.json({ error: 'Invalid token type' }, 403);
    }

    const userId = typeof payload.sub === 'string' ? payload.sub : String(payload.sub);
    const newAccessToken = await generateToken(userId);

    setCookie(c, 'authToken', newAccessToken, cookieOpts);

    return c.json({ message: 'Token refreshed' });
  } catch (err) {
    return c.json({ error: 'Invalid or expired refresh token' }, 401);
  }
});


export default auth;