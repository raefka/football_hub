import {  type formSchema } from "@/components/shared/AddPoll";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { UserStore } from "../../stores/UserStore";
import type z from "zod";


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
  const queryClient = useQueryClient();
  const expirationMutation = useMutation({
    mutationFn: async () => {
      const response = await axios.patch(
        `http://localhost:4000/polls/expirePoll/${pollId}`,
        {},
        { withCredentials: true }
      );
      return response.data;
    },
    onSuccess:() =>{
      queryClient.invalidateQueries({ queryKey: ['polls'] });
      queryClient.invalidateQueries({ queryKey: ['votes'] });
      toast.success("Poll expired successfully");
    },
    onError:()=>{
      toast.error('Error expiring poll');
    }
  });

  return expirationMutation;
}

export function useDeletePoll ({pollId}: {pollId:number}) {
   const queryClient = useQueryClient();
  const deletePollMutation = useMutation({
    mutationFn: async () =>{
      const response = await axios.delete(`http://localhost:4000/polls/deletePoll/${pollId}`, { withCredentials: true });

      return response.data;
    },
    onSuccess:()=>{
      queryClient.invalidateQueries({ queryKey: ['polls'] });
      queryClient.invalidateQueries({ queryKey: ['votes'] });
      toast.success('Poll deleted successfully');
    },
    onError:()=>{
      toast.error('Error deleting poll');
    }
  });

  return deletePollMutation;
};


export function useAddPoll (){
  const {currentUser} = UserStore((state) => state);
  const queryClient = useQueryClient();
  return useMutation({
        mutationFn: async (Data: z.infer<typeof formSchema>) => {
          const options = [Data.option1, Data.option2, Data.option3];
          const authorId = currentUser.id;
          const res = await axios.post(
            "http://localhost:4000/polls/addPoll",
            {content: Data.content, options, authorId},
            { withCredentials: true }
          );
          return res.data;
        },
    
        onSuccess: () => {
          toast.success("Poll added successfully");
          queryClient.invalidateQueries({ queryKey: ["polls"] });
          queryClient.invalidateQueries({ queryKey: ["votes"] });
        },
        onError: () => {
          toast.error("error adding poll");
        },
      });
}


