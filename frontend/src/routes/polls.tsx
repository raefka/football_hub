import AddPoll from "@/components/shared/AddPoll";
import Friends from "@/components/shared/Friends";
import Navbar from "@/components/shared/Navbar";
import Sidebar from "@/components/shared/Sidebar";
import UserInfo from "@/components/shared/UserInfo";

import { useInfiniteQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import InfiniteScroll from "react-infinite-scroll-component";

import axios from "axios";
import PollCard from "@/components/shared/PollCard";

export const Route = createFileRoute("/polls")({
  component: RouteComponent,
});

function RouteComponent() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: ["polls"],
    queryFn: async ({ pageParam = 0 }) => {
      const res = await axios.get(
        `http://localhost:4000/polls/getPoll/${pageParam}`,
        { withCredentials: true }
      );
      return res.data;
    },
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    initialPageParam: 0
  });

  const polls = data?.pages.flatMap((page) => page.polls) || [];

  return (
    <div className="bg-slate-50 flex flex-col gap-5">
      <Navbar />

      <div className="flex gap-5 w-full">
        <Sidebar />

        <div className="flex-1 flex gap-3">
          <UserInfo />

          <div className="flex flex-col gap-3">
            <div className="flex justify-between">
              <span className="font-bold text-2xl">Polls</span>
              <AddPoll />
            </div>

            <InfiniteScroll
              dataLength={polls.length}
              next={() => fetchNextPage()}
              hasMore={Boolean(hasNextPage)}
              loader={
                <p className="text-center font-semibold text-slate-500">
                  Loading more polls...
                </p>
              }
              endMessage={
                <p className="text-center font-semibold text-slate-400">
                  No more polls to load.
                </p>
              }
            >
              <div className="flex flex-col gap-4">
                {polls.map((poll: any) => (
                  <PollCard
                    key={poll.id}
                    created_At={poll.created_At}
                    content={poll.description}
                    options={poll.options}
                    pollId={poll.id}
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
