import AddPoll from "@/components/shared/AddPoll";
import Friends from "@/components/shared/Friends";
import Navbar from "@/components/shared/Navbar";
import Sidebar from "@/components/shared/Sidebar";
import UserInfo from "@/components/shared/UserInfo";

import { createFileRoute } from "@tanstack/react-router";
import InfiniteScroll from "react-infinite-scroll-component";

import PollCard from "@/components/shared/PollCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePolls, useVotes } from "@/hooks/PollHook";
import { isAuthenticated } from "@/lib/utils";

export const Route = createFileRoute("/polls")({
  loader: () => isAuthenticated(),
  component: RouteComponent,
});

function RouteComponent() {
  const {data, fetchNextPage, hasNextPage } = usePolls();
  const polls = data?.pages.flatMap((page) => page.polls) || [];
  const {VotesData, fetchNextVotesPage, hasMoreVotes } = useVotes();
  const votes = VotesData?.pages.flatMap((page) => page.polls) || [];
  console.log(VotesData)

  return (
    <div className="bg-slate-50 flex flex-col gap-5">
      <Navbar />

      <div className="flex gap-5 w-full">
        <Sidebar />

        <div className="flex-1 flex gap-3 max-w-6xl ">
          <UserInfo />

          <div className="flex flex-col gap-3 w-full lg:w-1/2 ">
            <div className="flex justify-between">
              <span className="font-bold text-2xl">Polls</span>
              <AddPoll />
            </div>

            <Tabs defaultValue="Existing polls" className="max-w-1/2">
              <TabsList>
                <TabsTrigger value="Existing polls">Existing polls</TabsTrigger>
                <TabsTrigger value="Finished polls">Finished polls</TabsTrigger>
              </TabsList>
              <TabsContent value="Existing polls">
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
                  <div className="flex flex-col gap-4 w-full">
                    {polls.map((poll) => (
                      <PollCard
                        key={poll.id}
                        {...poll}
                      />
                    ))}
                  </div>
                </InfiniteScroll>
              </TabsContent>
              <TabsContent value="Finished polls">
                <InfiniteScroll
                  dataLength={votes.length}
                  next={() => fetchNextVotesPage()}
                  hasMore={Boolean(hasMoreVotes)}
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
                    {votes.map((vote) => (
                      <PollCard
                        key={vote.id}
                        {...vote}
                      />
                    ))}
                  </div>
                </InfiniteScroll>
              </TabsContent>
            </Tabs>
          </div>

          <Friends />
        </div>
      </div>
    </div>
  );
}
