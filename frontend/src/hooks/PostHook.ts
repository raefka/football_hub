import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query"
import axios from "axios"
import toast from "react-hot-toast";
import type { PostsResponse } from "types/post.type";

export function useAiMutation({setMessages}: {setMessages: React.Dispatch<React.SetStateAction<{ role: 'user' | 'ai'; text: string }[]>>}) {
    const mutation = useMutation({
        mutationFn: async (prompt: string) => {
          const res = await axios.post(
            'http://localhost:4000/chat/api/ask',
            { prompt }, 
            {
              withCredentials: true,
              headers: {
                'Content-Type': 'application/json',
              },
            }
          )
          return res.data
        },
        onSuccess: (data) => {
          let aiResponse = ''
          if (Array.isArray(data) && data[0]?.generated_text) {
            aiResponse = data[0].generated_text
          } else if (data?.generated_text) {
            aiResponse = data.generated_text
          } else {
            aiResponse = JSON.stringify(data)
          }
          setMessages((prev) => [...prev, { role: 'ai', text: aiResponse }])
        },
        onError: (error) => {
          console.error('Error:', error)
          setMessages((prev) => [...prev, { role: 'ai', text: 'Sorry, there was an error processing your request.' }])
        },
      });

      return mutation;
}

export function usePosts(page: number) {
    const {
    data: postsData,
    isLoading: postsLoading,
    error: postsError,
  } = useQuery({
    queryKey: ["posts", page],
    queryFn: async ({ queryKey }) => {
      const currentPage = queryKey[1];
      const response = await axios.get(
        `http://localhost:4000/posts/allposts/${currentPage}`
      );
      return response.data as PostsResponse;
    },
  });

    return { postsData, postsLoading, postsError };
}

export function usePostsByPagination() {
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

        return { data, fetchNextPage, hasNextPage };
}

export function useRefusePost(id:number){
  return useMutation({
      mutationFn: async()  =>{
        const response = await axios.patch(`http://localhost:4000/posts/patchPostStatus/${id}?status=refused`);
        return response.data;
      },onSuccess:() =>{
        toast.success("Post refused successfully");
      },onError:() =>{
        toast.error("Error refusing post");
      }
    });
}

export function useAcceptPost(id:number){
  return useMutation({
      mutationFn: async()  =>{
        const response = await axios.patch(`http://localhost:4000/posts/patchPostStatus/${id}?status=accepted`);
        return response.data;
      },onSuccess:() =>{
        toast.success("Post accepted successfully");
      },onError:() =>{
        toast.error("Error accepting post");
      }
    });
}


export function useOwnPosts(id:number, page:number) {
  return useQuery({
    queryKey: ["posts", page],
    queryFn: async ({ queryKey }) => {
      const currentPage = queryKey[1];
      const response = await axios.get(
        `http://localhost:4000/posts/ownPosts/${id}/${currentPage}`
      );
      return response.data;
    },
  });
}