import { Component } from "@/components/luma-spin";
import CreatePost from "@/components/shared/CreatePost";
import Friends from "@/components/shared/Friends";
import Navbar from "@/components/shared/Navbar";
import Post from "@/components/shared/Post";
import PostSkeleton from "@/components/shared/PostSkeleton";
import Sidebar from "@/components/shared/Sidebar";
import UserInfo from "@/components/shared/UserInfo";
import { usePostsByPagination } from "@/hooks/PostHook";
import { isAuthenticated } from "@/lib/utils";
import { createFileRoute } from "@tanstack/react-router";
import InfiniteScroll from "react-infinite-scroll-component";
import type { user } from "types/user.type";

type PostProps = {
  id: number;
  content: string;
  image?: string;
  author: user;
  created_At: string;
  status: string;
};

export const Route = createFileRoute("/posts")({
  loader: () => isAuthenticated(),
  component: RouteComponent,
});

function RouteComponent() {
  const { data, fetchNextPage, hasNextPage } = usePostsByPagination();
  const posts = data?.pages.flatMap((page) => page.acceptedPosts) || [];

  if (!data) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <Component />
      </div>
    );
  }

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
              loader={<PostSkeleton />}
              endMessage={
                <p className="text-center font-semibold text-slate-400">
                  No more posts to load.
                </p>
              }
            >
              <div className="flex flex-col gap-4">
                {posts.map((post: PostProps) => (
                  <Post {...post} key={post.id} />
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
