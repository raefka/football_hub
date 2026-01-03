import { Hono } from "hono";
import { PrismaClient, Status } from "../../generated/prisma/index.js";


const post = new Hono();
const prisma = new PrismaClient();

post.post('/addpost',async (c) =>{
    const {content,image,authorId} = await c.req.json();

    try {
        await prisma.post.create({
            data:{
                content,
                image,
                authorId
            }
        });

        return c.json({message: "Post created successfully"}, 201);
    } catch (error) {
        return c.json({message: "Error creating post"}, 500);
    }
});

post.put('/updatePost/:id',async(c) =>{
    const id = c.req.param('id');
    const {content,image} = await c.req.json();

    try {
        const updatePost = await prisma.post.update({
            where:{id:parseInt(id)},
            data:{
                content,
                image
            }
        });

        return c.json({message: "Post updated successfully", post: updatePost}, 200);
    } catch (error) {
        return c.json({message: "Error updating post"}, 500);
    }
});

post.delete('/deletePost/:id',async(c) =>{
    const id = c.req.param('id');

    try {
        await prisma.post.delete({
            where:{id:parseInt(id)}
        });
        return c.json({message: "Post deleted successfully"}, 200);
    } catch (error) {
        return c.json({message: "Error deleting post"}, 500);
    }
});

post.get('/pendingPosts',async (c) =>{
    try {
        const pendingPosts = await prisma.post.findMany({
            where: {
                status:'pending'
            }
        });

        return c.json(pendingPosts,200);
    } catch (error) {
        return c.json({message: "Error fetching pending posts"}, 500);
    }
});

post.get('/acceptedPosts/:cursor' ,async (c) =>{
    const cursor = parseInt(c.req.param('cursor'));
    try {
        const acceptedPosts = await prisma.post.findMany({
            skip:cursor,
            take:3,
            where: {
                status:'accepted'
            },
            include:{
                author:true
            }
        });

        const post = acceptedPosts[acceptedPosts.length - 1];
        const nextCursor = post?.id || null;
        const hasMore = acceptedPosts.length === 3;

        return c.json({acceptedPosts,nextCursor,hasMore},200);
    } catch (error) {
        return c.json({message: "Error fetching accepted posts"}, 500);
    }
});

post.get('/ownPosts/:id/:cursor' , async(c) =>{
    const id = c.req.param('id');
    const cursor = parseInt(c.req.param('cursor'));
    const pageSize = 5;


    try {
        const ownedPosts = await prisma.post.findMany({
            skip:(cursor -1) * pageSize,
            take:3,
            where:{
                authorId:parseInt(id)
            }
        });

        const totalPages = Math.ceil(await prisma.post.count() / pageSize);

     return c.json({
        ownedPosts,
        totalPages,
     },200);
    } catch (error) {
        return c.json({message: "Error fetching own posts"}, 500);
    }
});

post.get('allposts/:page', async (c) =>{
   const page =  parseInt(c.req.param('page'));
   const pageSize = 4;

   try {
     const posts = await prisma.post.findMany({
        skip: (page - 1) * pageSize,
        take:pageSize,
        include:{
            author:true
        }
     });

     const totalPages = Math.ceil(await prisma.post.count() / pageSize);

     return c.json({
        posts,
        totalPages,
     },200);
   } catch (error) {
     return c.json({message: "Error fetching all posts"}, 500);
   }
})


post.get('/postsInfo', async(c) =>{
    try {
        const acceptedPostsCount = await prisma.post.count({
            where:{
                status:'accepted'
            }
        });

        const pendingPostsCount = await prisma.post.count({
            where:{
                status:'pending'
            }
        });

        const RedusedPostsCount = await prisma.post.count({
            where:{
                status:'refused'
            }
        });

          return c.json({
            acceptedPostsCount,
            pendingPostsCount,
            RedusedPostsCount
          },200);

    } catch (error) {
        return c.json({message:"Error fetching psots info data"},500);
    }
})

post.patch('/patchPostStatus/:id', async (c) => {
  const status = c.req.query('status');
  const id = Number(c.req.param('id'));

  if (!status) {
    return c.json({ message: "Status is required" }, 400);
  }

  if (!Object.values(Status).includes(status as Status)) {
    return c.json(
      { message: "Invalid status. Use pending, accepted, or refused." },
      400
    );
  }

  try {
    await prisma.post.update({
      where: { id },
      data: {
        status: status as Status,
      },
    });

    return c.json({ message: "Post status updated successfully" }, 200);
  } catch (error) {
    return c.json({ message: "Failed to update post status" }, 500);
  }
});

export default post;