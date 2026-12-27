import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ReceiptText, ShieldCheck, ShieldX } from "lucide-react";
import type { user } from "types/user.type";
import { Label } from "../ui/label";
import { formatDate } from "@/lib/utils";

const DialogUserInfo = ({
  id,
  first_Name,
  last_Name,
  email,
  image,
  role,
  provider,
  isVerified,
  created_At,
}: user) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100"
          aria-label="View user info"
        >
          <ReceiptText className="size-4" />
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>User Info</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-5">
          <div className="flex gap-5 items-center">
            <img
              src={image || "/loginimage.jpg"}
              className="rounded-full size-20"
            />
            <div className="flex flex-col gap-2">
              <div className="flex flex-col gap-1">
                <Label>first Name :</Label>
                <p className="text-justify">{first_Name}</p>
              </div>
              <div className="flex flex-col gap-1">
                <Label>Last Name :</Label>
                <p className="text-justify">{last_Name}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Label>Email :</Label>
            <p className="text-justify">{email}</p>
          </div>

          <div className="flex items-center gap-1">
            <Label>IsVerified :</Label>
            {isVerified ? (
              <div className="bg-green-500 rounded-xl p-2 flex items-center gap-2">
                <ShieldCheck className="stroke-white" />
                <span className="text-white font-semibold">
                  Account Verified
                </span>
              </div>
            ) : (
              <div className="bg-red-500 rounded-xl p-2 flex items-center gap-2">
                <ShieldX className="stroke-white" />
                <span className="text-white font-semibold">
                  Account not Verified
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            <Label>Role :</Label>
            <p className="text-justify">{role}</p>
          </div>

          <div className="flex items-center gap-1">
            <Label>Provider :</Label>
            <p className="text-justify">{provider}</p>
          </div>

          <div className="flex items-center gap-1">
            <Label>Created At :</Label>
            <p className="text-justify">{formatDate(created_At)}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DialogUserInfo;
