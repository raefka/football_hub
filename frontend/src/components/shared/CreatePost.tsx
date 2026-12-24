import { useState } from "react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import UploadWidget from "../uploadWidget";
import { UserStore } from "../../../stores/UserStore";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { ImagePlus, Loader2, PenSquare, Send, X } from "lucide-react";

const CreatePost = () => {
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const { currentUser } = UserStore((state) => state);

  const addPostMutation = useMutation({
    mutationFn: async (newPost: {
      content: string;
      image?: string;
      authorId: number;
    }) => {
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
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)] sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#EAF8D8] text-emerald-700">
          <PenSquare className="size-5" />
        </span>
        <div>
          <h2 className="font-Smooch text-2xl font-bold leading-tight">
            Create a post
          </h2>
          <p className="text-sm text-slate-500">
            Share a take with the stands.
          </p>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <img
          src={currentUser?.image || "/loginimage.jpg"}
          alt="profile"
          className="size-10 shrink-0 rounded-full object-cover ring-2 ring-[#EAF8D8]"
        />
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind?"
          className="min-h-[112px] w-full resize-none rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 focus-visible:border-emerald-500 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-emerald-500/15"
        />
      </div>

      {image && (
        <div className="relative mt-4 w-fit overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-1.5">
          <img
            src={image}
            alt="uploaded preview"
            className="h-32 w-48 rounded-xl object-cover"
          />
          <button
            type="button"
            onClick={() => setImage("")}
            aria-label="Remove image"
            className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-[#07100A]/80 text-white transition-colors hover:bg-red-500"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2.5">
          <UploadWidget
            uwConfig={{
              multiple: false,
              cloudName: "dxurkrqmb",
              uploadPreset: "anihub",
            }}
            setImage={setImage}
            type="one"
            className="grid h-10 w-10 place-items-center rounded-xl bg-[#EAF8D8] p-0 text-emerald-700 shadow-none transition-colors hover:bg-[#C8FF3D] hover:text-[#07100A]"
          />
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <ImagePlus className="size-3.5" />
            {image ? "Photo attached" : "Add a photo (optional)"}
          </span>
        </div>

        <Button
          type="button"
          onClick={handleAddPost}
          disabled={addPostMutation.isPending || !content.trim()}
          className="group h-11 rounded-full bg-[#0A110D] px-6 text-sm font-bold text-white hover:bg-emerald-600 disabled:opacity-50"
        >
          {addPostMutation.isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Posting...
            </>
          ) : (
            <>
              Add post
              <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </Button>
      </div>

      <p className="mt-3 text-right text-[11px] font-medium text-slate-400">
        Posts appear in the feed once approved by an admin.
      </p>
    </div>
  );
};

export default CreatePost;
