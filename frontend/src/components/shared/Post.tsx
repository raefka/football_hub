import type { user } from "types/user.type";
import Comments from "./Comments";
import Likes from "./Likes";
import { formatDate } from "@/lib/utils";

type PostProps = {
    id:number;
    content:string;
    image?:string;
    author:user;
    created_At:string;
    status:string;
}

const Post = ({ id, content, image, author, created_At, status }:PostProps) => {
  return (
    <div className="flex flex-col gap-4 max-w-[650px] h-fit bg-white rounded-3xl p-6 shadow-sm shadow-slate-400 my-2">
      <div className="flex items-center gap-3 ">
        <img
          src={author.image || "/loginimage.jpg"}
          alt="image"
          className="size-9 rounded-full "
        />
        <div className="flex flex-col">
          <span className="font-bold font-Smooch text-xl">{author.first_Name} {author.last_Name}</span>
          <span className="text-md text-slate-400 font-Smooch font-semibold">
            created: {formatDate(created_At)}
          </span>
        </div>
      </div>
      <p className="font-Smooch font-nomral text-justify">
        {content}
      </p>
      <img
        src={image || "/carouselImage2.jpg"}
        alt="image"
        className="rounded-3xl w-full h-[350px] object-fill"
      />
      <div className="flex itmes-center gap-7 ml-5">
        <Likes postId={id} />
        <Comments postId={id} />
      </div>
    </div>
  );
};

export default Post;
