import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MessageCircle } from "lucide-react";
import AddComment from "./AddComment";
import Comment from "./Comment";
import { useComments } from "@/hooks/CommentHook";

const Comments = ({ postId }: { postId: number }) => {
  const { data, isLoading, isError } = useComments(postId);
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
