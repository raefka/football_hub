import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ReceiptText } from "lucide-react";
import type { Post } from "types/post.type";
import { Label } from "../ui/label";
import { formatDate } from "@/lib/utils";
import { Button } from "@react-email/components";
import { useAcceptPost, useRefusePost } from "@/hooks/PostHook";

const PostInfo = ({ id, content, image, created_At, status, author }: Post) => {
  const refuseMutation = useRefusePost(id);
  

  const AcceptMutation = useAcceptPost(id);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100"
          aria-label="Review post"
        >
          <ReceiptText className="size-4" />
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Post Info</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-5">
          <div className="flex w-full h-[250px] gap-3">
            {image ? (
              <img
                src={image}
                alt="Post image"
                className="max-w-1/3 h-[150px] rounded-2xl"
              />
            ) : (
              <span className="w-1/3 ">No Image Provided</span>
            )}
            <div className="flex flex-col gap-1">
              <Label>Content :</Label>
              <p className="text-justify">{content}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Label>Created At :</Label>
            <p>{formatDate(created_At)}</p>
          </div>
          <div className="flex items-center gap-1">
            <Label>Status :</Label>
            {status === "pending" ? (
              <span className="bg-orange-400 p-2 rounded-2xl text-white font-bold text-lg">
                {status} ...
              </span>
            ) : status === "accepted" ? (
              <span className="bg-green-400 p-2 rounded-2xl text-white font-bold text-lg">{status}</span>
            ) : (
              <span className="bg-red-400 p-2 rounded-2xl text-white font-bold text-lg">{status}</span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <Label>Author :</Label>
            <div className="flex gap-2 items-center">
              <img
                src={author.image || "/loginimage.jpg"}
                alt="Author image"
                className="rounded-full size-9"
              />
              <p>
                {author.first_Name} {author.last_Name}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-end justify-end gap-2">
            <Button className="p-3 bg-red-500 rounded-2xl text-white hover:bg-red-600" onClick={() =>refuseMutation.mutate()} aria-disabled={refuseMutation.isPending}>Refuse</Button>
            <Button className="p-3 bg-green-500  rounded-2xl text-white hover:bg-green-600 " onClick={() =>AcceptMutation.mutate()} aria-disabled={AcceptMutation.isPending}>Accept</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PostInfo;
