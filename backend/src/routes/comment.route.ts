import { Hono } from "hono";
import { PrismaClient } from "../../generated/prisma/index.js";


const comment = new Hono();
const prisma = new PrismaClient();


comment.get('/postComments/:id', async (c) => {
  const id = Number(c.req.param('id'));

  try {
    const [comments, totalComments] = await Promise.all([
      prisma.comment.findMany({
        where: {
          postId: id,
        },
        include: {
          author: true,
        },
      }),
      prisma.comment.count({
        where: {
          postId: id,
        },
      }),
    ]);

    return c.json({ comments, totalComments }, 200);
  } catch (error) {
    console.error(error);
    return c.json({ error: "Error fetching comments" }, 500);
  }
});


comment.post('/addComment',async(c) =>{
    const {postId,content,authorId} = await c.req.json();

    try {
        const newComment = await prisma.comment.create({
            data:{
                content,
                postId,
                authorId
            }
        })

        return c.json(newComment,201);
    } catch (error) {
        return c.json({ error: 'Error adding comment' }, 500);
    }
})

comment.delete('/deleteComment/:id', async(c) =>{
    const id = c.req.param('id');

    try {
        await prisma.comment.delete({
            where:{
                id:Number(id)
            }
        })

        return c.json({message:'Comment deleted successfully'},200)
    } catch (error) {
        return c.json({error : 'Error deleting comment'},500)
    }
})


export default comment;