import { Heart } from 'lucide-react'
import { UserStore } from '../../../stores/UserStore';
import axios from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const Likes = ({ postId }: { postId: number }) => {
     const { currentUser } = UserStore((state) => state);
     
     const {data} = useQuery({
        queryKey: ['likes', postId, currentUser.id],
        queryFn: async () => {
            const response= await axios.get(`http://localhost:4000/likes/getLikes/${postId}?likerId=${currentUser.id}`, { withCredentials: true });
            return response.data;
        }});

        const isLiked = data?.isLiked;
        const totalLikes = data?.totalLikes;

    const queryClient = useQueryClient();
    const likeMutation = useMutation({
        mutationFn:async ({postId, currentUserId}:{postId: number, currentUserId: number}) =>{
            const response = await axios.post(`http://localhost:4000/likes/addLike/${postId}?likerId=${currentUserId}`, { withCredentials: true });
            return response.data;
        },
        onSuccess: (data) =>{
            queryClient.invalidateQueries({ queryKey: ['likes', postId, currentUser.id] });
            toast.success("Post liked");
        },onError: () =>{
            toast.error("Error liking post");
        }
    })

  return (
    <div className="flex items-center gap-1">
          <Heart className={cn(isLiked ? "fill-red-500" : "fill-white", "size-6 stroke-black cursor-pointer")} onClick={()=> likeMutation.mutate({postId, currentUserId: currentUser.id})}/>
          <span className="text-black font-Smooch text-lg">{totalLikes} Likes</span>
        </div>
  )
}

export default Likes