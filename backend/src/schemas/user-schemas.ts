import { zValidator } from "@hono/zod-validator";
import {z} from 'zod';

export const UserSchema = z.object({
    email: z.string().email(),
    first_Name: z.string().min(1, { message: "First name is required" }),
    last_Name: z.string().min(1, { message: "Last name is required" }),
    password : z.string().min(10,{message:"Password must be at least 10 characters"})
})

export const UserValidator = zValidator('json',UserSchema,(result,c) =>{
    if(!result.success){
        return c.json({
            errors : result.error.issues.map(issue => issue.message)
        },400)
    }
})