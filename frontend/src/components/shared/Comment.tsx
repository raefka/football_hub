import { formatDate } from "@/lib/utils";
import type { user } from "types/user.type";

type Comment = {
  id: number;
  content: string;
  created_At: string;
  postId: number;
  author: user;
};

const Comment = ({ id, content, created_At, postId, author }: Comment) => {
  return (
    <div className="flex gap-2 ">
      <img
        src={author.image || "/loginimage.jpg"}
        alt="image"
        className="size-8 rounded-full"
      />
      <div className="flex flex-col gap-1 items-start">
        <span className="font-semibold">
          {author.first_Name} {author.last_Name}
        </span>
        <p className="w-fit bg-slate-200 p-2 rounded-2xl">{content}</p>
        <span>{formatDate(created_At)}</span>
      </div>
    </div>
  );
};

export default Comment;
