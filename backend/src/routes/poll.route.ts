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


poll.get('/getPolls/:cursor',async(c) =>{
    const cursor = parseInt(c.req.param('cursor'));
    try {
        const polls = await prisma.poll.findMany({
            skip:cursor,
            take:3,
            include:{
              author:true
            },
            where:{
                expire:false,
                roomId: null
            }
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

poll.post('/vote/:pollId', async(c) =>{
    const pollId = await parseInt(c.req.param('pollId'));
    const {option,voterId} = await c.req.json();

    try {
        await prisma.vote.create({
            data:{
                option,
                pollId,
                voterId: parseInt(voterId)
            }
        })

        return c.json({message:"Vote added successfully"},200);
    } catch (error) {
      console.error(error);
        return c.json({message:"Failed to add vote"},500);
    }}
  );


poll.patch('/expirePoll/:pollId', async(c) =>{
  const pollId = parseInt(c.req.param('pollId'));

  try {
    await prisma.poll.update({
      where:{id:pollId},
      data:{expire:true}
    });

    return c.json({message:"Poll expired successfully"},200);
  } catch (error) {
    return c.json({ message: "Error expiring poll" }, 500);
  }
})

poll.delete('/deletePoll/:pollId', async(c) =>{
  const pollId = parseInt(c.req.param('pollId'));

  try {
    await prisma.poll.delete({
      where:{id:pollId}
    });

    return c.json({message:"Poll deleted successfully"},200);
  } catch (error) {
    return c.json({message:"Error deleting poll"},500);
  }
})

poll.get('/getVotes/:cursor', async (c) => {
  const cursor = parseInt(c.req.param('cursor'));

  try {
    const polls = await prisma.poll.findMany({
      skip: cursor,
      take: 3,
      where:{
        expire: true,
        roomId: null
      },
      include: {
        votes: true, 
        author:true
      },
      orderBy: { id: 'asc' }
    });

    const formatted = polls.map(poll => {
      const optionCounts :{[key:string]: number} = {};
      poll.options.forEach(opt => {
        optionCounts[opt] = 0;
      });

      poll.votes.forEach(v => {
        if (optionCounts[v.option] !== undefined) {
          optionCounts[v.option] += 1;
        }
      });

      return {
        id: poll.id,
        content: poll.content,
        created_At: poll.created_At,
        expire: poll.expire,
        author: poll.author,
        options: poll.options,
        votesCount: optionCounts,
        totalVotes: poll.votes.length
      };
    });

    const lastPoll = polls[polls.length - 1];
    const nextCursor = lastPoll?.id || null;
    const hasMore = polls.length === 3;

    return c.json({ polls: formatted, nextCursor, hasMore }, 200);
  } catch (error) {
    return c.json({ message: "Error fetching polls" }, 500);
  }
});

export default poll;

