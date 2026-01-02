import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type React from "react";
import toast from "react-hot-toast";

export function useAddComment({setContent}: {setContent: React.Dispatch<React.SetStateAction<string>>}) {
  const queryClient =  useQueryClient();
    return useMutation({
    mutationFn:async({postId, content, authorId}:{postId:number, content:string, authorId:number}) =>{
        const response = await axios.post(`http://localhost:4000/comments/addComment`, {postId, content, authorId}, { withCredentials: true });
        return response.data;
    },onSuccess: (variables) =>{
      toast.success("Comment added successfully");
      queryClient.invalidateQueries({queryKey: ["comments", variables.postId]});
      setContent("");
    },onError:() =>{
      toast.error("Error adding comment");
    }
  });
};


export function useComments(postId:number) {
   return useQuery({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const response = await axios.get(
        `http://localhost:4000/comments/postComments/${postId}`,
        { withCredentials: true }
      );
      return response.data;
    },
  });
}