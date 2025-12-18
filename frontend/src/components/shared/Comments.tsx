import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MessageCircle } from "lucide-react";
import AddComment from "./AddComment";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Comment from "./Comment";

const Comments = ({ postId }: { postId: number }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const response = await axios.get(
        `http://localhost:4000/comments/postComments/${postId}`,
        { withCredentials: true }
      );
      return response.data;
    },
  });

  const comments = data.comments || [];
  if (isLoading) {
    return <div>Loading comments...</div>;
  }
  if (isError) {
    return <div>Error loading comments</div>;
  }

  return (
    <Dialog>
      <DialogTrigger>
        <div className="flex itms-center gap-1 cursor-pointer">
          <MessageCircle />
          <span className="font-Smooch text-lg"> Comments</span>
        </div>
      </DialogTrigger>
      <DialogContent className="max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Comments</DialogTitle>
        </DialogHeader>
        <AddComment postId={postId} />
        <div className="flex-1 flex flex-col gap-5 overflow-y-auto scrollbar-thin ">
          {comments.map((comment: Comment) => (
            <Comment key={comment.id} {...comment} />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Comments;
