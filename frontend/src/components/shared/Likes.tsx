import { Heart } from "lucide-react";
import { UserStore } from "../../../stores/UserStore";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

const Likes = ({ postId }: { postId: number }) => {
  const { currentUser } = UserStore((state) => state);

  const { data } = useQuery({
    queryKey: ["likes", postId, currentUser.id],
    queryFn: async () => {
      const response = await axios.get(
        `http://localhost:4000/likes/getLikes/${postId}?likerId=${currentUser.id}`,
        { withCredentials: true }
      );
      return response.data;
    },
  });

  const isLiked = data?.isLiked;
  const totalLikes = data?.totalLikes ?? 0;

  const queryClient = useQueryClient();
  const likeMutation = useMutation({
    mutationFn: async ({
      postId,
      currentUserId,
    }: {
      postId: number;
      currentUserId: number;
    }) => {
      const response = await axios.post(
        `http://localhost:4000/likes/addLike/${postId}?likerId=${currentUserId}`,
        { withCredentials: true }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["likes", postId, currentUser.id],
      });
      toast.success("Post liked");
    },
    onError: () => {
      toast.error("Error liking post");
    },
  });

  return (
    <button
      type="button"
      disabled={likeMutation.isPending}
      aria-pressed={Boolean(isLiked)}
      onClick={() =>
        likeMutation.mutate({ postId, currentUserId: currentUser.id })
      }
      className={cn(
        "group/like inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-all duration-200 active:scale-95 disabled:opacity-60",
        isLiked
          ? "border-red-200 bg-red-50 text-red-600"
          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
      )}
    >
      <Heart
        className={cn(
          "size-4 transition-transform duration-200",
          isLiked ? "fill-red-500 text-red-500" : "group-hover/like:scale-110"
        )}
      />
      {totalLikes} {totalLikes === 1 ? "Like" : "Likes"}
    </button>
  );
};

export default Likes;
