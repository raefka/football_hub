import { Menu } from "lucide-react";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import  {UserStore}  from "../../../stores/UserStore";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "@tanstack/react-router";

const Navbar = () => {
  const { currentUser } = UserStore((state) => state as any);
  const removeCurrentUser = (UserStore as any).getState?.().removeCurrentUser ?? (() => {});
  const router = useRouter();
  const logoutMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await axios.post('http://localhost:4000/api/logout', { id }, {
        withCredentials: true,
      });
      return response.data;
    },
    onSuccess: () => {
      toast.success('Logged out successfully');
      removeCurrentUser();
      router.navigate({ to: '/' });
    },
    onError: () => {
      toast.error('Error logging out');
    }
  });
  return (
    <>
      <div className="w-[90%] mx-auto rounded-b-3xl bg-white shadow-md shadow-slate-400 md:flex justify-between p-3 hidden ">
        <div className="flex items-center gap-2">
          <span className="font-bold font-Smooch text-3xl">Football</span>
          <span className="font-semibold font-Smooch text-3xl text-green-500">
            hub
          </span>
        </div>

        {currentUser.id !== 0 ? (
          <div className="flex items-center gap-3">
             <img
              src={currentUser?.image || "/loginimage.jpg"}
              alt="profile"
              className="size-10 rounded-full"
            />
            <Button className="bg-red-500 hover:bg-red-600 p-2 rounded-2xl text-xl font-semibold" onClick={() => logoutMutation.mutate(currentUser.id)}>Logout</Button>
          </div>
        ):(
          <div className="flex items-center gap-3">
            <a href="/login" className="p-2 rounded-2xl bg-green-500 text-white font-bold font-Smooch text-xl hover:bg-green-600" >
              Login
            </a>
            <a href="/signup" className="p-2 rounded-2xl text-green-500 bg-white font-bold font-Smooch text-xl hover:bg-slate-100">
              Sign up
            </a>
          </div>

        )}

      </div>

      <div className="block md:hidden">
        <Sheet>
          <SheetTrigger>
            <Menu />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle className="mb-5">
                <div className="flex items-center gap-2">
                  <span className="font-bold font-Smooch text-3xl">
                    Football
                  </span>
                  <span className="font-semibold font-Smooch text-3xl text-green-500">
                    hub
                  </span>
                </div>
              </SheetTitle>
            </SheetHeader>

            {currentUser.id !== 0 ? (
          <div className="flex flex-col items-center gap-3">
             <img
              src={currentUser?.image || "/loginimage.jpg"}
              alt="profile"
              className="size-10 rounded-full"
            />
            <Button className="bg-red-500 hover:bg-red-600 p-2 rounded-2xl text-xl font-semibold"  onClick={() => logoutMutation.mutate(currentUser.id)}>Logout</Button>
          </div>
        ):(
          <div className="flex flex-col items-center gap-3">
            <a href="/login" className="p-2 rounded-2xl bg-green-500 text-white font-bold font-Smooch text-xl hover:bg-green-600">
              Login
            </a>
            <a href="/signup" className="p-2 rounded-2xl text-green-500 bg-white font-bold font-Smooch text-xl hover:bg-slate-100">
              Sign up
            </a>
          </div>

        )}
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default Navbar;
