import { formatDate } from "@/lib/utils";
import type { user } from "types/user.type";

type CommentProps = {
  id: number;
  content: string;
  created_At: string;
  postId: number;
  author: user;
};

const Comment = ({ content, created_At, author }: CommentProps) => {
  return (
    <div className="flex gap-3">
      <img
        src={author.image || "/loginimage.jpg"}
        alt={`${author.first_Name} ${author.last_Name}`}
        className="size-9 shrink-0 rounded-full object-cover ring-2 ring-[#EAF8D8]"
      />
      <div className="flex min-w-0 flex-col items-start gap-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="text-sm font-bold text-slate-900">
            {author.first_Name} {author.last_Name}
          </span>
          <span className="text-[11px] font-semibold text-slate-400">
            {formatDate(created_At)}
          </span>
        </div>
        <p className="w-fit max-w-full whitespace-pre-line rounded-2xl rounded-tl-md border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700">
          {content}
        </p>
      </div>
    </div>
  );
};

export default Comment;
