import { Button } from "../ui/button"
import { Input } from "../ui/input"

const AddComment = () => {
  return (
    <div className='max-w-full flex gap-2 items-center'>
        <Input type="text" placeholder='Add a comment...' className='flex-2 h-10'/>
        <Button className="bg-green-500 p-2 rounded-2xl text-white ">Add comment</Button>
    </div>
  )
}

export default AddComment