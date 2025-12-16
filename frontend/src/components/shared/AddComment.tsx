import { useState } from "react";
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { UserStore } from "../../../stores/UserStore";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

const AddComment = ({postId}:{postId:number}) => {
  const [content,setContent] = useState("");
  const { currentUser } = UserStore((state) => state);

  const CommentMutation = useMutation({
    mutationFn:async({postId, content, authorId}:{postId:number, content:string, authorId:number}) =>{
        const response = await axios.post(`http://localhost:4000/comments/addComment`, {postId, content, authorId}, { withCredentials: true });
        return response.data;
    },onSuccess: () =>{
      toast.success("Comment added successfully");
        setContent("");
    },onError:() =>{
      toast.error("Error adding comment");
    }
  });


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
    <div className='max-w-full flex gap-2 items-center'>
        <Input type="text" placeholder='Add a comment...' className='flex-2 h-10' onChange={(e) => setContent(e.target.value)}/>
        <Button className="bg-green-500 p-2 rounded-2xl text-white " onClick={handleAddComment} disabled={CommentMutation.isPending || content.length < 8}>Add comment</Button>
    </div>
  )
}

export default AddComment