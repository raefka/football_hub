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


poll.get('/getPoll/:cursor',async(c) =>{
    const cursor = parseInt(c.req.param('cursor'));
    try {
        const polls = await prisma.poll.findMany({
            skip:cursor,
            take:3,
        });

        const poll = polls[polls.length - 1];
        const nextCursor = poll?.id || null;
        const hasMore = polls.length === 3;
        return c.json({
            polls,
            nextCursor,
            hasMore
        }, 200);
    } catch (error) {
        return c.json({ message: "Error fetching polls" }, 500);
    }
});

poll.post('vote/:pollId', async(c) =>{
    const pollId = parseInt(c.req.param('pollId'));
    const {option,voterId} = await c.req.json();

try {
    await prisma.vote.create({
        data:{
            option,
            pollId,
            voterId: parseInt(voterId)
        }
    })
} catch (error) {
    
}})

export default poll;

