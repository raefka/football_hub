import { Hono } from "hono";
import { UserValidator } from "../schemas/user-schemas.js";
import { PrismaClient } from "../../generated/prisma/index.js";
import bcrypt from 'bcrypt'
import { deleteCookie } from "hono/cookie";



const user = new Hono();
const prisma = new PrismaClient();


user.put('/api/user/:id',UserValidator ,async(c) =>{
    const userId = c.req.param('id');
    const {email,first_Name,last_Name,password} = await c.req.valid('json');
    const data = await c.req.json();


    try {

        const saltRounds = 10
        const hashedPassword = await bcrypt.hash(password, saltRounds)
        
        const updateUser = await prisma.user.update({
            where: {id:parseInt(userId)},
            data: {
                email,
                first_Name :first_Name,
                last_Name :last_Name,
                password_Hash :hashedPassword,
                image: data.image,
                role:data.role
            }
        });

        return c.json({
            message: 'User updated successsfully',
            user:{
                id:updateUser.id,
                email:updateUser.email,
                firstName:updateUser.first_Name,
                lastName:updateUser.last_Name,
                Image:updateUser.image,
                Role:updateUser.role
            }
        })
    } catch (error) {
        return c.text('Error updating user: ' + error, 500)
    }


})

user.post('/api/adduser', UserValidator, async (c) => {
    const {email,last_Name,first_Name,password} = await c.req.valid('json');
    const data = await c.req.json();
    try {

        const saltRounds = 10
        const hashedPassword = await bcrypt.hash(password, saltRounds)

        const createUser = await prisma.user.create({
            data:{
                email,
                first_Name,
                last_Name,
                password_Hash: hashedPassword,
                image: data.image,
                role:data.role,
                friend_List:[]
            }
        })

         return c.json({
            message: 'User created successsfully',
            user:{
                id:createUser.id,
                email:createUser.email,
                firstName:createUser.first_Name,
                lastName:createUser.last_Name,
                Image:createUser.image,
                Role:createUser.role
            }
        })
    } catch (error) {
        return c.text('Error creating user: ' + error, 500)
    }
})

user.delete('/api/deleteuser/:id',async (c) =>{
    const userId = c.req.param('id');

    try {
        await prisma.user.delete({
            where:{id:parseInt(userId)}
        });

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

        return c.json({
            message: 'User deleted successfully',
        })
    } catch (error) {
        return c.json('Error deleting user:',{status:500});
    }
});

user.delete('/api/deleteUserByAdmin/:id',async (c) =>{
  const userId = c.req.param('id');

  try {
    await prisma.user.delete({
            where:{id:parseInt(userId)}
        });

        return c.json({
            message: 'User deleted successfully',
        })
  } catch (error) {
    return c.json('Error deleting user:',{status:500});
  }
});



user.get('/api/getusers',async (c) =>{

    try {
        const users = await prisma.user.findMany();

        return c.json(users);
    } catch (error) {
        return c.text('Error fetching users: ' + error, 500);
    }
})


user.get('api/usersInfo', async (c) => {
  try {
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

    const [usersCount, adminsCount, usersLastMonth] = await Promise.all([
      prisma.user.count({
        where: { role: 'user' }
      }),
      prisma.user.count({
        where: { role: 'admin' }
      }),
      prisma.user.count({
        where: {
          created_At: {
            gte: oneMonthAgo
          }
        }
      })
    ]);

    return c.json(
      {
        users: usersCount,
        admins: adminsCount,
        usersLastMonth: usersLastMonth
      },
      200
    );
  } catch (error) {
    console.error(error);
    return c.json(
      { message: 'Failed to fetch users info' },
      500
    );
  }
});





export default user;