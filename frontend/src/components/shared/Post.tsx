import { Heart, MessageCircle } from "lucide-react";

type PostProps = {
    id:number;
    content:string;
    image?:string;
    authorId:number;
    created_At:string;
    status:string;
}

const Post = ({ id, content, image, authorId, created_At, status }:PostProps) => {
  return (
    <div className="flex flex-col gap-4 max-w-[650px] h-fit bg-white rounded-3xl p-6 shadow-sm shadow-slate-400 my-2">
      <div className="flex items-center gap-3 ">
        <img
          src="/loginimage.jpg"
          alt="image"
          className="size-9 rounded-full "
        />
        <div className="flex flex-col">
          <span className="font-bold font-Smooch text-xl">Raef kacem</span>
          <span className="text-md text-slate-400 font-Smooch font-semibold">
            2 hours ago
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
        <div className="flex itms-center gap-1">
          <Heart className="stroke-red-500 size-6" />
          <span className="text-red-500 font-Smooch text-lg">950 Likes</span>
        </div>

        <div className="flex itms-center gap-1">
          <MessageCircle />
          <span className="font-Smooch text-lg">12 Comments</span>
        </div>
      </div>
    </div>
  );
};

export default Post;
