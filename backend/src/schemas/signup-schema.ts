import { zValidator } from "@hono/zod-validator";
import {z} from 'zod';

export const singUpSchema = z.object({
    email: z.string().email(),
    password : z.string().min(10,{message:"Password must be at least 10 characters"})
})

export const signupValidator = zValidator('json',singUpSchema,(result,c) =>{
    if(!result.success){
        return c.json({
            errors : result.error.issues.map(issue => issue.message)
        },400)
    }
})