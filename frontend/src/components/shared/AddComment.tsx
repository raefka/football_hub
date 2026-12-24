import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { UserStore } from "../../../stores/UserStore";
import toast from "react-hot-toast";
import { useAddComment } from "@/hooks/CommentHook";
import { Loader2, Send } from "lucide-react";

const AddComment = ({ postId }: { postId: number }) => {
  const [content, setContent] = useState("");
  const { currentUser } = UserStore((state) => state);

  const CommentMutation = useAddComment({ setContent });

  const handleAddComment = () => {
    if (!content.trim()) {
      toast.error("Comment cannot be empty");
      return;
    }

    CommentMutation.mutate({
      postId,
      content,
      authorId: currentUser.id,
    });
  };

  return (
    <form
      className="flex max-w-full items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        handleAddComment();
      }}
    >
      <img
        src={currentUser?.image || "/loginimage.jpg"}
        alt="profile"
        className="hidden size-10 shrink-0 rounded-full object-cover ring-2 ring-[#EAF8D8] sm:block"
      />
      <Input
        type="text"
        placeholder="Add a comment..."
        className="h-12 flex-1 rounded-2xl border-slate-200 bg-slate-50/60 px-4 text-[15px] placeholder:text-slate-400 focus-visible:border-emerald-500 focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-emerald-500/15"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <Button
        type="submit"
        className="group h-12 shrink-0 rounded-2xl bg-[#0A110D] px-4 text-sm font-bold text-white hover:bg-emerald-600 disabled:opacity-50"
        disabled={CommentMutation.isPending || content.length < 8}
      >
        {CommentMutation.isPending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <>
            <span className="hidden sm:inline">Add comment</span>
            <span className="sm:hidden">Add</span>
            <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </Button>
    </form>
  );
};

export default AddComment;
