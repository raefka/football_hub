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
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

const PostInfo = ({ id, content, image, created_At, status, author }: Post) => {
  const refuseMutation = useMutation({
    mutationFn: async()  =>{
      const response = await axios.patch(`http://localhost:4000/posts/patchPostStatus/${id}?status=refused`);
      return response.data;
    },onSuccess:() =>{
      toast.success("Post refused successfully");
    },onError:() =>{
      toast.error("Error refusing post");
    }
  });
  

  const AcceptMutation = useMutation({
    mutationFn: async()  =>{
      const response = await axios.patch(`http://localhost:4000/posts/patchPostStatus/${id}?status=accepted`);
      return response.data;
    },onSuccess:() =>{
      toast.success("Post accepted successfully");
    },onError:() =>{
      toast.error("Error accepting post");
    }
  });

  return (
    <Dialog>
      <DialogTrigger>
        <ReceiptText className="bg-blue-500 p-2 stroke-white rounded-2xl size-9" />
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
              <span className="bg-orange-400 p-2 rounded-2xl text-white">
                {status} ...
              </span>
            ) : status === "accepted" ? (
              <span className="bg-green-400 p-2 rounded-2xl">{status}</span>
            ) : (
              <span className="bg-red-400 p-2 rounded-2xl">{status}</span>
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
