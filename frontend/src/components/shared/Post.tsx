import { Clock3 } from "lucide-react";
import type { user } from "types/user.type";
import { formatDate } from "@/lib/utils";
import Comments from "./Comments";
import Likes from "./Likes";

type PostProps = {
  id: number;
  content: string;
  image?: string;
  author: user;
  created_At: string;
  status: string;
};

const Post = ({ id, content, image, author, created_At }: PostProps) => {
  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-46px_rgba(5,46,22,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-[0_28px_70px_-36px_rgba(5,46,22,0.35)] sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={author.image || "/loginimage.jpg"}
            alt={`${author.first_Name} ${author.last_Name}`}
            className="size-11 shrink-0 rounded-full object-cover ring-2 ring-[#EAF8D8]"
          />
          <div className="min-w-0">
            <p className="truncate font-Smooch text-lg font-bold leading-tight">
              {author.first_Name} {author.last_Name}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
              <Clock3 className="size-3.5" />
              {formatDate(created_At)}
            </p>
          </div>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Fan post
        </span>
      </div>

      <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed text-slate-700">
        {content}
      </p>

      {image && (
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
          <img
            src={image}
            alt="Post attachment"
            className="max-h-[440px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2">
          <Likes postId={id} />
          <Comments postId={id} />
        </div>
      </div>
    </article>
  );
};

export default Post;
