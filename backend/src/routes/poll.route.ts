import { Hono } from "hono";
import { PrismaClient } from "../../generated/prisma/index.js";

const poll = new Hono();
const prisma = new PrismaClient();

poll.post('/addPoll',async(c) =>{
    const { content, options, authorId } = await c.req.json();

    try {
        const Poll = await prisma.poll.create({
            data:{
                content,
                options,
                authorId
            }
        });

        return c.json({message:"poll added successfully"},200)
    } catch (error) {
        return c.json({ message: "Error adding poll" }, 500);
    }
});


poll.get('/poll',async(c) =>{
    try {
        const polls = await prisma.poll.findMany();
        return c.json(polls, 200);
    } catch (error) {
        return c.json({ message: "Error fetching polls" }, 500);
    }
});

export default poll;

