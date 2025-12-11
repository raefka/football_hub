import { useInfiniteQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";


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
        queryKey: ["votes"],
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


export function useExpiration ({pollId}: {pollId:number}) {
  const expirationMutation = useMutation({
    mutationFn: async () => {
      const response = await axios.patch(
        `http://localhost:4000/polls/expirePoll/${pollId}`,
        { withCredentials: true }
      );
      return response.data;
    },
    onSuccess:() =>{
      toast.success("Poll expired successfully");
    },
    onError:()=>{
      toast.error('Error expiring poll');
    }
  });

  return expirationMutation;
}