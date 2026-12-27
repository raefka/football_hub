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
      <DialogTrigger asChild>
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-xl bg-red-50 text-red-500 transition-colors hover:bg-red-100"
          aria-label="Delete user"
        >
          <Trash className="size-4" />
        </button>
      </DialogTrigger>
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
