import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useComments } from "@/hooks/CommentHook";
import { Loader2, MessageCircle } from "lucide-react";
import type { user } from "types/user.type";
import AddComment from "./AddComment";
import Comment from "./Comment";

type CommentItem = {
  id: number;
  content: string;
  created_At: string;
  postId: number;
  author: user;
};

const Comments = ({ postId }: { postId: number }) => {
  const { data, isLoading, isError } = useComments(postId);
  const comments = data?.comments || [];
  const totalComments = data?.totalComments || 0;

  if (isLoading) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-semibold text-slate-400">
        <Loader2 className="size-4 animate-spin" />
        Comments
      </span>
    );
  }

  if (isError) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-sm font-semibold text-red-600">
        <MessageCircle className="size-4" />
        Comments unavailable
      </span>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-semibold text-slate-600 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
        >
          <MessageCircle className="size-4" />
          {totalComments} {totalComments === 1 ? "Comment" : "Comments"}
        </button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[85vh] w-[calc(100%-2rem)] max-w-lg flex-col gap-4 rounded-[2rem] border-slate-200 bg-white p-6 shadow-[0_30px_80px_-40px_rgba(5,46,22,0.45)]">
        <DialogHeader className="text-left">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700">
            <MessageCircle className="size-3" />
            Match thread
          </span>
          <DialogTitle className="mt-1 pr-8 font-Smooch text-2xl font-extrabold tracking-tight">
            Comments
          </DialogTitle>
        </DialogHeader>
        <AddComment postId={postId} />
        <div className="flex flex-1 flex-col gap-4 overflow-y-auto pr-1 scrollbar-thin">
          {comments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-10 text-center">
              <p className="font-Smooch text-lg font-bold text-slate-700">
                No comments yet.
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Kick off the debate with the first reply.
              </p>
            </div>
          ) : (
            comments.map((comment: CommentItem) => (
              <Comment key={comment.id} {...comment} />
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Comments;
