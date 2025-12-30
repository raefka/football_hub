import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

export function useAddComment({setContent}: {setContent: (content: string) => void}) {
    return useMutation({
    mutationFn:async({postId, content, authorId}:{postId:number, content:string, authorId:number}) =>{
        const response = await axios.post(`http://localhost:4000/comments/addComment`, {postId, content, authorId}, { withCredentials: true });
        return response.data;
    },onSuccess: () =>{
      toast.success("Comment added successfully");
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