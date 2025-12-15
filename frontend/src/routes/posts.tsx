import CreatePost from "@/components/shared/CreatePost";
import Friends from "@/components/shared/Friends";
import Navbar from "@/components/shared/Navbar";
import Post from "@/components/shared/Post";
import Sidebar from "@/components/shared/Sidebar";
import UserInfo from "@/components/shared/UserInfo";
import { isAuthenticated } from "@/lib/utils";
import { useInfiniteQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import axios from "axios";
import InfiniteScroll from "react-infinite-scroll-component";
import type { user } from "types/user.type";


type PostProps = {
    id:number;
    content:string;
    image?:string;
    author:user;
    created_At:string;
    status:string;
}

export const Route = createFileRoute("/posts")({
  loader: () => isAuthenticated(),
  component: RouteComponent,
});

function RouteComponent() {
  const { data, fetchNextPage, hasNextPage } = useInfiniteQuery({
    queryKey: ["AcceptedPosts"],
    queryFn: async ({ pageParam = 0 }) => {
      const res = await axios.get(
        `http://localhost:4000/posts/acceptedPosts/${pageParam}`,
        { withCredentials: true }
      );
      return res.data;
    },
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    initialPageParam: 0,
  });

  const posts = data?.pages.flatMap((page) => page.acceptedPosts) || [];

  return (
    <div className="bg-slate-50 flex flex-col gap-5">
      <Navbar />
      <div className="flex gap-5 w-full">
        <Sidebar />
        <div className="flex-1 max-w-6xl  flex gap-3">
          <UserInfo />

          <div className="flex flex-col gap-3 max-w-2xl flex-1">
            <CreatePost />

            <InfiniteScroll
              dataLength={posts.length}
              next={() => fetchNextPage()}
              hasMore={Boolean(hasNextPage)}
              loader={
                <p className="text-center font-semibold text-slate-500">
                  Loading more posts...
                </p>
              }
              endMessage={
                <p className="text-center font-semibold text-slate-400">
                  No more posts to load.
                </p>
              }
            >
              <div className="flex flex-col gap-4">
                {posts.map((post: PostProps) => (
                  <Post
                    {...post} key={post.id}
                  />
                ))}
              </div>
            </InfiniteScroll>
          </div>

          <Friends />
        </div>
      </div>
    </div>
  );
}
