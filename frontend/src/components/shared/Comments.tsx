import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MessageCircle } from "lucide-react";
import AddComment from "./AddComment";

const Comments = ({postId}:{postId:number}) => {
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
        <AddComment postId={postId}/>
        <div className="flex-1 flex flex-col gap-5 overflow-y-auto scrollbar-thin ">
            <div className="flex gap-2 ">
                <img src="/loginimage.jpg" alt="image" className="size-8 rounded-full"/>
                <div className="flex flex-col gap-1 items-start">
                    <span className="font-semibold">Raef Kacem</span>
                    <p className="w-fit bg-slate-200 p-2 rounded-2xl">wirtz is one of the best players on the world he should play with a more club that had more titles in europe</p>
                    <span>23/20/2025 20:32</span>
                </div>
            </div>

            <div className="flex gap-2 ">
                <img src="/loginimage.jpg" alt="image" className="size-8 rounded-full"/>
                <div className="flex flex-col gap-1 items-start">
                    <span className="font-semibold">Raef Kacem</span>
                    <p className="w-fit bg-slate-200 p-2 rounded-2xl">wirtz is one of the best players on the world he should play with a more club that had more titles in europe</p>
                    <span>23/20/2025 20:32</span>
                </div>
            </div>

            <div className="flex gap-2 ">
                <img src="/loginimage.jpg" alt="image" className="size-8 rounded-full"/>
                <div className="flex flex-col gap-1 items-start">
                    <span className="font-semibold">Raef Kacem</span>
                    <p className="w-fit bg-slate-200 p-2 rounded-2xl">wirtz is one of the best players on the world he should play with a more club that had more titles in europe</p>
                    <span>23/20/2025 20:32</span>
                </div>
            </div>

            <div className="flex gap-2 ">
                <img src="/loginimage.jpg" alt="image" className="size-8 rounded-full"/>
                <div className="flex flex-col gap-1 items-start">
                    <span className="font-semibold">Raef Kacem</span>
                    <p className="w-fit bg-slate-200 p-2 rounded-2xl">wirtz is one of the best players on the world he should play with a more club that had more titles in europe</p>
                    <span>23/20/2025 20:32</span>
                </div>
            </div>

            <div className="flex gap-2 ">
                <img src="/loginimage.jpg" alt="image" className="size-8 rounded-full"/>
                <div className="flex flex-col gap-1 items-start">
                    <span className="font-semibold">Raef Kacem</span>
                    <p className="w-fit bg-slate-200 p-2 rounded-2xl">wirtz is one of the best players on the world he should play with a more club that had more titles in europe</p>
                    <span>23/20/2025 20:32</span>
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Comments;
