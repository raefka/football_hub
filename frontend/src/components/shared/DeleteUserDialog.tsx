import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Trash } from "lucide-react";
import { Button } from "../ui/button";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

const DeleteUserDialog = ({userId}:{userId:number}) => {
    const deleteUserMutation = useMutation({
        mutationFn: async() =>{
            const response = await axios.delete(`http://localhost:4000/api/deleteUserByAdmin/${userId}`);
            return response.data;
        },onSuccess:() =>{
            toast.success("User deleted successfully");
        },onError:() =>{
            toast.error("Error deleting user");
        }
    });
  return (
    <Dialog>
      <DialogTrigger><Trash className="bg-red-500 p-2 stroke-white rounded-2xl size-9" /></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action will lead to user deletion
          </DialogDescription>
        </DialogHeader>
        <Button onClick={() => deleteUserMutation.mutate()} disabled={deleteUserMutation.isPending} className="bg-red-500 p-2 rounded-2xl text-white font-semibold hover:bg-red-600 w-fit justify-self-end">Delete</Button>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteUserDialog;
