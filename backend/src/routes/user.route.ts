import { Hono } from "hono";
import { UserValidator } from "../schemas/user-schemas.js";
import { PrismaClient } from "../../generated/prisma/index.js";
import bcrypt from 'bcrypt'



const user = new Hono();
const prisma = new PrismaClient();


user.put('/api/user/:id',UserValidator ,async(c) =>{
    const userId = c.req.param('id');
    const {email,firstName,lastName,password} = await c.req.valid('json');
    const data = await c.req.json();


    try {

        const saltRounds = 10
        const hashedPassword = await bcrypt.hash(password, saltRounds)
        
        const updateUser = await prisma.user.update({
            where: {id:parseInt(userId)},
            data: {
                email,
                first_Name :firstName,
                last_Name :lastName,
                password_Hash :hashedPassword,
                image: data.image
            }
        });

        return c.json({
            message: 'User updated successsfully',
            user:{
                id:updateUser.id,
                email:updateUser.email,
                firstName:updateUser.first_Name,
                lastName:updateUser.last_Name,
                Image:updateUser.image
            }
        })
    } catch (error) {
        return c.text('Error updating user: ' + error, 500)
    }


})


export default user;