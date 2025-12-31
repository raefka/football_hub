import { useState } from "react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import UploadWidget from "../uploadWidget";
import { UserStore } from "../../../stores/UserStore";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

const CreatePost = () => {
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const { currentUser } = UserStore((state) => state);

  const addPostMutation = useMutation({
    mutationFn: async (newPost: { content: string; image?: string; authorId: number }) => {
      const res = await axios.post(
        "http://localhost:4000/posts/addpost",
        newPost,
        { withCredentials: true }
      );
      return res.data;
    },

    onSuccess: () => {
      toast.success("Post created successfully, wait now until admin validation!");
      setContent("");
      setImage("");
    },

    onError: (error: any) => {
      console.error(error);
      toast.error("Error creating post");
    },
  });

  const handleAddPost = () => {
    if (!content.trim()) {
      toast.error("Post content cannot be empty");
      return;
    }

    addPostMutation.mutate({
      content,
      image,
      authorId: currentUser.id,
    });
  };

  return (
    <div className="flex flex-col gap-4  max-w-[650px]  h-fit bg-white rounded-3xl p-6 shadow-sm shadow-slate-400 my-2">
      <span className="font-bold text-shadow text-2xl">Create a post</span>

      <div className="flex gap-3 w-full">
        <img
          src={currentUser?.image || "/loginimage.jpg"}
          alt="profile"
          className="size-9 rounded-full"
        />
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind?"
          className="border border-slate-300 rounded-md p-2 w-full"
        />
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <UploadWidget
            uwConfig={{
              multiple: false,
              cloudName: "dxurkrqmb",
              uploadPreset: "anihub",
            }}
            setImage={setImage}
            type="one"
          />
          {image && (
            <img
              src={image}
              alt="uploaded"
              className="size-24 rounded-xl object-cover"
            />
          )}
        </div>

        <Button
          onClick={handleAddPost}
          disabled={addPostMutation.isPending || !content.trim()}
          className="p-2 text-white bg-green-500 w-fit hover:bg-green-600 rounded-2xl shadow-md shadow-slate-400"
        >
          {addPostMutation.isPending ? "Posting..." : "Add Post"}
        </Button>
      </div>
    </div>
  );
};

export default CreatePost;
