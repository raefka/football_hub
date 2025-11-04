import { useState } from "react";
import { Button } from "../ui/button"
import { Textarea } from "../ui/textarea"
import UploadWidget from "../uploadWidget"

const CreatePost = () => {
    const [image, setImage] = useState("");
  return (
    <div className='flex flex-col gap-4 max-w-[650px] h-fit bg-white rounded-3xl p-6 shadow-sm shadow-slate-400 my-2'>
        <span className='font-bold text-shadow text-2xl'>Create a post</span>
        <div className="flex  gap-3 w-full">
            <img
            src="/loginimage.jpg"
            alt="image"
            className="size-9 rounded-full "
            />
            <Textarea className="border border-slate-300 rounded-md p-2 w-full" placeholder="What's on your mind?" />
        </div>
        <div className="flex justify-between ">
            <UploadWidget
                uwConfig={{
                    multiple: true,
                    cloudName: "dxurkrqmb",
                    uploadPreset: "anihub",
                }}
                setImage={setImage}
                type="one"
                />
                {image && <img src={image} alt='uploaded image' className="size-24 rounded-xl" />}
            <Button className="p-2 text-white bg-green-500 w-fit">Add Post</Button>
        </div>

    </div>
  )
}

export default CreatePost