import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";


export function usePolls () {
    const { data, fetchNextPage, hasNextPage } = useInfiniteQuery({
        queryKey: ["polls"],
        queryFn: async ({ pageParam = 0 }) => {
          const res = await axios.get(
            `http://localhost:4000/polls/getPolls/${pageParam}`,
            { withCredentials: true }
          );
          return res.data;
        },
        getNextPageParam: (lastPage) => lastPage.nextCursor,
        initialPageParam: 0,
      });
      return { data, fetchNextPage, hasNextPage };
}

export function useVotes () {
    const { data:VotesData, fetchNextPage: fetchNextVotesPage, hasNextPage: hasMoreVotes } = useInfiniteQuery({
        queryKey: ["polls"],
        queryFn: async ({ pageParam = 0 }) => {
          const res = await axios.get(
            `http://localhost:4000/polls/getVotes/${pageParam}`,
            { withCredentials: true }
          );
          return res.data;
        },
        getNextPageParam: (lastPage) => lastPage.nextCursor,
        initialPageParam: 0,
      });
        return { VotesData, fetchNextVotesPage, hasMoreVotes };
}