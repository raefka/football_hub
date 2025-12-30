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
import { useDeleteUser } from "@/hooks/UserHook";

const DeleteUserDialog = ({userId}:{userId:number}) => {
    const deleteUserMutation = useDeleteUser(userId);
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
