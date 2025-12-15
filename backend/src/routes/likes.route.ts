import { Hono } from "hono";
import { PrismaClient } from "../../generated/prisma/index.js";

const likes = new Hono();
const prisma = new PrismaClient();

likes.get("/getLikes/:postId", async (c) => {
  try {
    const postId = Number(c.req.param("postId"));
    const likerId = Number(c.req.query("likerId"));

    if (!postId || !likerId) {
      return c.json({ message: "postId and likerId are required" }, 400);
    }

    const [isLiked, totalLikes] = await Promise.all([
      prisma.like.findFirst({
        where: {
          postId,
          likerId,
        },
      }),
      prisma.like.count({
        where: {
          postId,
        },
      }),
    ]);

    return c.json({
      isLiked: Boolean(isLiked),
      totalLikes,
    });
  } catch (error) {
    console.error(error);
    return c.json({ message: "Internal server error" }, 500);
  }
});

likes.post('/addLike/:postId', async (c) =>{
    try {
        await prisma.like.create({
            data:{
                postId: Number(c.req.param('postId')),
                likerId: Number(c.req.query('likerId'))}
        });

        return c.json({ message: "Like added successfully" });
    } catch (error) {
        return c.json({message:'Failed to add like'},500)
    }
});

likes.delete('/removeLike/:postId', async (c) =>{
    try {
        await prisma.like.deleteMany({
            where: {
                postId: Number(c.req.param('postId')),
                likerId: Number(c.req.query('likerId'))
            }
        });

        return c.json({ message: "Like removed successfully" });
    } catch (error) {
        return c.json({message:'Failed to remove like'},500)
    }
})

export default likes;
